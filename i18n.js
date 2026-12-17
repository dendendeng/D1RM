// i18n.js - Shared English & Traditional Chinese (zh-Hant) localization for D壹
(function () {
  'use strict';

  const LANG_STORAGE_KEY = 'dnd_yi_lang';

  const TRANSLATIONS = {
    en: {
      // Meta & Brand
      'meta.homeTitle': 'D壹 - Collaborative Campaign Relationship Mapper',
      'meta.mapperTitle': 'D壹 - Campaign Relationship Mapper',
      'meta.mapperRoomTitle': '{title} - D壹 Mapper',
      'brand.title': 'D壹 Campaign Mapper',
      'brand.subtitle': 'Cloudflare D1 Live Synced Relationship Web',
      'brand.untitled': 'Untitled Campaign',

      // Shared Categories & Roles
      'cat.all': 'All',
      'cat.person': 'People',
      'cat.place': 'Places',
      'cat.mission': 'Missions',
      'cat.faction': 'Factions',
      'cat.item': 'Items',
      'cat.singular.person': 'Person',
      'cat.singular.place': 'Place',
      'cat.singular.mission': 'Mission',
      'cat.singular.faction': 'Faction',
      'cat.singular.item': 'Item',
      'role.allPeople': 'All People',
      'role.npc': 'NPC',
      'role.player': 'Player',
      'role.playerBadge': 'PLAYER',

      // Home (index.html)
      'home.badge': 'Multi-User Collaborative Worldbuilding',
      'home.heroTitle': 'Chart Your Campaign Web Together',
      'home.heroDesc': 'Create a password-protected campaign room or join your party with a room code. Every new entry, link, note, and node position syncs automatically to cloud when edited.',
      'home.createBadge': 'New Room',
      'home.createTitle': 'Create Campaign Map',
      'home.createDesc': 'Generate a fresh relationship canvas protected by a room password and a unique 6-character invite code.',
      'home.campaignNameLabel': 'Campaign Name (Optional)',
      'home.campaignNamePlaceholder': 'e.g. Icewind Dale, Arc 2',
      'home.campaignPwLabel': 'Campaign Password *',
      'home.campaignPwCreatePlaceholder': 'Set a password for players to join',
      'home.btnCreate': 'Create & Enter Mapper',
      'home.btnCreating': 'Creating Room...',
      'home.joinBadge': 'Collaborate',
      'home.joinTitle': 'Join Existing Map',
      'home.joinDesc': 'Enter the 6-character room code (or paste an invite link) and the campaign password to collaborate live.',
      'home.roomCodeLabel': 'Room Code or Invite Link *',
      'home.roomCodePlaceholder': 'e.g. A7K9M2',
      'home.campaignPwJoinPlaceholder': 'Enter room password',
      'home.btnJoin': 'Join Campaign Room',
      'home.btnChecking': 'Checking Room...',
      'home.show': 'Show',
      'home.hide': 'Hide',
      'home.recentTitle': 'Recent Campaign Rooms',
      'home.recentHint': 'Click to unlock & rejoin',
      'home.lastOpened': 'Last opened {date}',
      'home.removeRecentTitle': 'Remove from list',
      'home.pwModalTitle': 'Room Password Required',
      'home.pwModalSubtitle': 'Enter password to unlock mapper',
      'home.pwModalError': 'Incorrect campaign password.',
      'home.pwModalErrorRetry': 'Incorrect campaign password. Please try again.',
      'home.pwModalErrorServer': 'Unable to reach server. Please try again.',
      'home.btnCancel': 'Cancel',
      'home.btnUnlockEnter': 'Unlock & Enter →',
      'home.btnVerifying': 'Verifying...',
      'home.footer': 'Powered by Cloudflare Pages & D1 • Password-protected collaborative campaign mapping',
      'home.alertNotFoundDefault': 'Room not found.',
      'home.alertMapperMissing': 'Cannot open mapper: "{page}" was not found on your server. Make sure "{page}" is uploaded to the root of your GitHub repository.',
      'home.alertRoomMissingParam': 'Campaign room {code} was not found.',
      'home.alertInvalidCode': 'Please enter a valid room code or invite link.',
      'home.alertRoomNotExist': 'Room "{code}" does not exist. Check the code or create a new campaign map.',
      'home.alertWrongPw': 'Incorrect password for room "{code}".',
      'home.alertSetPwFirst': 'Please set a campaign password before creating the room.',
      'home.creatorPasscodeLabel': 'Creator Passcode *',
      'home.creatorPasscodePlaceholder': 'Enter passcode from host',
      'home.alertSetCreatorPasscode': 'Please enter the creator passcode to create a new room.',
      'home.alertWrongCreatorPasscode': 'Invalid creator passcode. Please ask the host for access.',
      'home.alertCreatorNotConfigured': 'Creator passcode is not configured on the server.',

      // Mapper Header & Sync
      'mapper.homeTitle': 'Back to Home (Create / Join Rooms)',
      'mapper.viewWeb': 'Web',
      'mapper.viewDir': 'Directory',
      'mapper.copyInviteTitle': 'Copy Room Invite Link',
      'mapper.syncTitle': 'Adaptive D1 Sync (5s Active / 20s Idle) — Click to Sync Now',
      'mapper.sync.live': 'Live',
      'mapper.sync.local': 'Local Mode',
      'mapper.sync.connecting': 'Connecting...',
      'mapper.sync.queued': 'Queued...',
      'mapper.sync.saving': 'Saving...',
      'mapper.sync.syncing': 'Syncing...',
      'mapper.sync.retrying': 'Retrying...',
      'mapper.sync.idle': 'Idle · 20s',
      'mapper.sync.offline': 'Offline',
      'mapper.sync.locked': 'Locked',
      'mapper.searchPlaceholder': 'Search',
      'mapper.newEntry': 'New Entry',
      'mapper.linkEntries': 'Link Entries',
      'mapper.export': 'Export',
      'mapper.exportTitle': 'Export Campaign JSON',
      'mapper.import': 'Import',
      'mapper.importTitle': 'Import Campaign JSON',

      // Canvas & Controls
      'mapper.linkSelectSource': 'Link Mode: Select the <strong class="underline">Source</strong> node...',
      'mapper.linkSelectTarget': 'Link Mode: Select the <strong class="underline">Target</strong> node to link from <strong>{name}</strong>...',
      'mapper.cancel': 'Cancel',
      'mapper.emptyTitle': 'Uncharted Campaign Web',
      'mapper.emptyDesc': 'Your campaign canvas is completely blank. Create your first Player, NPC, Place, Mission, Faction, or Item to begin mapping relationships.',
      'mapper.emptyBtn': '+ Create First Entry',
      'mapper.zoomInTitle': 'Zoom In',
      'mapper.zoomOutTitle': 'Zoom Out',
      'mapper.fit': 'Fit',
      'mapper.fitTitle': 'Fit View',
      'mapper.tidy': 'Tidy',
      'mapper.tidyTitle': 'Auto-Arrange & Untangle Boxes',

      // Directory View
      'dir.title': 'Campaign Compendium Directory',
      'dir.showingCount': 'Showing {filtered} of {total} entries',
      'dir.newEntry': '+ New Entry',
      'dir.emptyTitle': 'No Campaign Entries Yet',
      'dir.noMatchTitle': 'No Matching Entries',
      'dir.emptyDesc': 'Create your first Player, NPC, Place, Mission, Faction, or Item to populate your campaign compendium.',
      'dir.noMatchDesc': 'Try adjusting your search filter or category pills.',
      'dir.noNotes': 'No notes recorded yet.',
      'dir.noLinks': 'No relationship links yet.',
      'dir.linkSingle': '{count} link',
      'dir.linkPlural': '{count} links',

      // Entity & Edge Inspector
      'insp.entityTitle': 'Entity Inspector',
      'insp.edgeTitle': 'Relationship Inspector',
      'insp.closeTitle': 'Close Inspector',
      'insp.defaultName': 'Entity Name',
      'insp.unnamed': 'Unnamed Entry',
      'insp.nameLabel': 'Name',
      'insp.categoryLabel': 'Category',
      'insp.statusLabel': 'Status',
      'insp.statusPlaceholder': 'e.g. Lv. 6 Paladin',
      'insp.roleLabel': 'Character Role (NPC / Player)',
      'insp.tagsLabel': 'Tags (comma separated)',
      'insp.tagsPlaceholder': 'e.g. Party, Oakhaven, Arc 1, Relic',
      'insp.notesLabel': 'Notes & Lore',
      'insp.notesPlaceholder': 'Motivations, secrets, stat notes, plot hooks...',
      'insp.connections': 'Connections',
      'insp.noConnections': 'No connections yet. Use Quick Link below to connect this entry.',
      'insp.edit': 'Edit',
      'insp.editLinkTitle': 'Edit Link',
      'insp.removeLinkTitle': 'Remove Link',
      'insp.quickLinkTitle': '+ Quick Link',
      'insp.quickExisting': 'Existing Entity',
      'insp.quickNew': 'Create & Link',
      'insp.noOtherEntries': 'No other entries yet',
      'insp.quickNewPlaceholder': 'New entity name (max 24)...',
      'insp.quickLabelPlaceholder': 'e.g. In Search Of, Allied',
      'insp.quickLinkBtn': '+ Quick Link',
      'insp.cardBgTitle': 'Custom Card Background',
      'insp.removePic': 'Remove Picture',
      'insp.uploadPic': 'Upload Picture',
      'insp.imageUrl': 'Image URL',
      'insp.apply': 'Apply',
      'insp.bgVisibility': 'Transparency / Image Visibility',
      'insp.deleteEntry': 'Delete Entry',
      'insp.unknown': 'Unknown',
      'insp.relLabel': 'Relationship Label',
      'insp.relTone': 'Relationship Tone',
      'insp.linkNotes': 'Link Notes',
      'insp.linkNotesPlaceholder': 'Private context about this connection...',
      'insp.arrowStyle': 'Arrow Style',
      'insp.singleArrow': 'Single-Sided',
      'insp.doubleArrow': 'Double-Sided',
      'insp.flipDirection': 'Flip Direction',
      'insp.deleteConn': 'Delete Connection',

      // Tones & Presets
      'tone.allied': 'Allied',
      'tone.neutral': 'Neutral',
      'tone.hostile': 'Hostile',
      'tone.quest': 'Quest',
      'tone.secret': 'Secret',
      'preset.inSearchOf': 'In Search Of',
      'preset.questPatron': 'Quest Patron',
      'preset.allied': 'Allied',
      'preset.ownedBy': 'Owned By',
      'preset.worksFor': 'Works For',
      'preset.huntedBy': 'Hunted By',
      'preset.locatedIn': 'Located In',

      // Modals
      'gate.title': 'Campaign Room Locked',
      'gate.desc': 'Enter the campaign password to unlock and sync with this shared relationship map.',
      'gate.error': 'Incorrect campaign password.',
      'gate.errorSave': 'Session password required to save changes.',
      'gate.pwLabel': 'Campaign Password *',
      'gate.pwPlaceholder': 'Enter room password',
      'gate.homeBtn': '← Home',
      'gate.unlockBtn': 'Unlock Map →',
      'gate.checking': 'Checking...',

      'newModal.title': '+ New Entry',
      'newModal.nameLabel': 'Name *',
      'newModal.namePlaceholder': 'e.g. Lyra Nightbreeze, Whispering Crypt',
      'newModal.catLabel': 'Category',
      'newModal.statusLabel': 'Subtitle / Status',
      'newModal.statusPlaceholder': 'e.g. Active, Allied, Relic',
      'newModal.tagsLabel': 'Tags (comma separated)',
      'newModal.tagsPlaceholder': 'e.g. Party, Oakhaven, Secret',
      'newModal.notesLabel': 'Notes',
      'newModal.notesPlaceholder': 'Lore, motivations, stats, hooks...',
      'newModal.submit': 'Add to Web',

      'linkModal.title': 'Forge Relationship',
      'linkModal.label': 'Relationship Label *',
      'linkModal.placeholder': 'e.g. In Search Of, Quest Patron, Allied, Owned By, Works For',
      'linkModal.toneLabel': 'Tone',
      'linkModal.submit': 'Create Link',

      'confirm.title': 'Confirm Action',
      'confirm.message': 'Are you sure?',
      'confirm.ok': 'Confirm',
      'confirm.deleteTitle': 'Delete Entry',
      'confirm.deleteMsg': 'Delete "{name}" and all of its relationship links?',

      // Toasts
      'toast.saved': 'Saved',
      'toast.syncedParty': 'Synced update from party',
      'toast.quotaWarn': 'Storage quota warning: try a smaller background image.',
      'toast.untangled': 'Web layout untangled',
      'toast.connRemoved': 'Connection removed',
      'toast.needTwoNodes': 'Add at least 2 entries to forge a link',
      'toast.inviteCopied': 'Invite link copied (#{code})',
      'toast.roomCode': 'Room Code: {code}',
      'toast.localModeSync': 'Local mode: open or create a room on Home to sync across devices',
      'toast.syncedRoom': 'Synced with room #{code}',
      'toast.addedEntry': 'Added "{name}"',
      'toast.relForged': 'Relationship forged',
      'toast.exported': 'Campaign exported',
      'toast.imported': 'Imported {count} entries',
      'toast.importFailed': 'Failed to import JSON file',
      'toast.bgUpdated': 'Card background updated',
      'toast.imgLoadError': 'Could not load image',
      'toast.bgApplied': 'Card background applied',
      'toast.bgCleared': 'Card background cleared',
      'toast.bgRemoved': 'Background picture removed',
      'toast.selectTargetFirst': 'Select or create a target entry first',
      'toast.enterNewName': 'Enter a name for the new entry',
      'toast.quickLinkAdded': 'Quick link added',
      'toast.entryDeleted': 'Entry deleted',
      'toast.flipped': 'Direction flipped',
      'toast.singleArrow': 'Single-sided arrow selected',
      'toast.doubleArrow': 'Double-sided arrow selected',
      'toast.connDeleted': 'Connection deleted'
    },

    'zh-Hant': {
      // Meta & Brand
      'meta.homeTitle': 'D壹 - 協作戰役關係圖譜',
      'meta.mapperTitle': 'D壹 - 戰役關係圖譜',
      'meta.mapperRoomTitle': '{title} - D壹 戰役圖譜',
      'brand.title': 'D壹 戰役關係圖譜',
      'brand.subtitle': 'Cloudflare D1 即時同步關係網',
      'brand.untitled': '未命名戰役',

      // Shared Categories & Roles
      'cat.all': '全部',
      'cat.person': '人物',
      'cat.place': '地點',
      'cat.mission': '任務',
      'cat.faction': '勢力',
      'cat.item': '物品',
      'cat.singular.person': '人物',
      'cat.singular.place': '地點',
      'cat.singular.mission': '任務',
      'cat.singular.faction': '勢力',
      'cat.singular.item': '物品',
      'role.allPeople': '所有人物',
      'role.npc': 'NPC',
      'role.player': '玩家',
      'role.playerBadge': '玩家',

      // Home (index.html)
      'home.badge': '多人協作世界觀建構',
      'home.heroTitle': '共同繪製你的戰役關係網',
      'home.heroDesc': '建立設有密碼保護的戰役房間，或輸入房間代碼加入隊伍。每次編輯的新條目、連結、筆記與節點位置都會自動同步至雲端。',
      'home.createBadge': '建立新房',
      'home.createTitle': '建立戰役地圖',
      'home.createDesc': '建立一個全新的關係圖譜畫布，並受房間密碼與專屬 6 位邀請碼保護。',
      'home.campaignNameLabel': '戰役名稱（選填）',
      'home.campaignNamePlaceholder': '例如：冰風谷 第二幕',
      'home.campaignPwLabel': '戰役密碼 *',
      'home.campaignPwCreatePlaceholder': '設定供玩家加入的密碼',
      'home.btnCreate': '建立並進入圖譜',
      'home.btnCreating': '正在建立房間...',
      'home.joinBadge': '加入協作',
      'home.joinTitle': '加入現有地圖',
      'home.joinDesc': '輸入 6 位房間代碼（或貼上邀請連結）及戰役密碼以進行即時協作。',
      'home.roomCodeLabel': '房間代碼或邀請連結 *',
      'home.roomCodePlaceholder': '例如：A7K9M2',
      'home.campaignPwJoinPlaceholder': '輸入房間密碼',
      'home.btnJoin': '加入戰役房間',
      'home.btnChecking': '正在檢查房間...',
      'home.show': '顯示',
      'home.hide': '隱藏',
      'home.recentTitle': '最近造訪的戰役房間',
      'home.recentHint': '點擊解鎖並重新加入',
      'home.lastOpened': '上次開啟：{date}',
      'home.removeRecentTitle': '從清單移除',
      'home.pwModalTitle': '需要房間密碼',
      'home.pwModalSubtitle': '輸入密碼以解鎖圖譜',
      'home.pwModalError': '戰役密碼錯誤。',
      'home.pwModalErrorRetry': '戰役密碼錯誤，請再試一次。',
      'home.pwModalErrorServer': '無法連線至伺服器，請再試一次。',
      'home.btnCancel': '取消',
      'home.btnUnlockEnter': '解鎖並進入 →',
      'home.btnVerifying': '正在驗證...',
      'home.footer': '由 Cloudflare Pages 與 D1 驅動 • 密碼保護的多人協作戰役關係圖譜',
      'home.alertNotFoundDefault': '找不到該房間。',
      'home.alertMapperMissing': '無法開啟圖譜：伺服器找不到「{page}」。請確認「{page}」已上傳至 GitHub 儲存庫的根目錄。',
      'home.alertRoomMissingParam': '找不到戰役房間 {code}。',
      'home.alertInvalidCode': '請輸入有效的房間代碼或邀請連結。',
      'home.alertRoomNotExist': '房間「{code}」不存在。請檢查代碼或建立新的戰役地圖。',
      'home.alertWrongPw': '房間「{code}」的密碼錯誤。',
      'home.alertSetPwFirst': '建立房間前請先設定戰役密碼。',
      'home.creatorPasscodeLabel': '建立者通行碼 *',
      'home.creatorPasscodePlaceholder': '輸入管理員提供的建立通行碼',
      'home.alertSetCreatorPasscode': '請輸入建立者通行碼以建立新房間。',
      'home.alertWrongCreatorPasscode': '建立者通行碼錯誤，請向管理員索取正確通行碼。',
      'home.alertCreatorNotConfigured': '伺服器尚未設定建立者通行碼。',

      // Mapper Header & Sync
      'mapper.homeTitle': '返回首頁（建立 / 加入房間）',
      'mapper.viewWeb': '關係網',
      'mapper.viewDir': '名錄',
      'mapper.copyInviteTitle': '複製房間邀請連結',
      'mapper.syncTitle': '自適應 D1 同步（活躍 5 秒 / 閒置 20 秒）— 點擊立即同步',
      'mapper.sync.live': '即時同步',
      'mapper.sync.local': '本機模式',
      'mapper.sync.connecting': '連線中...',
      'mapper.sync.queued': '排隊同步...',
      'mapper.sync.saving': '儲存中...',
      'mapper.sync.syncing': '同步中...',
      'mapper.sync.retrying': '重試中...',
      'mapper.sync.idle': '閒置 · 20秒',
      'mapper.sync.offline': '離線',
      'mapper.sync.locked': '已鎖定',
      'mapper.searchPlaceholder': '搜尋',
      'mapper.newEntry': '新增條目',
      'mapper.linkEntries': '建立連結',
      'mapper.export': '匯出',
      'mapper.exportTitle': '匯出戰役 JSON',
      'mapper.import': '匯入',
      'mapper.importTitle': '匯入戰役 JSON',

      // Canvas & Controls
      'mapper.linkSelectSource': '連結模式：請選擇<strong class="underline">起點</strong>節點...',
      'mapper.linkSelectTarget': '連結模式：請選擇從 <strong>{name}</strong> 連出的<strong class="underline">目標</strong>節點...',
      'mapper.cancel': '取消',
      'mapper.emptyTitle': '尚未探索的戰役關係網',
      'mapper.emptyDesc': '你的戰役畫布目前為空。建立第一個玩家、NPC、地點、任務、勢力或物品，開始繪製彼此的關係。',
      'mapper.emptyBtn': '+ 建立首個條目',
      'mapper.zoomInTitle': '放大',
      'mapper.zoomOutTitle': '縮小',
      'mapper.fit': '置中',
      'mapper.fitTitle': '縮放至合適大小',
      'mapper.tidy': '整理',
      'mapper.tidyTitle': '自動排列並解開重疊',

      // Directory View
      'dir.title': '戰役百科名錄',
      'dir.showingCount': '顯示 {filtered} / {total} 個條目',
      'dir.newEntry': '+ 新增條目',
      'dir.emptyTitle': '尚無戰役條目',
      'dir.noMatchTitle': '找不到符合的條目',
      'dir.emptyDesc': '建立第一個玩家、NPC、地點、任務、勢力或物品，以充實你的戰役百科。',
      'dir.noMatchDesc': '請嘗試調整搜尋關鍵字或分類篩選。',
      'dir.noNotes': '尚未記錄筆記。',
      'dir.noLinks': '尚無關係連結。',
      'dir.linkSingle': '{count} 條連結',
      'dir.linkPlural': '{count} 條連結',

      // Entity & Edge Inspector
      'insp.entityTitle': '條目檢視器',
      'insp.edgeTitle': '關係檢視器',
      'insp.closeTitle': '關閉檢視器',
      'insp.defaultName': '條目名稱',
      'insp.unnamed': '未命名條目',
      'insp.nameLabel': '名稱',
      'insp.categoryLabel': '分類',
      'insp.statusLabel': '狀態',
      'insp.statusPlaceholder': '例如：6級聖武士',
      'insp.roleLabel': '角色身分（NPC / 玩家）',
      'insp.tagsLabel': '標籤（以逗號分隔）',
      'insp.tagsPlaceholder': '例如：小隊, 橡木港, 第一幕, 聖物',
      'insp.notesLabel': '筆記與背景設定',
      'insp.notesPlaceholder': '動機、秘密、數值備註、劇情線索...',
      'insp.connections': '關聯',
      'insp.noConnections': '尚無關聯。可使用下方的「快速連結」建立關係。',
      'insp.edit': '編輯',
      'insp.editLinkTitle': '編輯連結',
      'insp.removeLinkTitle': '移除連結',
      'insp.quickLinkTitle': '+ 快速連結',
      'insp.quickExisting': '現有條目',
      'insp.quickNew': '建立並連結',
      'insp.noOtherEntries': '尚無其他條目',
      'insp.quickNewPlaceholder': '新條目名稱（最多24字）...',
      'insp.quickLabelPlaceholder': '例如：尋找中、同盟',
      'insp.quickLinkBtn': '+ 快速連結',
      'insp.cardBgTitle': '自訂卡片背景',
      'insp.removePic': '移除圖片',
      'insp.uploadPic': '上傳圖片',
      'insp.imageUrl': '圖片網址',
      'insp.apply': '套用',
      'insp.bgVisibility': '透明度 / 圖片可見度',
      'insp.deleteEntry': '刪除條目',
      'insp.unknown': '未知',
      'insp.relLabel': '關係標籤',
      'insp.relTone': '關係性質',
      'insp.linkNotes': '連結筆記',
      'insp.linkNotesPlaceholder': '關於此關係的私密備註...',
      'insp.arrowStyle': '箭頭樣式',
      'insp.singleArrow': '單向箭頭',
      'insp.doubleArrow': '雙向箭頭',
      'insp.flipDirection': '反轉方向',
      'insp.deleteConn': '刪除連結',

      // Tones & Presets
      'tone.allied': '同盟',
      'tone.neutral': '中立',
      'tone.hostile': '敵對',
      'tone.quest': '任務',
      'tone.secret': '秘密',
      'preset.inSearchOf': '尋找中',
      'preset.questPatron': '任務委託人',
      'preset.allied': '同盟',
      'preset.ownedBy': '持有者',
      'preset.worksFor': '效忠於',
      'preset.huntedBy': '被追捕',
      'preset.locatedIn': '位於',

      // Modals
      'gate.title': '戰役房間已鎖定',
      'gate.desc': '請輸入戰役密碼以解鎖並同步此共享關係圖譜。',
      'gate.error': '戰役密碼錯誤。',
      'gate.errorSave': '需要工作階段密碼才能儲存變更。',
      'gate.pwLabel': '戰役密碼 *',
      'gate.pwPlaceholder': '輸入房間密碼',
      'gate.homeBtn': '← 返回首頁',
      'gate.unlockBtn': '解鎖地圖 →',
      'gate.checking': '檢查中...',

      'newModal.title': '+ 新增條目',
      'newModal.nameLabel': '名稱 *',
      'newModal.namePlaceholder': '例如：萊拉·夜風、低語地穴',
      'newModal.catLabel': '分類',
      'newModal.statusLabel': '副標題 / 狀態',
      'newModal.statusPlaceholder': '例如：活躍、同盟、聖物',
      'newModal.tagsLabel': '標籤（以逗號分隔）',
      'newModal.tagsPlaceholder': '例如：小隊, 橡木港, 秘密',
      'newModal.notesLabel': '筆記',
      'newModal.notesPlaceholder': '背景設定、動機、數值、線索...',
      'newModal.submit': '加入關係網',

      'linkModal.title': '建立關係',
      'linkModal.label': '關係標籤 *',
      'linkModal.placeholder': '例如：尋找中、任務委託人、同盟、持有者、效忠於',
      'linkModal.toneLabel': '關係性質',
      'linkModal.submit': '建立連結',

      'confirm.title': '確認操作',
      'confirm.message': '確定要執行此操作嗎？',
      'confirm.ok': '確認',
      'confirm.deleteTitle': '刪除條目',
      'confirm.deleteMsg': '確定要刪除「{name}」及其所有關聯連結嗎？',

      // Toasts
      'toast.saved': '已儲存',
      'toast.syncedParty': '已同步隊友的更新',
      'toast.quotaWarn': '儲存空間警告：請嘗試較小的背景圖片。',
      'toast.untangled': '關係網佈局已整理',
      'toast.connRemoved': '已移除連結',
      'toast.needTwoNodes': '請至少新增 2 個條目以建立連結',
      'toast.inviteCopied': '已複製邀請連結 (#{code})',
      'toast.roomCode': '房間代碼：{code}',
      'toast.localModeSync': '本機模式：請在首頁建立或加入房間以跨裝置同步',
      'toast.syncedRoom': '已與房間 #{code} 同步',
      'toast.addedEntry': '已新增「{name}」',
      'toast.relForged': '已建立關係',
      'toast.exported': '已匯出戰役資料',
      'toast.imported': '已匯入 {count} 個條目',
      'toast.importFailed': '匯入 JSON 檔案失敗',
      'toast.bgUpdated': '已更新卡片背景',
      'toast.imgLoadError': '無法載入圖片',
      'toast.bgApplied': '已套用卡片背景',
      'toast.bgCleared': '已清除卡片背景',
      'toast.bgRemoved': '已移除背景圖片',
      'toast.selectTargetFirst': '請先選擇或建立目標條目',
      'toast.enterNewName': '請輸入新條目的名稱',
      'toast.quickLinkAdded': '已新增快速連結',
      'toast.entryDeleted': '已刪除條目',
      'toast.flipped': '已反轉方向',
      'toast.singleArrow': '已切換為單向箭頭',
      'toast.doubleArrow': '已切換為雙向箭頭',
      'toast.connDeleted': '已刪除連結'
    }
  };

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'zh-Hant') return saved;
    } catch (_) {}
    const navLang = (navigator.language || '').toLowerCase();
    return navLang.startsWith('zh') ? 'zh-Hant' : 'en';
  }

  let currentLang = detectInitialLang();
  document.documentElement.lang = currentLang;

  function t(key, vars = {}) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    let template = dict[key] !== undefined ? dict[key] : (TRANSLATIONS.en[key] !== undefined ? TRANSLATIONS.en[key] : key);
    Object.keys(vars).forEach(k => {
      template = template.replace(new RegExp(`\\{${k}\\}`, 'g'), () => String(vars[k]));
    });
    return template;
  }

  function updateLanguageToggleButtons() {
    document.querySelectorAll('[data-set-lang]').forEach(btn => {
      const isTarget = btn.getAttribute('data-set-lang') === currentLang;
      btn.setAttribute('aria-pressed', String(isTarget));
      if (isTarget) {
        btn.classList.add('indigo-control-active');
        btn.classList.remove('text-white/75', 'hover:text-white');
      } else {
        btn.classList.remove('indigo-control-active');
        btn.classList.add('text-white/75', 'hover:text-white');
      }
    });
  }

  function applyTranslations(root = document) {
    root.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    root.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
    root.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', t(key));
    });
    root.querySelectorAll('[data-i18n-preset]').forEach(el => {
      const key = el.getAttribute('data-i18n-preset');
      if (key) {
        const label = t(key);
        el.setAttribute('data-preset-label', label);
        el.textContent = label;
      }
    });
    updateLanguageToggleButtons();
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'zh-Hant') return;
    currentLang = lang;
    document.documentElement.lang = currentLang;
    try { localStorage.setItem(LANG_STORAGE_KEY, currentLang); } catch (_) {}
    applyTranslations(document);
    window.dispatchEvent(new CustomEvent('d1:langchange', { detail: { lang: currentLang } }));
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-set-lang]');
    if (btn) {
      e.preventDefault();
      setLang(btn.getAttribute('data-set-lang'));
    }
  });

  window.D1_I18N = {
    getLang: () => currentLang,
    setLang,
    t,
    applyTranslations
  };
})();