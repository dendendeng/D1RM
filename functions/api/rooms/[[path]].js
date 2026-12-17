// functions/api/rooms/[[path]].js

const ROOM_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function generateRoomCode(length = 6) {
  let code = '';
  const randomBytes = new Uint8Array(length);
  crypto.getRandomValues(randomBytes);
  for (let i = 0; i < length; i++) {
    code += ROOM_CHARS[randomBytes[i] % ROOM_CHARS.length];
  }
  return code;
}

async function hashPassword(roomCode, password) {
  const cleanPw = String(password || '');
  if (!cleanPw) return '';
  const encoder = new TextEncoder();
  const data = encoder.encode(`${roomCode}:${cleanPw}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    }
  });
}

export async function onRequest(context) {
  const { request, env, params } = context;
  const db = env.DB;

  if (!db) {
    return jsonResponse({ error: 'D1 database binding "DB" is missing.' }, 500);
  }

  const url = new URL(request.url);
  const pathSegments = Array.isArray(params.path)
    ? params.path
    : params.path
    ? [params.path]
    : [];
  const roomCode = (pathSegments[0] || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  const subAction = (pathSegments[1] || '').trim().toLowerCase();

  // -------------------------------------------------------------------------
  // 1. POST /api/rooms -> Create a new password-protected room in D1
  // -------------------------------------------------------------------------
  if (request.method === 'POST' && !roomCode) {
    let body = {};
    try {
      body = await request.json();
    } catch (_) {}

    const title = String(body.title || 'Untitled Campaign').trim().slice(0, 60) || 'Untitled Campaign';
    const rawPassword = String(body.password || '').trim();
    const creatorPasscode = String(body.creatorPasscode || '').trim();
    const expectedPasscode = String(env.CREATOR_PASSCODE || '').trim();

    if (!expectedPasscode) {
      return jsonResponse({ error: 'Creator passcode is not configured on the server.' }, 500);
    }

    if (!creatorPasscode || creatorPasscode !== expectedPasscode) {
      return jsonResponse({ error: 'Invalid creator passcode.' }, 403);
    }

    if (!rawPassword) {
      return jsonResponse({ error: 'A campaign password is required.' }, 400);
    }

    const initialData = JSON.stringify({ nodes: [], edges: [] });
    const now = Date.now();

    for (let attempt = 0; attempt < 6; attempt++) {
      const candidateCode = generateRoomCode(6);
      const pwHash = await hashPassword(candidateCode, rawPassword);
      try {
        await db
          .prepare(
            'INSERT INTO rooms (code, title, password_hash, data, revision, updated_at) VALUES (?1, ?2, ?3, ?4, 1, ?5)'
          )
          .bind(candidateCode, title, pwHash, initialData, now)
          .run();

        return jsonResponse({
          code: candidateCode,
          title,
          requiresPassword: true,
          data: { nodes: [], edges: [] },
          revision: 1,
          updated_at: now
        }, 201);
      } catch (err) {
        if (!String(err).includes('UNIQUE')) {
          return jsonResponse({ error: 'Failed to create room.' }, 500);
        }
      }
    }

    return jsonResponse({ error: 'Could not allocate a unique room code.' }, 500);
  }

  // -------------------------------------------------------------------------
  // 2. GET /api/rooms/:code/info -> Check room existence & password requirement
  // -------------------------------------------------------------------------
  if (request.method === 'GET' && roomCode && subAction === 'info') {
    const row = await db
      .prepare('SELECT code, title, password_hash FROM rooms WHERE code = ?1')
      .bind(roomCode)
      .first();

    if (!row) {
      return jsonResponse({ error: 'Room not found.' }, 404);
    }

    return jsonResponse({
      code: row.code,
      title: row.title,
      requiresPassword: Boolean(row.password_hash)
    });
  }

  // -------------------------------------------------------------------------
  // 3. POST /api/rooms/:code/verify -> Verify room password before entering
  // -------------------------------------------------------------------------
  if (request.method === 'POST' && roomCode && subAction === 'verify') {
    let body = {};
    try {
      body = await request.json();
    } catch (_) {}

    const row = await db
      .prepare('SELECT code, title, password_hash FROM rooms WHERE code = ?1')
      .bind(roomCode)
      .first();

    if (!row) {
      return jsonResponse({ error: 'Room not found.' }, 404);
    }

    if (row.password_hash) {
      const candidateHash = await hashPassword(roomCode, body.password || '');
      if (candidateHash !== row.password_hash) {
        return jsonResponse({ error: 'Incorrect campaign password.' }, 401);
      }
    }

    return jsonResponse({
      ok: true,
      code: row.code,
      title: row.title
    });
  }

  // -------------------------------------------------------------------------
  // 4. GET /api/rooms/:code -> Fetch or poll room data (password protected)
  // -------------------------------------------------------------------------
  if (request.method === 'GET' && roomCode && !subAction) {
    const row = await db
      .prepare('SELECT code, title, password_hash, data, revision, updated_at FROM rooms WHERE code = ?1')
      .bind(roomCode)
      .first();

    if (!row) {
      return jsonResponse({ error: 'Room not found.' }, 404);
    }

    if (row.password_hash) {
      const providedPw = request.headers.get('X-Room-Password') || '';
      const candidateHash = await hashPassword(roomCode, providedPw);
      if (candidateHash !== row.password_hash) {
        return jsonResponse({ error: 'Password required or incorrect.', requiresPassword: true }, 401);
      }
    }

    const sinceRev = Number(url.searchParams.get('since') || 0);
    if (sinceRev > 0 && row.revision <= sinceRev) {
      return jsonResponse({
        unchanged: true,
        revision: row.revision
      });
    }

    return jsonResponse({
      code: row.code,
      title: row.title,
      data: row.data,
      revision: row.revision,
      updated_at: row.updated_at
    });
  }

  // -------------------------------------------------------------------------
  // 5. PUT /api/rooms/:code -> Save map edits to D1 (password protected)
  // -------------------------------------------------------------------------
  if (request.method === 'PUT' && roomCode && !subAction) {
    let body = {};
    try {
      body = await request.json();
    } catch (_) {
      return jsonResponse({ error: 'Invalid JSON payload.' }, 400);
    }

    if (!body.data || !Array.isArray(body.data.nodes) || !Array.isArray(body.data.edges)) {
      return jsonResponse({ error: 'Payload must contain data.nodes and data.edges arrays.' }, 400);
    }

    const existing = await db
      .prepare('SELECT password_hash FROM rooms WHERE code = ?1')
      .bind(roomCode)
      .first();

    if (!existing) {
      return jsonResponse({ error: 'Room not found.' }, 404);
    }

    if (existing.password_hash) {
      const providedPw = request.headers.get('X-Room-Password') || '';
      const candidateHash = await hashPassword(roomCode, providedPw);
      if (candidateHash !== existing.password_hash) {
        return jsonResponse({ error: 'Password required or incorrect.', requiresPassword: true }, 401);
      }
    }

    const serialized = JSON.stringify(body.data);
    const now = Date.now();

    const updated = await db
      .prepare(
        'UPDATE rooms SET data = ?1, revision = revision + 1, updated_at = ?2 WHERE code = ?3 RETURNING revision'
      )
      .bind(serialized, now, roomCode)
      .first();

    return jsonResponse({
      ok: true,
      revision: updated.revision,
      updated_at: now
    });
  }

  return jsonResponse({ error: 'Method or route not allowed.' }, 405);
}