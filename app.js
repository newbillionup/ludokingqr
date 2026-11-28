/* =====================================================================
   LudoKar — Telegram Mini App (Ludo)
   Platforma avtorı: @Qonarbaev_Darmenbay
   ---------------------------------------------------------------------
   1) Firebase konsolınan (Project settings → Your apps → Web app) alınǵan
      konfiguraciyanı tómenge qoyıń. Realtime Database ashılǵan bolıwı kerek.
   2) BOT_USERNAME — botıńızdıń atı (@ belgisiz), shaqırıw siltemeleri ushın.
   ===================================================================== */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyB1pBqKvk5tzNz-n1iJ0G85OtUM6rz1OUA",
  authDomain: "ludokingqr.firebaseapp.com",
  databaseURL: "https://ludokingqr-default-rtdb.firebaseio.com",
  projectId: "ludokingqr",
  storageBucket: "ludokingqr.firebasestorage.app",
  messagingSenderId: "714257582134",
  appId: "1:714257582134:web:ec56b0278d64561086b097",
};
const BOT_USERNAME = "";      // mısalı: "LudoKarBot"
const APP_SHORT_NAME = "";    // BotFather /newapp qısqa atı (bolmasa bos qaldırıń)
const TURN_SERVER = null;     // ixtiyariy: { urls: "turn:...", username: "...", credential: "..." }

/* ---------------- Tekstler (5 til) ---------------- */
const I18N = {
  kaa: {
    theme_note: 'Bul temanı óz ekranıńızda kóresiz.', piece_style: 'Tas stili', all_badges: 'Barlıq nishanlar', less: 'Jasırıw', back_chat: 'Chatqa qaytıw', dice_wait: 'Kubik', 
    tab_play: 'Oynaw', tab_profile: 'Profil', tab_tour: 'Turnir', tab_settings: 'Sazlamalar',
    hello: 'Sálem', choose_mode: 'Oyın rejimin saylań',
    standart: 'Standart', standart_d: 'Bólme ash, doslarıńdı shaqır', random: 'Random', random_d: 'Tosınnan oyınshılar menen',
    team: 'Komanda', team_d: '2 × 2 komanda bolıp oyna', players_n: 'Oyınshı sanı', create: 'Bólme ashıw',
    enter_code: 'Kod arqalı kiriw', code_ph: 'Bólme kodı', join: 'Kiriw', online_now: 'házir oynap atır',
    waiting_players: 'Oyınshılar kútilmekte', invite: 'Shaqırıw', start: 'Baslaw', leave: 'Shıǵıw',
    host_starts: 'Oyındı bólmeni ashqan adam baslaydı', host: 'Host', you: 'Siz', waiting_host: 'Host baslawın kútiń…',
    auto_start: 'Avtomat baslanadı', team_need4: 'Komanda rejimi ushın 4 oyınshı kerek', copy_code: 'Kodtı kóshiriw', copied: 'Kóshirildi',
    rating: 'Reyting', games: 'Oyınlar', wins: 'Jeńisler', winrate: 'Jeńis payızı', best_streak: 'Eń jaqsı seriya',
    badges: 'Nishanlar', history: 'Sońǵı oyınlar', leaderboard: 'Reyting kestesi', your_place: 'Sizdiń orın', captures: 'Tutıp alıwlar',
    board_theme: 'Taxta teması', theme_classic: 'Klassik', theme_dark: 'Qarańǵı', skins: 'Tas skinleri', free: 'Tegin',
    selected: 'Saylanǵan', choose: 'Saylaw', language: 'Til', sound: 'Dawıs effektleri', vibration: 'Vibraciya', other: 'Basqa',
    register: 'Qatnasıw', registered: 'Siz dizimdesiz', unregister: 'Dizimnen shıǵıw', participants: 'Qatnasıwshılar',
    stage: 'Basqısh', players: 'Oyınshılar', prize1: '1-orın', prize2: '2-orın', prize3: '3-orın', news: 'Turnir jańalıqları',
    no_tour: 'Házirshe aktiv turnir joq', no_tour_d: 'Jańa turnir ashılǵanda usı jerde kóresiz', my_match: 'Sizdiń matchıńız',
    enter_match: 'Matchqa kiriw', opponent: 'Qarsılas', match_wait: 'Basqa matchlar tamamlanıwın kútiń', match_won: 'Siz keyingi basqıshqa óttińiz!',
    eliminated: 'Siz turnirden shıqtıńız', bracket: 'Kesteler', reg_open: 'Dizim ashıq', running: 'Dawam etpekte', finished: 'Juwmaqlandı',
    champion: 'Chempion', starts_at: 'Baslanıw', final: 'Final', semi: 'Yarım final', quarter: 'Sherek final',
    your_turn: 'Sizdiń júrisińiz', tap_dice: 'Kubikti basıń', choose_token: 'Tastı saylań', waiting_turn: 'júris jasap atır',
    captured: 'tutıp aldı!', win_title: 'Jeńis!', lose_title: 'Oyın juwmaqlandı', place: 'orın', back_home: 'Bas betke', play_again: 'Jáne oynaw',
    mic: 'Mikrofon', mic_on: 'Mikrofon qosıldı', mic_off: 'Mikrofon óshirildi', mic_denied: 'Mikrofonǵa ruqsat berilmedi', mic_free: 'Mikrofon — hámmege tegin',
    speaker_off: 'Dawıs óshirildi', speaker_on: 'Dawıs qosıldı', chat: 'Chat', left_game: 'oyınnan shıqtı',
    afk_warn: 'Júris jasamadıńız! 3 ret bolsa — 1 saat blok', banned: 'Siz waqtınsha bloklandıńız', banned_until: 'Blok tamamlanıwı',
    room_not_found: 'Bólme tabılmadı', room_full: 'Bólme tolı', room_started: 'Oyın baslanıp ketken', only_host: 'Tek host baslay aladı',
    need_2: 'Keminde 2 oyınshı kerek', team_need_4: 'Komanda ushın 4 oyınshı kerek', not_in_tournament: 'Siz bul matchta joqsız',
    connecting: 'Baylanıs ornatılmaqta…', three_sixes: '3 ret 6 — júris kúydi', no_moves: 'Júris joq', extra_turn: 'Jáne bir júris!',
    auto_move: 'Avtomat júris', leave_confirm: 'Oyınnan shıǵasız ba? Reyting kemeyedi.', kicked_afk: '3 ret júris jasamadıńız. 1 saatqa bloklandıńız.',
    kicked_admin: 'Admin tárepinen bólme jabıldı', reg_closed: 'Dizim jabıq', full: 'Orın qalmadı', disqualified: 'Siz shıǵarılǵansız',
    leagues: { bronze: 'Bronza', silver: 'Gúmis', gold: 'Altın', platinum: 'Platina', diamond: 'Almaz' },
    badge: { first_win: 'Birinshi jeńis', wins10: '10 jeńis', wins50: '50 jeńis', streak3: 'Qatarına 3', streak5: 'Qatarına 5', games10: '10 oyın', games50: '50 oyın', games100: '100 oyın', games500: '500 oyın', gold: 'Altın liga', hunter: 'Ańshı', tourn: 'Turnir jeńimpazı' },
    skin: { classic: 'Klassik', obsidian: 'Obsidian', gold: 'Altın', crystal: 'Kristal', crown: 'Taj', phoenix: 'Feniks' },
    skin_d: { classic: 'Ádettegi taslar', obsidian: 'Qara tas · tútin', gold: 'Jıltıraǵan altın', crystal: 'Móldir kristal', crown: 'Taj kiygen taslar', phoenix: 'Tiri jalın' },
    modes: { standart: 'Standart', random: 'Random', team: 'Komanda', tournament: 'Turnir' },
    quick: ['👋 Sálem!', '😂', '🔥', '😎', '😡', '🍀 Sáttilik!', 'GG 👍', 'Tezirek!', '😭', '🎲'],
    invite_text: 'LudoKar-da men menen Ludo oyna! 🎲', team_a: 'A komanda', team_b: 'B komanda', admin: 'Admin panel',
    main_groups: 'Tiykarǵı gruppalar', time_left: 's',
  },
  en: {
    theme_note: 'You will see this theme on your screen.', piece_style: 'Token style', all_badges: 'All badges', less: 'Hide', back_chat: 'Back to chat', dice_wait: 'Dice', 
    tab_play: 'Play', tab_profile: 'Profile', tab_tour: 'Tournament', tab_settings: 'Settings',
    hello: 'Hi', choose_mode: 'Choose a game mode',
    standart: 'Standard', standart_d: 'Open a room, invite friends', random: 'Random', random_d: 'Play with random players',
    team: 'Team', team_d: 'Play 2 × 2 as a team', players_n: 'Players', create: 'Create room',
    enter_code: 'Join with code', code_ph: 'Room code', join: 'Join', online_now: 'playing now',
    waiting_players: 'Waiting for players', invite: 'Invite', start: 'Start', leave: 'Leave',
    host_starts: 'The room creator starts the game', host: 'Host', you: 'You', waiting_host: 'Waiting for host…',
    auto_start: 'Auto start in', team_need4: 'Team mode needs 4 players', copy_code: 'Copy code', copied: 'Copied',
    rating: 'Rating', games: 'Games', wins: 'Wins', winrate: 'Win rate', best_streak: 'Best streak',
    badges: 'Badges', history: 'Recent games', leaderboard: 'Leaderboard', your_place: 'Your place', captures: 'Captures',
    board_theme: 'Board theme', theme_classic: 'Classic', theme_dark: 'Dark', skins: 'Token skins', free: 'Free',
    selected: 'Selected', choose: 'Choose', language: 'Language', sound: 'Sound effects', vibration: 'Vibration', other: 'Other',
    register: 'Join', registered: 'You are registered', unregister: 'Leave list', participants: 'Participants',
    stage: 'Stage', players: 'Players', prize1: '1st place', prize2: '2nd place', prize3: '3rd place', news: 'Tournament news',
    no_tour: 'No active tournament yet', no_tour_d: 'New tournaments will appear here', my_match: 'Your match',
    enter_match: 'Enter match', opponent: 'Opponent', match_wait: 'Wait for other matches to finish', match_won: 'You advanced to the next stage!',
    eliminated: 'You are out of the tournament', bracket: 'Bracket', reg_open: 'Registration open', running: 'In progress', finished: 'Finished',
    champion: 'Champion', starts_at: 'Starts', final: 'Final', semi: 'Semi-final', quarter: 'Quarter-final',
    your_turn: 'Your turn', tap_dice: 'Tap the dice', choose_token: 'Pick a token', waiting_turn: 'is moving',
    captured: 'captured!', win_title: 'Victory!', lose_title: 'Game over', place: 'place', back_home: 'Home', play_again: 'Play again',
    mic: 'Microphone', mic_on: 'Mic on', mic_off: 'Mic off', mic_denied: 'Microphone permission denied', mic_free: 'Microphone is free for everyone',
    speaker_off: 'Sound muted', speaker_on: 'Sound on', chat: 'Chat', left_game: 'left the game',
    afk_warn: 'You missed your turn! 3 times = 1 hour block', banned: 'You are temporarily blocked', banned_until: 'Block ends',
    room_not_found: 'Room not found', room_full: 'Room is full', room_started: 'Game already started', only_host: 'Only the host can start',
    need_2: 'At least 2 players needed', team_need_4: 'Team needs 4 players', not_in_tournament: 'You are not in this match',
    connecting: 'Connecting…', three_sixes: 'Three 6s — turn lost', no_moves: 'No moves', extra_turn: 'Extra turn!',
    auto_move: 'Auto move', leave_confirm: 'Leave the game? Your rating will drop.', kicked_afk: 'You missed 3 turns. Blocked for 1 hour.',
    kicked_admin: 'Room closed by admin', reg_closed: 'Registration closed', full: 'No seats left', disqualified: 'You are disqualified',
    leagues: { bronze: 'Bronze', silver: 'Silver', gold: 'Gold', platinum: 'Platinum', diamond: 'Diamond' },
    badge: { first_win: 'First win', wins10: '10 wins', wins50: '50 wins', streak3: '3 in a row', streak5: '5 in a row', games10: '10 games', games50: '50 games', games100: '100 games', games500: '500 games', gold: 'Gold league', hunter: 'Hunter', tourn: 'Tournament winner' },
    skin: { classic: 'Classic', obsidian: 'Obsidian', gold: 'Gold', crystal: 'Crystal', crown: 'Crown', phoenix: 'Phoenix' },
    skin_d: { classic: 'Regular tokens', obsidian: 'Black stone · smoke', gold: 'Shiny gold', crystal: 'Clear crystal', crown: 'Crowned tokens', phoenix: 'Living flame' },
    modes: { standart: 'Standard', random: 'Random', team: 'Team', tournament: 'Tournament' },
    quick: ['👋 Hi!', '😂', '🔥', '😎', '😡', '🍀 Good luck!', 'GG 👍', 'Hurry up!', '😭', '🎲'],
    invite_text: 'Play Ludo with me on LudoKar! 🎲', team_a: 'Team A', team_b: 'Team B', admin: 'Admin panel',
    main_groups: 'Main groups', time_left: 's',
  },
  ru: {
    theme_note: 'Эту тему видите только вы.', piece_style: 'Стиль фишек', all_badges: 'Все значки', less: 'Скрыть', back_chat: 'В чат', dice_wait: 'Кубик', 
    tab_play: 'Играть', tab_profile: 'Профиль', tab_tour: 'Турнир', tab_settings: 'Настройки',
    hello: 'Привет', choose_mode: 'Выберите режим',
    standart: 'Стандарт', standart_d: 'Создай комнату, позови друзей', random: 'Случайный', random_d: 'Со случайными игроками',
    team: 'Команда', team_d: 'Игра 2 × 2 командами', players_n: 'Игроков', create: 'Создать комнату',
    enter_code: 'Войти по коду', code_ph: 'Код комнаты', join: 'Войти', online_now: 'играют сейчас',
    waiting_players: 'Ожидание игроков', invite: 'Пригласить', start: 'Начать', leave: 'Выйти',
    host_starts: 'Игру начинает создатель комнаты', host: 'Хост', you: 'Вы', waiting_host: 'Ждём хоста…',
    auto_start: 'Автостарт через', team_need4: 'Для команды нужно 4 игрока', copy_code: 'Копировать код', copied: 'Скопировано',
    rating: 'Рейтинг', games: 'Игры', wins: 'Победы', winrate: 'Процент побед', best_streak: 'Лучшая серия',
    badges: 'Значки', history: 'Последние игры', leaderboard: 'Таблица рейтинга', your_place: 'Ваше место', captures: 'Взятия',
    board_theme: 'Тема доски', theme_classic: 'Классика', theme_dark: 'Тёмная', skins: 'Скины фишек', free: 'Бесплатно',
    selected: 'Выбрано', choose: 'Выбрать', language: 'Язык', sound: 'Звуки', vibration: 'Вибрация', other: 'Другое',
    register: 'Участвовать', registered: 'Вы в списке', unregister: 'Выйти из списка', participants: 'Участники',
    stage: 'Этап', players: 'Игроки', prize1: '1 место', prize2: '2 место', prize3: '3 место', news: 'Новости турнира',
    no_tour: 'Пока нет активного турнира', no_tour_d: 'Новые турниры появятся здесь', my_match: 'Ваш матч',
    enter_match: 'Войти в матч', opponent: 'Соперник', match_wait: 'Ждите окончания других матчей', match_won: 'Вы прошли в следующий этап!',
    eliminated: 'Вы выбыли из турнира', bracket: 'Сетка', reg_open: 'Регистрация открыта', running: 'Идёт', finished: 'Завершён',
    champion: 'Чемпион', starts_at: 'Старт', final: 'Финал', semi: 'Полуфинал', quarter: 'Четвертьфинал',
    your_turn: 'Ваш ход', tap_dice: 'Нажмите на кубик', choose_token: 'Выберите фишку', waiting_turn: 'ходит',
    captured: 'срубил!', win_title: 'Победа!', lose_title: 'Игра окончена', place: 'место', back_home: 'На главную', play_again: 'Ещё раз',
    mic: 'Микрофон', mic_on: 'Микрофон включён', mic_off: 'Микрофон выключен', mic_denied: 'Нет доступа к микрофону', mic_free: 'Микрофон бесплатен для всех',
    speaker_off: 'Звук выключен', speaker_on: 'Звук включён', chat: 'Чат', left_game: 'вышел из игры',
    afk_warn: 'Вы пропустили ход! 3 раза — блок на 1 час', banned: 'Вы временно заблокированы', banned_until: 'Блок до',
    room_not_found: 'Комната не найдена', room_full: 'Комната заполнена', room_started: 'Игра уже началась', only_host: 'Начать может только хост',
    need_2: 'Нужно минимум 2 игрока', team_need_4: 'Для команды нужно 4 игрока', not_in_tournament: 'Вы не участник этого матча',
    connecting: 'Подключение…', three_sixes: 'Три шестёрки — ход сгорел', no_moves: 'Нет ходов', extra_turn: 'Ещё ход!',
    auto_move: 'Автоход', leave_confirm: 'Выйти из игры? Рейтинг уменьшится.', kicked_afk: 'Вы пропустили 3 хода. Блок на 1 час.',
    kicked_admin: 'Комната закрыта админом', reg_closed: 'Регистрация закрыта', full: 'Мест нет', disqualified: 'Вы дисквалифицированы',
    leagues: { bronze: 'Бронза', silver: 'Серебро', gold: 'Золото', platinum: 'Платина', diamond: 'Алмаз' },
    badge: { first_win: 'Первая победа', wins10: '10 побед', wins50: '50 побед', streak3: '3 подряд', streak5: '5 подряд', games10: '10 игр', games50: '50 игр', games100: '100 игр', games500: '500 игр', gold: 'Золотая лига', hunter: 'Охотник', tourn: 'Победитель турнира' },
    skin: { classic: 'Классика', obsidian: 'Обсидиан', gold: 'Золото', crystal: 'Кристалл', crown: 'Корона', phoenix: 'Феникс' },
    skin_d: { classic: 'Обычные фишки', obsidian: 'Чёрный камень · дым', gold: 'Блестящее золото', crystal: 'Прозрачный кристалл', crown: 'Фишки с короной', phoenix: 'Живое пламя' },
    modes: { standart: 'Стандарт', random: 'Случайный', team: 'Команда', tournament: 'Турнир' },
    quick: ['👋 Привет!', '😂', '🔥', '😎', '😡', '🍀 Удачи!', 'GG 👍', 'Быстрее!', '😭', '🎲'],
    invite_text: 'Сыграй со мной в Лудо в LudoKar! 🎲', team_a: 'Команда A', team_b: 'Команда B', admin: 'Админ-панель',
    main_groups: 'Основные группы', time_left: 'с',
  },
  kk: {
    theme_note: 'Бұл тақырыпты өз экраныңызда көресіз.', piece_style: 'Тас стилі', all_badges: 'Барлық белгілер', less: 'Жасыру', back_chat: 'Чатқа оралу', dice_wait: 'Кубик', 
    tab_play: 'Ойнау', tab_profile: 'Профиль', tab_tour: 'Турнир', tab_settings: 'Баптаулар',
    hello: 'Сәлем', choose_mode: 'Ойын режимін таңдаңыз',
    standart: 'Стандарт', standart_d: 'Бөлме ашып, достарыңды шақыр', random: 'Кездейсоқ', random_d: 'Кездейсоқ ойыншылармен',
    team: 'Команда', team_d: '2 × 2 команда болып ойна', players_n: 'Ойыншы саны', create: 'Бөлме ашу',
    enter_code: 'Код арқылы кіру', code_ph: 'Бөлме коды', join: 'Кіру', online_now: 'қазір ойнап жатыр',
    waiting_players: 'Ойыншылар күтілуде', invite: 'Шақыру', start: 'Бастау', leave: 'Шығу',
    host_starts: 'Ойынды бөлмені ашқан адам бастайды', host: 'Хост', you: 'Сіз', waiting_host: 'Хостты күтіңіз…',
    auto_start: 'Автобастау', team_need4: 'Команда үшін 4 ойыншы керек', copy_code: 'Кодты көшіру', copied: 'Көшірілді',
    rating: 'Рейтинг', games: 'Ойындар', wins: 'Жеңістер', winrate: 'Жеңіс пайызы', best_streak: 'Үздік серия',
    badges: 'Белгілер', history: 'Соңғы ойындар', leaderboard: 'Рейтинг кестесі', your_place: 'Сіздің орын', captures: 'Ұстаулар',
    board_theme: 'Тақта тақырыбы', theme_classic: 'Классик', theme_dark: 'Қараңғы', skins: 'Тас скиндері', free: 'Тегін',
    selected: 'Таңдалған', choose: 'Таңдау', language: 'Тіл', sound: 'Дыбыс эффектілері', vibration: 'Діріл', other: 'Басқа',
    register: 'Қатысу', registered: 'Сіз тізімдесіз', unregister: 'Тізімнен шығу', participants: 'Қатысушылар',
    stage: 'Кезең', players: 'Ойыншылар', prize1: '1-орын', prize2: '2-орын', prize3: '3-орын', news: 'Турнир жаңалықтары',
    no_tour: 'Әзірге белсенді турнир жоқ', no_tour_d: 'Жаңа турнирлер осында шығады', my_match: 'Сіздің матч',
    enter_match: 'Матчқа кіру', opponent: 'Қарсылас', match_wait: 'Басқа матчтардың аяқталуын күтіңіз', match_won: 'Сіз келесі кезеңге өттіңіз!',
    eliminated: 'Сіз турнирден шықтыңыз', bracket: 'Кесте', reg_open: 'Тіркеу ашық', running: 'Жүріп жатыр', finished: 'Аяқталды',
    champion: 'Чемпион', starts_at: 'Басталуы', final: 'Финал', semi: 'Жартылай финал', quarter: 'Ширек финал',
    your_turn: 'Сіздің жүрісіңіз', tap_dice: 'Кубикті басыңыз', choose_token: 'Тасты таңдаңыз', waiting_turn: 'жүріп жатыр',
    captured: 'ұстап алды!', win_title: 'Жеңіс!', lose_title: 'Ойын аяқталды', place: 'орын', back_home: 'Басты бет', play_again: 'Қайта ойнау',
    mic: 'Микрофон', mic_on: 'Микрофон қосылды', mic_off: 'Микрофон өшірілді', mic_denied: 'Микрофонға рұқсат жоқ', mic_free: 'Микрофон — барлығына тегін',
    speaker_off: 'Дыбыс өшірілді', speaker_on: 'Дыбыс қосылды', chat: 'Чат', left_game: 'ойыннан шықты',
    afk_warn: 'Жүріс жасамадыңыз! 3 рет — 1 сағат блок', banned: 'Сіз уақытша бұғатталдыңыз', banned_until: 'Блок аяқталуы',
    room_not_found: 'Бөлме табылмады', room_full: 'Бөлме толы', room_started: 'Ойын басталып кетті', only_host: 'Тек хост бастай алады',
    need_2: 'Кемінде 2 ойыншы керек', team_need_4: 'Команда үшін 4 ойыншы керек', not_in_tournament: 'Сіз бұл матчта жоқсыз',
    connecting: 'Байланыс орнатылуда…', three_sixes: '3 рет 6 — жүріс күйді', no_moves: 'Жүріс жоқ', extra_turn: 'Тағы бір жүріс!',
    auto_move: 'Автожүріс', leave_confirm: 'Ойыннан шығасыз ба? Рейтинг азаяды.', kicked_afk: '3 рет жүрмедіңіз. 1 сағатқа бұғатталдыңыз.',
    kicked_admin: 'Бөлмені админ жапты', reg_closed: 'Тіркеу жабық', full: 'Орын қалмады', disqualified: 'Сіз шығарылдыңыз',
    leagues: { bronze: 'Қола', silver: 'Күміс', gold: 'Алтын', platinum: 'Платина', diamond: 'Алмас' },
    badge: { first_win: 'Алғашқы жеңіс', wins10: '10 жеңіс', wins50: '50 жеңіс', streak3: 'Қатарынан 3', streak5: 'Қатарынан 5', games10: '10 ойын', games50: '50 ойын', games100: '100 ойын', games500: '500 ойын', gold: 'Алтын лига', hunter: 'Аңшы', tourn: 'Турнир жеңімпазы' },
    skin: { classic: 'Классик', obsidian: 'Обсидиан', gold: 'Алтын', crystal: 'Кристалл', crown: 'Тәж', phoenix: 'Феникс' },
    skin_d: { classic: 'Қарапайым тастар', obsidian: 'Қара тас · түтін', gold: 'Жылтыр алтын', crystal: 'Мөлдір кристалл', crown: 'Тәж киген тастар', phoenix: 'Тірі жалын' },
    modes: { standart: 'Стандарт', random: 'Кездейсоқ', team: 'Команда', tournament: 'Турнир' },
    quick: ['👋 Сәлем!', '😂', '🔥', '😎', '😡', '🍀 Сәттілік!', 'GG 👍', 'Тезірек!', '😭', '🎲'],
    invite_text: 'LudoKar-да менімен Ludo ойна! 🎲', team_a: 'A команда', team_b: 'B команда', admin: 'Админ панель',
    main_groups: 'Негізгі топтар', time_left: 'с',
  },
  uz: {
    theme_note: 'Bu mavzuni o‘z ekraningizda ko‘rasiz.', piece_style: 'Tosh uslubi', all_badges: 'Barcha nishonlar', less: 'Yashirish', back_chat: 'Chatga qaytish', dice_wait: 'Kubik', 
    tab_play: 'O‘ynash', tab_profile: 'Profil', tab_tour: 'Turnir', tab_settings: 'Sozlamalar',
    hello: 'Salom', choose_mode: 'O‘yin rejimini tanlang',
    standart: 'Standart', standart_d: 'Xona och, do‘stlaringni chaqir', random: 'Random', random_d: 'Tasodifiy o‘yinchilar bilan',
    team: 'Jamoa', team_d: '2 × 2 jamoa bo‘lib o‘yna', players_n: 'O‘yinchilar soni', create: 'Xona ochish',
    enter_code: 'Kod orqali kirish', code_ph: 'Xona kodi', join: 'Kirish', online_now: 'hozir o‘ynayapti',
    waiting_players: 'O‘yinchilar kutilmoqda', invite: 'Taklif qilish', start: 'Boshlash', leave: 'Chiqish',
    host_starts: 'O‘yinni xonani ochgan odam boshlaydi', host: 'Xost', you: 'Siz', waiting_host: 'Xostni kuting…',
    auto_start: 'Avto boshlanish', team_need4: 'Jamoa uchun 4 o‘yinchi kerak', copy_code: 'Kodni nusxalash', copied: 'Nusxalandi',
    rating: 'Reyting', games: 'O‘yinlar', wins: 'G‘alabalar', winrate: 'G‘alaba foizi', best_streak: 'Eng yaxshi seriya',
    badges: 'Nishonlar', history: 'So‘nggi o‘yinlar', leaderboard: 'Reyting jadvali', your_place: 'Sizning o‘rin', captures: 'Urishlar',
    board_theme: 'Taxta mavzusi', theme_classic: 'Klassik', theme_dark: 'Qorong‘i', skins: 'Tosh skinlari', free: 'Bepul',
    selected: 'Tanlangan', choose: 'Tanlash', language: 'Til', sound: 'Ovoz effektlari', vibration: 'Vibratsiya', other: 'Boshqa',
    register: 'Qatnashish', registered: 'Siz ro‘yxatdasiz', unregister: 'Ro‘yxatdan chiqish', participants: 'Ishtirokchilar',
    stage: 'Bosqich', players: 'O‘yinchilar', prize1: '1-o‘rin', prize2: '2-o‘rin', prize3: '3-o‘rin', news: 'Turnir yangiliklari',
    no_tour: 'Hozircha faol turnir yo‘q', no_tour_d: 'Yangi turnirlar shu yerda chiqadi', my_match: 'Sizning matchingiz',
    enter_match: 'Matchga kirish', opponent: 'Raqib', match_wait: 'Boshqa matchlar tugashini kuting', match_won: 'Siz keyingi bosqichga o‘tdingiz!',
    eliminated: 'Siz turnirdan chiqdingiz', bracket: 'Jadval', reg_open: 'Ro‘yxat ochiq', running: 'Davom etmoqda', finished: 'Yakunlandi',
    champion: 'Chempion', starts_at: 'Boshlanish', final: 'Final', semi: 'Yarim final', quarter: 'Chorak final',
    your_turn: 'Sizning yurishingiz', tap_dice: 'Kubikni bosing', choose_token: 'Toshni tanlang', waiting_turn: 'yurmoqda',
    captured: 'urib oldi!', win_title: 'G‘alaba!', lose_title: 'O‘yin tugadi', place: 'o‘rin', back_home: 'Bosh sahifa', play_again: 'Yana o‘ynash',
    mic: 'Mikrofon', mic_on: 'Mikrofon yoqildi', mic_off: 'Mikrofon o‘chirildi', mic_denied: 'Mikrofonga ruxsat berilmadi', mic_free: 'Mikrofon — hammaga bepul',
    speaker_off: 'Ovoz o‘chirildi', speaker_on: 'Ovoz yoqildi', chat: 'Chat', left_game: 'o‘yindan chiqdi',
    afk_warn: 'Yurish qilmadingiz! 3 marta — 1 soat blok', banned: 'Siz vaqtincha bloklandingiz', banned_until: 'Blok tugashi',
    room_not_found: 'Xona topilmadi', room_full: 'Xona to‘la', room_started: 'O‘yin boshlanib ketgan', only_host: 'Faqat xost boshlay oladi',
    need_2: 'Kamida 2 o‘yinchi kerak', team_need_4: 'Jamoa uchun 4 o‘yinchi kerak', not_in_tournament: 'Siz bu matchda yo‘qsiz',
    connecting: 'Ulanmoqda…', three_sixes: '3 marta 6 — yurish kuydi', no_moves: 'Yurish yo‘q', extra_turn: 'Yana bir yurish!',
    auto_move: 'Avto yurish', leave_confirm: 'O‘yindan chiqasizmi? Reyting kamayadi.', kicked_afk: '3 marta yurmadingiz. 1 soatga bloklandingiz.',
    kicked_admin: 'Xonani admin yopdi', reg_closed: 'Ro‘yxat yopiq', full: 'Joy qolmadi', disqualified: 'Siz chetlatilgansiz',
    leagues: { bronze: 'Bronza', silver: 'Kumush', gold: 'Oltin', platinum: 'Platina', diamond: 'Olmos' },
    badge: { first_win: 'Birinchi g‘alaba', wins10: '10 g‘alaba', wins50: '50 g‘alaba', streak3: 'Ketma-ket 3', streak5: 'Ketma-ket 5', games10: '10 o‘yin', games50: '50 o‘yin', games100: '100 o‘yin', games500: '500 o‘yin', gold: 'Oltin liga', hunter: 'Ovchi', tourn: 'Turnir g‘olibi' },
    skin: { classic: 'Klassik', obsidian: 'Obsidian', gold: 'Oltin', crystal: 'Kristall', crown: 'Toj', phoenix: 'Feniks' },
    skin_d: { classic: 'Oddiy toshlar', obsidian: 'Qora tosh · tutun', gold: 'Yaltiroq oltin', crystal: 'Tiniq kristall', crown: 'Toj kiygan toshlar', phoenix: 'Tirik alanga' },
    modes: { standart: 'Standart', random: 'Random', team: 'Jamoa', tournament: 'Turnir' },
    quick: ['👋 Salom!', '😂', '🔥', '😎', '😡', '🍀 Omad!', 'GG 👍', 'Tezroq!', '😭', '🎲'],
    invite_text: 'LudoKar’da men bilan Ludo o‘yna! 🎲', team_a: 'A jamoa', team_b: 'B jamoa', admin: 'Admin panel',
    main_groups: 'Asosiy guruhlar', time_left: 's',
  },
};
const LANGS = [
  { code: 'en', name: 'English', flag: '🇬🇧' }, { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'kaa', name: 'Qaraqalpaqsha', flag: '🇺🇿' }, { code: 'kk', name: 'Қазақша', flag: '🇰🇿' }, { code: 'uz', name: 'O‘zbekcha', flag: '🇺🇿' },
];

/* =====================================================================
   LudoKar — Mini App (Firebase real-time). Tómende — tiykarǵı kod.
   ===================================================================== */
(() => {
  'use strict';
  const tg = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData ? window.Telegram.WebApp : null;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const TURN_MS = 15000;          // júris waqtı
  const AFK_LIMIT = 3;            // 3 ret júris jasamasa
  const AFK_BAN = 60 * 60 * 1000; // 1 saat blok
  const RANDOM_WAIT = 20000;

  if (tg) {
    tg.ready(); tg.expand();
    try { tg.setHeaderColor('#06060b'); tg.setBackgroundColor('#06060b'); } catch (e) { /* */ }
    try { tg.disableVerticalSwipes && tg.disableVerticalSwipes(); } catch (e) { /* */ }
  }

  // ---------------- Firebase ----------------
  if (!window.firebase || !FIREBASE_CONFIG.databaseURL || FIREBASE_CONFIG.databaseURL.includes('YOUR')) {
    document.getElementById('app').innerHTML = '<div class="glass empty-st" style="margin-top:28vh"><div class="e">⚙️</div><b>Firebase sazlanbaǵan</b><p>app.js faylınıń basındaǵı FIREBASE_CONFIG-ti toltırıń.</p></div>';
    return;
  }
  firebase.initializeApp(FIREBASE_CONFIG);
  const db = firebase.database();
  let tOff = 0;
  db.ref('.info/serverTimeOffset').on('value', s => { tOff = s.val() || 0; });
  const now = () => Date.now() + tOff;
  const today = () => new Date(now() + 5 * 3600e3).toISOString().slice(0, 10);

  // ---------------- Paydalanıwshı ----------------
  let U = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
  if (!U) {
    let dev = sessionStorage.getItem('dev_user');
    if (!dev) {
      const n = new URLSearchParams(location.search).get('dev') || ('Mehman' + Math.floor(Math.random() * 900 + 100));
      dev = JSON.stringify({ id: 'dev' + Math.floor(Math.random() * 1e8), first_name: n });
      sessionStorage.setItem('dev_user', dev);
    }
    U = JSON.parse(dev);
  }
  const UID = String(U.id);
  const MY_NAME = [U.first_name, U.last_name].filter(Boolean).join(' ').trim() || U.username || 'Oyınshı';
  const MY_PHOTO = U.photo_url || '';

  const S = {
    me: null, lang: 'kaa', tab: 'profile', room: null, code: null, prevKey: '',
    tours: [], news: [], disp: {}, queue: Promise.resolve(), lastSeq: -1, allBadges: false, rx: 0, ry: 0,
  };
  const t = (k, v) => {
    const pick = d => k.split('.').reduce((o, p) => (o ? o[p] : undefined), d);
    let s = pick(I18N[S.lang] || I18N.kaa);
    if (s === undefined) s = pick(I18N.kaa);
    if (s === undefined) return k;
    if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]);
    return s;
  };

  // ---------------- UI kómekshiler ----------------
  function toast(msg, type) {
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'err' ? ' err' : '');
    el.textContent = msg;
    $('#toast-root').appendChild(el);
    setTimeout(() => { el.style.transition = 'all .3s'; el.style.opacity = '0'; el.style.transform = 'translateY(-14px)'; }, 2300);
    setTimeout(() => el.remove(), 2700);
  }
  function haptic(kind = 'light') {
    if (!tg || !tg.HapticFeedback) return;
    try {
      if (['success', 'error', 'warning'].includes(kind)) tg.HapticFeedback.notificationOccurred(kind);
      else if (kind === 'select') tg.HapticFeedback.selectionChanged();
      else tg.HapticFeedback.impactOccurred(kind);
    } catch (e) { /* */ }
  }
  let sheetClose = null;
  function sheet(html, onMount, onClose) {
    closeSheet(true);
    const root = $('#sheet-root');
    root.innerHTML = `<div class="sheet-back"></div><div class="sheet"><div class="grab"></div>${html}</div>`;
    root.firstChild.onclick = () => closeSheet();
    sheetClose = onClose || null;
    if (onMount) onMount(root.lastChild);
    setBackButton();
  }
  function closeSheet(instant) {
    const root = $('#sheet-root');
    if (!root.firstChild) return;
    const cb = sheetClose; sheetClose = null;
    if (instant) root.innerHTML = '';
    else {
      root.firstChild.classList.add('closing'); root.lastChild.classList.add('closing');
      setTimeout(() => { if (root.querySelector('.closing')) root.innerHTML = ''; }, 280);
    }
    if (cb) cb();
    setTimeout(setBackButton, 300);
  }
  function setBackButton() {
    if (!tg || !tg.BackButton) return;
    if ($('#sheet-root').firstChild) tg.BackButton.show(); else tg.BackButton.hide();
  }
  if (tg && tg.BackButton) tg.BackButton.onClick(() => { if ($('#sheet-root').firstChild) closeSheet(); });

  function avatar(u, cls = '') {
    const name = ((u && u.name) || '?').trim() || '?';
    const hue = [...String((u && u.id) || name)].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 360;
    const bg = `background:linear-gradient(140deg,hsl(${hue} 80% 60%),hsl(${(hue + 60) % 360} 75% 42%))`;
    const letter = esc(name[0].toUpperCase());
    if (u && u.photo) return `<div class="avatar ${cls}" style="${bg}"><span>${letter}</span><img src="${esc(u.photo)}" alt="" onerror="this.remove()"></div>`;
    return `<div class="avatar ${cls}" style="${bg}"><span>${letter}</span></div>`;
  }
  const fmtDate = ts => { const d = new Date(ts); return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' }) + ' ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }); };

  // ---------------- Ses ----------------
  let actx = null;
  function beep(type) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const T0 = actx.currentTime;
      const tone = (f, d, delay = 0, wave = 'sine', vol = 0.12) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = wave; o.frequency.setValueAtTime(f, T0 + delay);
        g.gain.setValueAtTime(0.0001, T0 + delay); g.gain.exponentialRampToValueAtTime(vol, T0 + delay + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, T0 + delay + d);
        o.connect(g).connect(actx.destination); o.start(T0 + delay); o.stop(T0 + delay + d + 0.02);
      };
      if (type === 'dice') { for (let i = 0; i < 6; i++) tone(160 + Math.random() * 320, 0.05, i * 0.08, 'triangle', 0.08); }
      else if (type === 'step') tone(680, 0.06, 0, 'sine', 0.06);
      else if (type === 'capture') { tone(520, 0.12, 0, 'square', 0.05); tone(250, 0.25, 0.1, 'square', 0.05); }
      else if (type === 'home') { tone(784, 0.15); tone(1046, 0.25, 0.12); }
      else if (type === 'turn') { tone(880, 0.1, 0, 'sine', 0.07); tone(1174, 0.14, 0.09, 'sine', 0.07); }
      else if (type === 'win') { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, i * 0.12, 'triangle', 0.1)); }
      else if (type === 'lose') { [392, 330, 262].forEach((f, i) => tone(f, 0.3, i * 0.15, 'sine', 0.08)); }
      else if (type === 'pop') tone(1200, 0.05, 0, 'sine', 0.05);
    } catch (e) { /* */ }
  }

  // =====================================================================
  //  LUDO QAǴIYDALARI (hár bir júris Firebase transaction arqalı)
  // =====================================================================
  const COLORS = ['red', 'green', 'yellow', 'blue'];
  const START = { red: 0, green: 13, yellow: 26, blue: 39 };
  const SAFE = [0, 8, 13, 21, 26, 34, 39, 47];
  const absIdx = (c, p) => (START[c] + p) % 52;

  function norm(g) {
    if (!g) return g;
    g.order = g.order || []; g.colors = g.colors || {}; g.team = g.team || {};
    g.tokens = g.tokens || {}; g.movable = g.movable || []; g.winners = g.winners || [];
    g.left = g.left || {}; g.miss = g.miss || {}; g.names = g.names || {}; g.skins = g.skins || {};
    for (const uid of g.order) { const c = g.colors[uid]; const tk = g.tokens[c] || []; g.tokens[c] = [0, 1, 2, 3].map(i => (tk[i] === undefined ? -1 : tk[i])); }
    return g;
  }
  const canMove = (pos, d) => (pos === 56 ? false : pos === -1 ? d === 6 : pos + d <= 56);
  const tokOf = (g, uid) => g.tokens[g.colors[uid]];
  const allHome = (g, uid) => tokOf(g, uid).every(x => x === 56);
  const mates = (g, a, b) => g.mode === 'team' && g.team[a] === g.team[b];
  const movablesOf = (g, uid, d) => [0, 1, 2, 3].filter(i => canMove(tokOf(g, uid)[i], d));

  function newGame(players, mode) {
    const n = players.length;
    const set = n === 2 ? ['red', 'yellow'] : COLORS.slice(0, n);
    const g = { mode, order: [], colors: {}, team: {}, tokens: {}, names: {}, skins: {}, turn: 0, dice: 0, phase: 'roll', sixes: 0, movable: [], winners: [], left: {}, miss: {}, seq: 0, over: false, turnEnds: now() + TURN_MS + 3000 };
    players.forEach((p, i) => {
      g.order.push(p.id); g.colors[p.id] = set[i]; g.team[p.id] = mode === 'team' ? i % 2 : i;
      g.tokens[set[i]] = [-1, -1, -1, -1]; g.names[p.id] = p.name; g.skins[p.id] = p.skin || 'classic';
    });
    return g;
  }
  function nextTurn(g, extra) {
    g.phase = 'roll';
    g.turnEnds = now() + TURN_MS;
    const cur = g.order[g.turn];
    if (extra && !g.left[cur] && !allHome(g, cur)) return;
    g.sixes = 0;
    for (let k = 1; k <= g.order.length; k++) {
      const idx = (g.turn + k) % g.order.length; const u = g.order[idx];
      if (!g.left[u] && !allHome(g, u)) { g.turn = idx; return; }
    }
  }
  function checkOver(g) {
    const alive = g.order.filter(u => !g.left[u]);
    if (g.mode === 'team') {
      for (const tm of [0, 1]) {
        const mem = g.order.filter(u => g.team[u] === tm);
        if (mem.length && mem.some(u => allHome(g, u)) && mem.every(u => allHome(g, u) || g.left[u])) { g.over = true; g.winTeam = tm; return true; }
      }
      const teams = new Set(alive.map(u => g.team[u]));
      if (teams.size <= 1) { g.over = true; g.winTeam = alive.length ? g.team[alive[0]] : 0; return true; }
      return false;
    }
    if (g.winners.length >= 1) { g.over = true; return true; }
    if (alive.length <= 1) { if (alive[0]) g.winners.push(alive[0]); g.over = true; return true; }
    return false;
  }
  function doRoll(g, uid, d) {
    if (g.over || g.order[g.turn] !== uid || g.phase !== 'roll') return null;
    g.dice = d; g.seq++;
    g.sixes = d === 6 ? g.sixes + 1 : 0;
    const ev = { t: 'roll', p: uid, d, seq: g.seq };
    if (g.sixes >= 3) { g.sixes = 0; g.movable = []; ev.passed = true; ev.reason = 'three'; g.ev = ev; nextTurn(g, false); return ev; }
    g.movable = movablesOf(g, uid, d);
    if (!g.movable.length) { ev.passed = true; g.ev = ev; nextTurn(g, false); return ev; }
    g.phase = 'move'; g.turnEnds = now() + TURN_MS; g.ev = ev;
    return ev;
  }
  function doMove(g, uid, i) {
    if (g.over || g.order[g.turn] !== uid || g.phase !== 'move' || !g.movable.includes(i)) return null;
    const c = g.colors[uid], d = g.dice, from = g.tokens[c][i];
    const to = from === -1 ? 0 : from + d;
    const path = []; if (from === -1) path.push(0); else for (let s = from + 1; s <= to; s++) path.push(s);
    g.tokens[c][i] = to;
    const captured = [];
    if (to <= 50 && !SAFE.includes(absIdx(c, to))) {
      for (const o of g.order) {
        if (o === uid || g.left[o] || mates(g, o, uid)) continue;
        const oc = g.colors[o];
        g.tokens[oc].forEach((op, oi) => { if (op >= 0 && op <= 50 && absIdx(oc, op) === absIdx(c, to)) { g.tokens[oc][oi] = -1; captured.push({ color: oc, token: oi }); } });
      }
    }
    let extra = d === 6 || captured.length > 0 || to === 56;
    g.seq++;
    const ev = { t: 'move', p: uid, color: c, token: i, from, path, captured, home: to === 56, seq: g.seq };
    g.ev = ev; g.movable = [];
    if (allHome(g, uid) && !g.winners.includes(uid)) { g.winners.push(uid); extra = false; }
    if (checkOver(g)) { g.phase = 'over'; return ev; }
    nextTurn(g, extra);
    return ev;
  }
  function bestToken(g) {
    const uid = g.order[g.turn], c = g.colors[uid], d = g.dice;
    let best = g.movable[0], bs = -1;
    for (const i of g.movable) {
      const from = g.tokens[c][i], to = from === -1 ? 0 : from + d;
      let sc = to + (to === 56 ? 200 : 0) + (from === -1 ? 80 : 0);
      if (to <= 50) {
        const a = absIdx(c, to);
        if (SAFE.includes(a)) sc += 20;
        else for (const o of g.order) { if (o === uid || g.left[o] || mates(g, o, uid)) continue; if (g.tokens[g.colors[o]].some(op => op >= 0 && op <= 50 && absIdx(g.colors[o], op) === a)) sc += 300; }
      }
      if (sc > bs) { bs = sc; best = i; }
    }
    return best;
  }
  function doKick(g, uid) {
    if (g.left[uid] || g.over) return;
    g.left[uid] = true;
    const c = g.colors[uid];
    g.tokens[c] = g.tokens[c].map(x => (x === 56 ? 56 : -1));
    g.seq++; g.ev = { t: 'kick', p: uid, seq: g.seq };
    if (checkOver(g)) { g.phase = 'over'; return; }
    if (g.order[g.turn] === uid) { g.movable = []; nextTurn(g, false); }
  }
  function doTimeout(g) {
    const uid = g.order[g.turn];
    g.miss[uid] = (g.miss[uid] || 0) + 1;
    if (g.miss[uid] >= AFK_LIMIT) { doKick(g, uid); g.ev.afk = true; return; }
    let r = null, m = null;
    if (g.phase === 'roll') r = doRoll(g, uid, 1 + Math.floor(Math.random() * 6));
    if (g.phase === 'move' && !g.over) m = doMove(g, uid, bestToken(g));
    g.seq++;
    g.ev = { t: 'auto', p: uid, misses: g.miss[uid], roll: r ? { d: r.d, passed: !!r.passed } : null, move: m, seq: g.seq };
  }
  function ranking(g) {
    const ids = g.order;
    if (g.mode === 'team') return ids.map(id => ({ id, name: g.names[id], win: g.team[id] === g.winTeam && !g.left[id], left: !!g.left[id], place: g.team[id] === g.winTeam ? 1 : 2 })).map(r => ({ ...r, delta: r.win ? 25 : -25 }));
    const prog = id => tokOf(g, id).reduce((s, x) => s + (x === -1 ? 0 : x + 1), 0);
    const sorted = [...ids].sort((a, b) => {
      if (!!g.left[a] !== !!g.left[b]) return g.left[a] ? 1 : -1;
      const ai = g.winners.indexOf(a), bi = g.winners.indexOf(b);
      if (ai !== -1 || bi !== -1) return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
      return prog(b) - prog(a);
    });
    const D = sorted.length === 2 ? [25, -25] : sorted.length === 3 ? [25, -5, -20] : [30, 5, -10, -20];
    return sorted.map((id, i) => ({ id, name: g.names[id], place: i + 1, win: i === 0, left: !!g.left[id], delta: D[i] }));
  }

  // =====================================================================
  //  BÓLMELER (Firebase)
  // =====================================================================
  const roomRef = code => db.ref('rooms/' + code);
  function genCode() { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return Array.from({ length: 5 }, () => A[Math.floor(Math.random() * A.length)]).join(''); }
  const arrOf = v => (Array.isArray(v) ? v : v && typeof v === 'object' ? Object.keys(v).sort((a, b) => a - b).map(k => v[k]) : []);
  const playersArr = r => Object.entries((r && r.players) || {}).map(([id, p]) => ({ id, ...p })).sort((a, b) => a.seat - b.seat);
  const banned = () => S.me && S.me.banUntil && S.me.banUntil > now();
  const meAsPlayer = seat => ({ name: MY_NAME, photo: MY_PHOTO, seat, skin: (S.me && S.me.skin) || 'classic', online: true, voice: false });

  function startInTxn(r) {
    const ps = playersArr(r);
    r.status = 'playing'; r.started = now(); r.autoStart = null;
    r.game = newGame(ps, r.mode === 'team' ? 'team' : r.mode);
  }
  function recordStart(r) {
    const d = today();
    for (const id of Object.keys(r.players || {})) db.ref(`daily/${d}/${id}`).set(true);
    db.ref(`dailyGames/${d}`).transaction(x => (x || 0) + 1);
  }

  async function createRoom(mode, size) {
    if (banned()) return toast(t('banned'), 'err');
    let code = genCode();
    for (let i = 0; i < 5; i++) { if (!(await roomRef(code).once('value')).exists()) break; code = genCode(); }
    await roomRef(code).set({ code, mode, size: mode === 'team' ? 4 : size, host: UID, status: 'waiting', created: firebase.database.ServerValue.TIMESTAMP, players: { [UID]: meAsPlayer(0) } });
    enterRoom(code);
  }
  async function joinRoom(code, silent) {
    code = String(code || '').toUpperCase().trim();
    if (banned()) return toast(t('banned'), 'err');
    let err = null, started = false;
    const res = await roomRef(code).transaction(r => {
      if (r === null) return null;
      err = null; started = false;
      r.players = r.players || {};
      if (r.players[UID]) return r;
      if (r.status !== 'waiting') { err = 'room_started'; return; }
      if (r.allowed && !r.allowed[UID]) { err = 'not_in_tournament'; return; }
      const n = Object.keys(r.players).length;
      if (n >= r.size) { err = 'room_full'; return; }
      const used = Object.values(r.players).map(p => p.seat);
      let seat = 0; while (used.includes(seat)) seat++;
      r.players[UID] = meAsPlayer(seat);
      if (!r.host) r.host = UID;
      if (r.mode === 'random' && n + 1 >= 2 && !r.autoStart) r.autoStart = now() + RANDOM_WAIT;
      if (n + 1 >= r.size && (r.mode === 'random' || r.tid)) { startInTxn(r); started = true; }
      return r;
    });
    if (!res.snapshot.exists()) { if (!silent) toast(t('room_not_found'), 'err'); return false; }
    if (err) { if (!silent) toast(t(err), 'err'); return false; }
    if (res.committed && started) recordStart(res.snapshot.val());
    enterRoom(code);
    return true;
  }
  async function quickMatch() {
    if (banned()) return toast(t('banned'), 'err');
    const snap = await db.ref('rooms').orderByChild('mode').equalTo('random').limitToLast(30).once('value');
    const list = [];
    snap.forEach(c => { const r = c.val(); if (r.status === 'waiting' && Object.keys(r.players || {}).length < r.size && now() - (r.created || 0) < 15 * 60000) list.push(r.code); });
    for (const code of list) if (await joinRoom(code, true)) return;
    createRoom('random', 4);
  }
  async function hostStart() {
    let started = false;
    const res = await roomRef(S.code).transaction(r => {
      if (r === null) return null;
      started = false;
      const n = Object.keys(r.players || {}).length;
      if (r.status !== 'waiting' || n < 2 || (r.mode === 'team' && n < 4)) return;
      if (r.host !== UID && !(r.autoStart && now() >= r.autoStart)) return;
      startInTxn(r); started = true;
      return r;
    });
    if (res.committed && started) recordStart(res.snapshot.val());
  }
  async function leaveRoom() {
    const code = S.code; if (!code) return goTabs();
    const r = S.room;
    if (r && r.status === 'waiting') {
      await roomRef(code).transaction(x => {
        if (x === null) return null;
        if (!x.players || !x.players[UID]) return;
        delete x.players[UID];
        const rest = playersArr(x);
        if (!rest.length && !x.tid && !x.chatId) return null;
        if (x.host === UID) x.host = rest[0] ? rest[0].id : x.host;
        if (rest.length < 2) x.autoStart = null;
        return x;
      });
    } else if (r && r.status === 'playing') {
      await gameTxn(g => { doKick(g, UID); return true; });
    }
    goTabs();
  }
  function goTabs() {
    unwatch();
    db.ref('users/' + UID + '/room').remove();
    S.room = null; S.code = null; S.prevKey = ''; S.lastSeq = -1;
    Voice.reset(); document.body.classList.remove('in-game'); render();
  }

  // Oyın transaction
  function gameTxn(fn) {
    let ok = false;
    return roomRef(S.code).child('game').transaction(g => {
      if (g === null) return null;
      ok = false; norm(g);
      if (!fn(g)) return;
      ok = true; return g;
    }).then(res => ({ ...res, ok }));
  }
  async function tryRoll() {
    const g = S.room && S.room.game && norm(S.room.game);
    if (!g || g.over || g.order[g.turn] !== UID || g.phase !== 'roll' || S.rolling) return;
    S.rolling = true; setTimeout(() => { S.rolling = false; }, 1000);
    haptic('heavy');
    await gameTxn(x => { if (x.miss) x.miss[UID] = 0; return !!doRoll(x, UID, 1 + Math.floor(Math.random() * 6)); });
  }
  async function tryMove(i) {
    haptic('medium');
    $$('.tok.can').forEach(x => x.classList.remove('can'));
    await gameTxn(x => !!doMove(x, UID, i));
  }
  // Waqıt tawsılǵanda (bólmedegi qálegen oyınshı orınlaydı)
  let toBusy = false;
  async function checkTimeout() {
    const r = S.room, g = r && r.game;
    if (!g || g.over || r.status !== 'playing' || toBusy) return;
    if (now() < g.turnEnds + 1200 + (g.order[g.turn] === UID ? 0 : 800)) return;
    toBusy = true;
    const seq = g.seq;
    let kicked = null;
    const res = await gameTxn(x => {
      kicked = null;
      if (x.over || x.seq !== seq || now() < x.turnEnds + 1000) return false;
      doTimeout(x);
      if (x.ev && x.ev.t === 'kick') kicked = x.ev.p;
      return true;
    }).catch(() => ({}));
    if (res.committed && res.ok && kicked) db.ref(`users/${kicked}/banUntil`).set(now() + AFK_BAN);
    toBusy = false;
  }
  // Oyın tamamlanǵanda — nátiyje bir ret jazıladı
  let finBusy = false;
  async function finalize() {
    if (finBusy) return; finBusy = true;
    let result = null;
    const res = await roomRef(S.code).transaction(r => {
      if (r === null) return null;
      if (r.status !== 'playing' || !r.game || !r.game.over) return;
      norm(r.game);
      result = ranking(r.game);
      r.status = 'over'; r.result = result; r.ended = now();
      return r;
    });
    if (res.committed && result) {
      const room = res.snapshot.val();
      for (const x of result) {
        db.ref('users/' + x.id).transaction(u => {
          u = u || { name: x.name, rating: 500, games: 0, wins: 0, streak: 0, best: 0 };
          u.games = (u.games || 0) + 1;
          if (x.win) { u.wins = (u.wins || 0) + 1; u.streak = (u.streak || 0) + 1; u.best = Math.max(u.best || 0, u.streak); } else u.streak = 0;
          u.rating = Math.max(0, (u.rating == null ? 500 : u.rating) + x.delta);
          return u;
        });
      }
      db.ref('stats/games').transaction(x => (x || 0) + 1);
      if (room.tid) { const w = result.find(x => x.win); db.ref(`tournaments/${room.tid}/rounds/${room.ri}/${room.mi}/winner`).set(w ? w.id : result[0].id); }
    }
    finBusy = false;
  }

  // ---------------- Bólmeni tıńlaw ----------------
  let unsubs = [];
  function unwatch() { unsubs.forEach(f => f()); unsubs = []; }
  function enterRoom(code) {
    if (S.code === code) return;
    unwatch();
    S.code = code; S.lastSeq = -1; S.prevKey = '';
    db.ref('users/' + UID + '/room').set(code);
    const ref = roomRef(code);
    const pRef = ref.child('players/' + UID);
    pRef.child('online').set(true).catch(() => {});
    pRef.child('online').onDisconnect().set(false);
    const onVal = ref.on('value', s => setRoom(s.val()));
    unsubs.push(() => { ref.off('value', onVal); pRef.child('online').onDisconnect().cancel(); });
    const since = now();
    const cRef = db.ref('chat/' + code).orderByChild('at').startAt(since);
    const onChat = cRef.on('child_added', s => { const m = s.val(); showBubble(m.from, m.text); });
    unsubs.push(() => cRef.off('child_added', onChat));
    const rRef = db.ref(`rtc/${code}/${UID}`);
    const onRtc = rRef.on('child_added', s => { const m = s.val(); s.ref.remove(); if (m && m.at > since - 5000) Voice.onSignal(m.from, m.data); });
    unsubs.push(() => rRef.off('child_added', onRtc));
  }
  function setRoom(r) { S.queue = S.queue.then(() => applyRoom(r)).catch(e => console.error(e)); }
  async function applyRoom(r) {
    if (!S.code) return;
    if (!r || (r.status === 'waiting' && (!r.players || !r.players[UID]))) { if (S.room) toast(t('room_not_found')); return goTabs(); }
    if (r.game) norm(r.game);
    const prev = S.room;
    const key = r.code + ':' + r.status + ':' + playersArr(r).map(p => p.id).join(',');
    const structural = key !== S.prevKey;
    const g = r.game;
    if (g && g.ev && prev && prev.game && $('.game') && g.ev.seq > S.lastSeq && S.lastSeq >= 0) {
      const ev = g.ev;
      const rollEv = ev.t === 'roll' ? ev : (ev.t === 'auto' && ev.roll ? { p: ev.p, d: ev.roll.d, passed: ev.roll.passed } : null);
      if (rollEv) await animateRoll(rollEv, prev.game);
      if (ev.t === 'auto' && ev.p === UID) toast(t('afk_warn') + ` (${ev.misses}/3)`, 'err');
      const mv = ev.t === 'move' ? ev : (ev.t === 'auto' && ev.move ? ev.move : null);
      if (mv) await animateMove(prev.game, mv);
      if (ev.t === 'kick') {
        if (ev.p === UID) { toast(ev.afk ? t('kicked_afk') : t('left_game'), 'err'); S.room = r; return goTabs(); }
        toast(`${g.names[ev.p] || ''} ${t('left_game')}`);
      }
    }
    if (g) S.lastSeq = g.ev ? g.ev.seq : 0;
    S.room = r; S.prevKey = key;
    for (const id of [...Voice.pcs.keys()]) if (!r.players || !r.players[id]) Voice.drop(id);
    if (structural || !$('.game') || r.status !== 'playing') render(); else updateGame();
    if (r.status === 'playing' && g && g.over) finalize();
    if (r.status === 'over' && r.result && !S.shownResult) { S.shownResult = r.code + r.ended; showResult(r.result); }
  }
  setInterval(() => {
    const r = S.room; if (!r) return;
    if (r.status === 'playing') checkTimeout();
    if (r.status === 'waiting' && r.autoStart && now() >= r.autoStart) hostStart();
  }, 1000);

  // =====================================================================
  //  TAXTA — bir úlken qutı, sızıqlar menen bólingen
  // =====================================================================
  const TRACK = [];
  const seg = (r, c, dr, dc, n) => { for (let i = 0; i < n; i++) TRACK.push([r + dr * i, c + dc * i]); };
  seg(6, 1, 0, 1, 5); seg(5, 6, -1, 0, 6); TRACK.push([0, 7]); seg(0, 8, 1, 0, 6); seg(6, 9, 0, 1, 6); TRACK.push([7, 14]);
  seg(8, 14, 0, -1, 6); seg(9, 8, 1, 0, 6); TRACK.push([14, 7]); seg(14, 6, -1, 0, 6); seg(8, 5, 0, -1, 6); TRACK.push([7, 0]); TRACK.push([6, 0]);
  const HOME = { red: [1, 2, 3, 4, 5].map(c => [7, c]), green: [1, 2, 3, 4, 5].map(r => [r, 7]), yellow: [13, 12, 11, 10, 9].map(c => [7, c]), blue: [13, 12, 11, 10, 9].map(r => [r, 7]) };
  const BASE = { red: [0, 0], green: [0, 9], yellow: [9, 9], blue: [9, 0] };
  const SLOTS = [[1.95, 1.95], [4.05, 1.95], [1.95, 4.05], [4.05, 4.05]];
  const CENTER = { red: [6.6, 7.5], green: [7.5, 6.6], yellow: [8.4, 7.5], blue: [7.5, 8.4] };
  const STARS = [8, 21, 34, 47];
  const PAL = {
    classic: { red: '#F4362C', red2: '#FF7A70', green: '#1DB954', green2: '#6EE79A', yellow: '#FFB300', yellow2: '#FFD966', blue: '#1479FF', blue2: '#6CB6FF', bg: '#FFFFFF', cell: '#FFFFFF', line: '#1E2235', inner: '#FFFFFF', star: '#9AA1B5' },
    dark: { red: '#FF375F', red2: '#FF7C95', green: '#20D98A', green2: '#7CF2BE', yellow: '#FFC53D', yellow2: '#FFE08A', blue: '#3B82FF', blue2: '#8DB6FF', bg: '#171925', cell: '#1C1E2C', line: '#4A5070', inner: '#11121A', star: '#5A6080' },
  };
  const colorHex = c => (PAL[S.me && S.me.theme === 'dark' ? 'dark' : 'classic'])[c];
  function posXY(color, pos, i) {
    if (pos === -1) { const [r0, c0] = BASE[color]; const s = SLOTS[i]; return [c0 + s[0], r0 + s[1]]; }
    if (pos >= 56) { const c = CENTER[color]; const o = [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]][i]; return [c[0] + o[0] * 0.8, c[1] + o[1] * 0.8]; }
    if (pos >= 51) { const [r, c] = HOME[color][pos - 51]; return [c + 0.5, r + 0.5]; }
    const [r, c] = TRACK[(START[color] + pos) % 52];
    return [c + 0.5, r + 0.5];
  }
  function starPts(cx, cy, R) {
    const p = [];
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; const r = i % 2 ? R * 0.46 : R; p.push((cx + r * Math.cos(a)).toFixed(2) + ',' + (cy + r * Math.sin(a)).toFixed(2)); }
    return p.join(' ');
  }
  function boardSVG(theme, noCrown) {
    const P = PAL[theme] || PAL.classic, dark = theme === 'dark', id = theme;
    const lw = dark ? 0.45 : 0.42, lo = dark ? 0.9 : 0.55;
    let s = `<svg class="bsvg" viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg"><defs>
      <linearGradient id="${id}-gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${dark ? .16 : .35}"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <filter id="${id}-sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy=".6" stdDeviation=".8" flood-color="#000" flood-opacity="${dark ? .55 : .2}"/></filter>`;
    for (const c of COLORS) s += `<linearGradient id="${id}-g-${c}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P[c + '2']}"/><stop offset="1" stop-color="${P[c]}"/></linearGradient>
      <radialGradient id="${id}-w-${c}" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="${P[c]}" stop-opacity="${dark ? .1 : .06}"/><stop offset="1" stop-color="${P[c]}" stop-opacity="${dark ? .38 : .26}"/></radialGradient>`;
    s += `</defs><rect width="150" height="150" fill="${P.bg}"/>`;
    // Bazalar (tórt reńli kvadrat)
    for (const col of COLORS) {
      const [r0, c0] = BASE[col]; const x = c0 * 10, y = r0 * 10;
      s += `<rect x="${x}" y="${y}" width="60" height="60" fill="url(#${id}-g-${col})"/><rect x="${x}" y="${y}" width="60" height="60" fill="url(#${id}-gl)"/>
        <rect x="${x + 8}" y="${y + 8}" width="44" height="44" rx="7" fill="${P.inner}" filter="url(#${id}-sh)"/>`;
      for (const [sx, sy] of SLOTS) s += `<circle cx="${x + sx * 10}" cy="${y + sy * 10}" r="7.2" fill="url(#${id}-w-${col})" stroke="${P[col]}" stroke-width="1.1"/>`;
    }
    // Jol — bir úlken aq maydan
    s += `<rect x="60" y="0" width="30" height="60" fill="${P.cell}"/><rect x="60" y="90" width="30" height="60" fill="${P.cell}"/><rect x="0" y="60" width="60" height="30" fill="${P.cell}"/><rect x="90" y="60" width="60" height="30" fill="${P.cell}"/>`;
    // Reńli kletkalar (úy jolı + start)
    const fill = (r, c, f) => `<rect x="${c * 10}" y="${r * 10}" width="10" height="10" fill="${f}"/>`;
    for (const col of COLORS) { for (const [r, c] of HOME[col]) s += fill(r, c, P[col]); const [sr, sc] = TRACK[START[col]]; s += fill(sr, sc, P[col]); }
    // Sızıqlar
    let L = '';
    const ln = (x1, y1, x2, y2) => { L += `M${x1} ${y1}H${x2}V${y2}`; };
    let d = '';
    for (let k = 0; k <= 6; k++) { d += `M60 ${k * 10}H90M60 ${90 + k * 10}H90M${k * 10} 60V90M${90 + k * 10} 60V90`; }
    for (let k = 0; k <= 3; k++) { d += `M${60 + k * 10} 0V60M${60 + k * 10} 90V150M0 ${60 + k * 10}H60M90 ${60 + k * 10}H150`; }
    s += `<path d="${d}" stroke="${P.line}" stroke-opacity="${lo}" stroke-width="${lw}" fill="none"/>`;
    void ln; void L;
    // Juldızlar hám strelkalar
    for (const idx of STARS) { const [r, c] = TRACK[idx]; s += `<polygon points="${starPts(c * 10 + 5, r * 10 + 5, 3.6)}" fill="none" stroke="${P.star}" stroke-width=".9" stroke-linejoin="round"/>`; }
    for (const col of COLORS) { const [r, c] = TRACK[START[col]]; s += `<polygon points="${starPts(c * 10 + 5, r * 10 + 5, 3.4)}" fill="#fff" fill-opacity=".95" stroke="#fff" stroke-width=".4" stroke-linejoin="round"/>`; }
    const arrows = { red: [7, 0, 0], green: [0, 7, 90], yellow: [7, 14, 180], blue: [14, 7, 270] };
    for (const col of COLORS) { const [r, c, rot] = arrows[col]; s += `<g transform="translate(${c * 10 + 5} ${r * 10 + 5}) rotate(${rot})"><path d="M-3 0 H2.4 M0 -2.5 L2.8 0 L0 2.5" stroke="${P[col]}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
    // Orta úy
    s += `<polygon points="60,60 60,90 75,75" fill="url(#${id}-g-red)"/><polygon points="60,60 90,60 75,75" fill="url(#${id}-g-green)"/>
      <polygon points="90,60 90,90 75,75" fill="url(#${id}-g-yellow)"/><polygon points="60,90 90,90 75,75" fill="url(#${id}-g-blue)"/>
      <path d="M60 60L90 90M90 60L60 90" stroke="#fff" stroke-opacity=".5" stroke-width=".5"/><rect x="60" y="60" width="30" height="30" fill="url(#${id}-gl)"/>
      <circle cx="75" cy="75" r="6" fill="${dark ? '#1b1c28' : '#fff'}" filter="url(#${id}-sh)"/>
      ${noCrown ? '' : '<path d="M71.3 77 L71.3 72.6 L73.3 74.6 L75 71.6 L76.7 74.6 L78.7 72.6 L78.7 77 Z" fill="#FFC400" stroke="#E09B00" stroke-width=".4" stroke-linejoin="round"/>'}
      <rect x="0" y="0" width="150" height="150" fill="none" stroke="${P.line}" stroke-opacity="${lo}" stroke-width="1"/>`;
    return s + '</svg>';
  }

  // ---------------- TASLAR — 3D, úlken ----------------
  const PIN_C = { red: ['#ffb3ad', '#ff3b30', '#a3120b'], green: ['#a6f7c2', '#22c55e', '#0d6e31'], yellow: ['#fff0a8', '#ffbf00', '#a86f00'], blue: ['#b4dbff', '#1a84ff', '#0a49a8'] };
  function pinDefs() {
    let d = '<svg width="0" height="0" style="position:absolute"><defs>';
    for (const c of COLORS) {
      const [l, m, k] = PIN_C[c];
      d += `<radialGradient id="pb-${c}" cx=".34" cy=".26" r=".95"><stop offset="0" stop-color="${l}"/><stop offset=".42" stop-color="${m}"/><stop offset="1" stop-color="${k}"/></radialGradient>
        <radialGradient id="pd-${c}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${l}"/><stop offset=".55" stop-color="${m}"/><stop offset="1" stop-color="${k}"/></radialGradient>
        <linearGradient id="pf-${c}" x1="0" y1="1" x2=".2" y2="0"><stop offset="0" stop-color="#ff2a00"/><stop offset=".45" stop-color="#ff9d00"/><stop offset=".8" stop-color="#ffd24a"/><stop offset="1" stop-color="${m}"/></linearGradient>`;
    }
    d += `<linearGradient id="pring" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9dce6"/></linearGradient>
      <filter id="pblur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter></defs></svg>`;
    document.body.insertAdjacentHTML('afterbegin', d);
  }
  function pinHTML(color, skin) {
    const ph = skin === 'phoenix';
    const dark = PIN_C[color][2];
    const body = ph ? `url(#pf-${color})` : `url(#pb-${color})`;
    const flame = ph ? `<g class="flm"><path d="M20 -7 C15 -1 17 2 18 3.6 C15.6 3 14.2 .8 14.4 -1.2 C11.6 2.6 13 7.4 16.4 8.6 L23.6 8.6 C27.2 7.2 28.4 2.6 25.4 -1.4 C25.4 1 24.4 3 22.2 3.6 C23.4 1 22.8 -3.2 20 -7Z" fill="#ffb300"/><path d="M20 -2 C18 1.5 18.6 3.6 20 5 C21.4 3.6 22 1.5 20 -2Z" fill="#fff3b0"/></g>` : '';
    return `<div class="pin ${ph ? 'phoenix' : ''}"><svg viewBox="0 -9 40 61">
      <ellipse cx="20" cy="49" rx="9.5" ry="3" fill="#000" opacity=".38" filter="url(#pblur)"/>${flame}
      <path d="M20 47.5 C20 47.5 5.5 31 5.5 18.5 A14.5 14.5 0 1 1 34.5 18.5 C34.5 31 20 47.5 20 47.5Z" fill="${body}" stroke="${ph ? '#a83a00' : dark}" stroke-width="1.3"/>
      <path d="M9 13 A12 12 0 0 1 20 5.4" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <circle cx="20" cy="18.5" r="9.6" fill="url(#pring)" stroke="${dark}" stroke-opacity=".35" stroke-width=".8"/>
      <circle cx="20" cy="18.5" r="6.4" fill="url(#pd-${color})"/>
      <ellipse cx="17.6" cy="15.9" rx="2.6" ry="1.6" fill="#fff" opacity=".75" transform="rotate(-30 17.6 15.9)"/>
      <path d="M14 36 Q20 41 26 36" stroke="#000" stroke-opacity=".18" stroke-width="1.2" fill="none"/></svg></div>`;
  }

  // ---------------- 3D kubik ----------------
  const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  const face = n => `<div class="face f${n}">${Array.from({ length: 9 }, (_, i) => `<i class="${PIPS[n].includes(i) ? 'on' : ''}"></i>`).join('')}</div>`;
  const cubeHTML = () => `<div class="dice3d" id="dice"><div class="cube" id="cube">${[1, 2, 3, 4, 5, 6].map(face).join('')}</div><div class="dice-shadow"></div></div>`;
  const FACE_ROT = { 1: [0, 0], 6: [0, 180], 3: [0, -90], 4: [0, 90], 2: [-90, 0], 5: [90, 0] };
  function cubeTo(n, spin) {
    const cube = $('#cube'); if (!cube) return;
    const [tx, ty] = FACE_ROT[n] || [0, 0];
    if (spin) { S.rx = Math.ceil(S.rx / 360) * 360 + 720 + tx; S.ry = Math.ceil(S.ry / 360) * 360 + 360 + ty; }
    else { S.rx = Math.round(S.rx / 360) * 360 + tx; S.ry = Math.round(S.ry / 360) * 360 + ty; }
    cube.style.transition = spin ? 'transform .85s cubic-bezier(.2,.85,.25,1.08)' : 'none';
    cube.style.transform = `rotateX(${S.rx}deg) rotateY(${S.ry}deg)`;
  }

  const ICONS = {
    profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    tour: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 21h8M9 18h6"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/></svg>',
    micoff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 9.3V5a3 3 0 0 0-5.7-1.3M9 9v2a3 3 0 0 0 5.1 2.1M19 10a7 7 0 0 1-1.1 3.8M5 10a7 7 0 0 0 11.2 5.6M12 17v4M3 3l18 18"/></svg>',
    spk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    spkoff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v14"/></svg>',
  };

  // =====================================================================
  //  RENDER
  // =====================================================================
  function render() {
    const app = $('#app'), tabbar = $('#tabbar');
    const r = S.room;
    if (r && r.status === 'waiting') {
      app.className = 'no-tabs'; tabbar.classList.add('hidden'); document.body.classList.remove('in-game');
      app.innerHTML = lobbyHTML(); bindLobby(); return;
    }
    if (r && (r.status === 'playing' || r.status === 'over') && r.game) {
      app.className = 'no-pad'; tabbar.classList.add('hidden'); document.body.classList.add('in-game');
      app.innerHTML = gameHTML(); bindGame(); syncTokens(); updateGame(); return;
    }
    app.className = ''; document.body.classList.remove('in-game');
    if (!S.me) return;
    tabbar.classList.remove('hidden'); renderTabbar();
    const fn = { profile: profileHTML, tour: tourHTML, settings: settingsHTML }[S.tab] || profileHTML;
    app.innerHTML = `<div class="fade-in">${fn()}</div>`;
    app.scrollTop = 0;
    ({ profile: bindProfile, tour: bindTour, settings: bindSettings }[S.tab] || (() => {}))();
  }
  function renderTabbar() {
    const tabs = [['profile', 'tab_profile', ICONS.profile, 'c-pro'], ['tour', 'tab_tour', ICONS.tour, 'c-tour'], ['settings', 'tab_settings', ICONS.settings, 'c-set']];
    $('#tabbar').innerHTML = tabs.map(([k, l, ic, c]) => `<button data-tab="${k}" class="${c} ${S.tab === k ? 'on' : ''}">${ic}<span>${t(l)}</span></button>`).join('');
    $$('#tabbar button').forEach(b => b.onclick = () => { if (S.tab === b.dataset.tab) return; S.tab = b.dataset.tab; haptic('select'); render(); });
  }

  // ---------------- Kútiw jeri ----------------
  const SEAT_COLORS = n => (n === 2 ? ['red', 'yellow'] : COLORS.slice(0, n));
  function lobbyHTML() {
    const r = S.room, ps = playersArr(r);
    const colors = SEAT_COLORS(r.size);
    const isHost = r.host === UID;
    const seats = [];
    for (let i = 0; i < r.size; i++) {
      const p = ps.find(x => x.seat === i);
      const c = PAL.classic[colors[i]];
      if (p) seats.push(`<div class="seat glass filled" style="--c:${c}"><div class="seat-glow"></div>${p.id === r.host ? `<span class="tag">${t('host')}</span>` : ''}
        ${avatar({ ...p, id: p.id })}<div class="sn">${esc(p.name)}</div><div class="ss">${p.id === UID ? t('you') : (r.mode === 'team' ? (i % 2 ? t('team_b') : t('team_a')) : '&nbsp;')}</div></div>`);
      else seats.push(`<div class="seat glass empty"><div class="dots3"><i></i><i></i><i></i></div></div>`);
    }
    const modeName = r.tid ? `🏆 ${esc(r.tname || '')}` : t('modes.' + r.mode);
    const canStart = isHost && ps.length >= 2 && !(r.mode === 'team' && ps.length < 4);
    const showStart = isHost && !r.tid && r.mode !== 'random';
    return `<div class="lobby fade-in">
      <div class="lobby-top"><button class="icon-btn" id="lv">${ICONS.close}</button><span class="chip">${modeName}</span><div style="width:46px"></div></div>
      <div class="lobby-head"><h2>${t('waiting_players')}</h2><div class="cnt">${ps.length}/${r.size}</div></div>
      <div class="seats">${seats.join('')}</div>
      <div class="lobby-actions"><div class="row">
        ${!r.tid ? `<button class="btn glassb grow" id="inv">${ICONS.share} ${t('invite')}</button>` : ''}
        ${showStart ? `<button class="btn white grow" id="st" ${canStart ? '' : 'disabled'}>${t('start')}</button>` : ''}
      </div><div class="hint">${lobbyHint()}</div></div></div>`;
  }
  function lobbyHint() {
    const r = S.room, n = Object.keys(r.players || {}).length;
    if (r.mode === 'random' && r.autoStart) return `${t('auto_start')} <b id="as">${Math.max(0, Math.ceil((r.autoStart - now()) / 1000))}</b>${t('time_left')}`;
    if (r.mode === 'team' && n < 4) return t('team_need4');
    if (r.tid) return t('opponent') + '…';
    if (r.host !== UID) return t('waiting_host');
    return t('host_starts');
  }
  let lobbyTimer = null;
  function bindLobby() {
    $('#lv').onclick = () => { haptic('light'); leaveRoom(); };
    const inv = $('#inv'); if (inv) inv.onclick = shareRoom;
    const st = $('#st'); if (st) st.onclick = () => { haptic('heavy'); hostStart(); };
    clearInterval(lobbyTimer);
    lobbyTimer = setInterval(() => { const as = $('#as'); if (!S.room || S.room.status !== 'waiting') return clearInterval(lobbyTimer); if (as) as.textContent = Math.max(0, Math.ceil((S.room.autoStart - now()) / 1000)); }, 500);
  }
  function roomLink(code) {
    if (!BOT_USERNAME) return location.origin + location.pathname + '?room=' + code;
    return APP_SHORT_NAME ? `https://t.me/${BOT_USERNAME}/${APP_SHORT_NAME}?startapp=r_${code}` : `https://t.me/${BOT_USERNAME}?start=r_${code}`;
  }
  function shareRoom() {
    const link = roomLink(S.code);
    const url = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(t('invite_text'))}`;
    if (tg) tg.openTelegramLink(url); else { navigator.clipboard && navigator.clipboard.writeText(link); toast(t('copied')); }
  }

  // ---------------- Oyın ekranı ----------------
  function myColor() { const g = S.room.game; return (g && g.colors[UID]) || 'blue'; }
  function rotK() { return (3 - COLORS.indexOf(myColor()) + 4) % 4; }
  function colorAtScreen(s) { return COLORS[(s - rotK() + 4) % 4]; }
  function uidOfColor(g, c) { return g.order.find(u => g.colors[u] === c); }
  function pcardHTML(s) {
    const g = S.room.game, color = colorAtScreen(s), uid = uidOfColor(g, color), right = s === 1 || s === 2;
    if (!uid) return `<div class="pcard ghost ${right ? 'right' : ''}"></div>`;
    const p = (S.room.players || {})[uid] || {};
    return `<div class="pcard ${right ? 'right' : ''} ${s < 2 ? 'top' : 'bottom'}" id="pc-${color}" style="--c:${colorHex(color)}">
      <div class="pav"><svg class="ring" viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" class="rbg"/><circle cx="30" cy="30" r="27" class="rfg"/></svg>${avatar({ id: uid, name: g.names[uid], photo: p.photo })}<div class="mic hidden">🎙</div></div>
      <div class="pinfo"><b>${esc(uid === UID ? t('you') : g.names[uid])}</b><div class="homes"><i></i><i></i><i></i><i></i></div></div>
      <div class="pturn">🎲</div></div>`;
  }
  function gameHTML() {
    const r = S.room, theme = S.me && S.me.theme === 'dark' ? 'dark' : 'classic';
    const modeName = r.tid ? '🏆 ' + esc(r.tname || '') : t('modes.' + r.mode);
    return `<div class="game">
      <div class="g-top"><button class="icon-btn sm" id="g-menu">${ICONS.close}</button><span class="chip">${modeName}</span><button class="icon-btn sm" id="g-spk">${Voice.speaker ? ICONS.spk : ICONS.spkoff}</button></div>
      <div class="p-row">${pcardHTML(0)}${pcardHTML(1)}</div>
      <div class="board-frame"><div class="board" style="transform:rotate(${rotK() * 90}deg)">${boardSVG(theme, true)}<div class="tokens" id="tokens"></div></div></div>
      <div class="p-row">${pcardHTML(3)}${pcardHTML(2)}</div>
      <div class="g-bottom">
        <button class="ctl" id="g-chat">${ICONS.chat}<span>${t('chat')}</span></button>
        <div class="dice-zone"><div class="turn-label" id="turn-label"></div>${cubeHTML()}</div>
        <button class="ctl" id="g-mic">${ICONS.micoff}<span>${t('mic')}</span><em>FREE</em></button>
      </div></div>`;
  }
  function bindGame() {
    $('#g-menu').onclick = () => {
      if (S.room.status === 'over') return goTabs();
      sheet(`<h3>${t('leave')}?</h3><p class="sub">${t('leave_confirm')}</p><div class="row mt"><button class="btn glassb grow" id="no">✕</button><button class="btn danger grow" id="yes">${t('leave')}</button></div>`, el => {
        $('#no', el).onclick = () => closeSheet();
        $('#yes', el).onclick = () => { closeSheet(); leaveRoom(); };
      });
    };
    $('#dice').onclick = tryRoll;
    $('#g-mic').onclick = () => Voice.toggle();
    $('#g-spk').onclick = () => { Voice.setSpeaker(!Voice.speaker); $('#g-spk').innerHTML = Voice.speaker ? ICONS.spk : ICONS.spkoff; toast(t(Voice.speaker ? 'speaker_on' : 'speaker_off')); };
    $('#g-chat').onclick = chatSheet;
    $('#tokens').onclick = e => { const tok = e.target.closest('.tok.can'); if (tok) tryMove(Number(tok.dataset.i)); };
    const g = S.room.game; cubeTo(g.dice || 6, false);
  }
  function syncTokens() {
    const g = S.room.game, box = $('#tokens'); if (!box) return;
    const ra = -rotK() * 90;
    box.innerHTML = g.order.map(u => { const c = g.colors[u]; return [0, 1, 2, 3].map(i => `<div class="tok" id="tok-${c}-${i}" data-i="${i}" style="--ra:${ra}deg"><div class="pinw">${pinHTML(c, g.skins[u])}</div></div>`).join(''); }).join('');
    S.disp = {}; g.order.forEach(u => { S.disp[g.colors[u]] = [...g.tokens[g.colors[u]]]; });
    placeAll();
  }
  function placeAll() {
    const groups = {};
    for (const color in S.disp) S.disp[color].forEach((pos, i) => {
      const [x, y] = posXY(color, pos, i);
      const key = pos === -1 || pos >= 56 ? `b${color}${i}` : `${x.toFixed(1)},${y.toFixed(1)}`;
      (groups[key] = groups[key] || []).push({ color, i, x, y });
    });
    for (const k in groups) groups[k].forEach((o, n, arr) => {
      const el = $(`#tok-${o.color}-${o.i}`); if (!el) return;
      let { x, y } = o;
      if (arr.length > 1) { const off = [[-0.22, -0.16], [0.22, -0.16], [-0.22, 0.2], [0.22, 0.2], [0, 0]][n % 5]; x += off[0]; y += off[1]; }
      el.classList.toggle('small', arr.length > 1);
      el.style.left = (x / 15 * 100) + '%'; el.style.top = (y / 15 * 100) + '%';
      if (!el.classList.contains('can') && !el.classList.contains('moving')) el.style.zIndex = 10 + Math.round(y * 10);
    });
  }
  async function animateMove(prevG, mv) {
    const c = mv.color || prevG.colors[mv.p];
    const el = $(`#tok-${c}-${mv.token}`);
    if (!el || !S.disp[c]) return;
    el.classList.add('moving'); el.style.zIndex = 400;
    for (const step of mv.path || []) {
      S.disp[c][mv.token] = step; placeAll(); beep('step'); haptic('light');
      await sleep(step === 0 && mv.from === -1 ? 260 : 165);
    }
    el.classList.remove('moving');
    const cap = mv.captured || [];
    if (cap.length) {
      beep('capture'); haptic('heavy');
      for (const x of cap) { const ce = $(`#tok-${x.color}-${x.token}`); if (ce) { ce.classList.add('hit'); setTimeout(() => ce.classList.remove('hit'), 500); } if (S.disp[x.color]) S.disp[x.color][x.token] = -1; }
      await sleep(140); placeAll();
      toast(`${mv.p === UID ? t('you') : (prevG.names[mv.p] || '')} ${t('captured')}`);
      await sleep(350);
    }
    if (mv.home) { beep('home'); haptic('success'); }
  }
  async function animateRoll(ev, prevG) {
    const c = prevG.colors[ev.p];
    const dz = $('.dice-zone'); if (dz && c) dz.style.setProperty('--c', colorHex(c));
    const dice = $('#dice'); if (dice) dice.classList.remove('mine');
    beep('dice'); cubeTo(ev.d, true);
    await sleep(900);
    if (ev.passed) {
      const lbl = $('#turn-label');
      if (lbl) lbl.innerHTML = `<span class="tl-pill warn">${ev.reason === 'three' ? t('three_sixes') : t('no_moves')}</span>`;
      await sleep(700);
    }
  }
  let rafId = null;
  function updateGame() {
    const r = S.room, g = r && r.game;
    if (!g || !$('.game')) return;
    g.order.forEach(u => { const c = g.colors[u]; if (S.disp[c]) S.disp[c] = [...g.tokens[c]]; });
    placeAll();
    const cur = g.order[g.turn], curC = g.colors[cur];
    const mine = cur === UID && !g.over;
    const cc = colorHex(curC);
    $('.game').style.setProperty('--turn', cc);
    for (const u of g.order) {
      const card = $(`#pc-${g.colors[u]}`); if (!card) continue;
      card.classList.toggle('active', u === cur && !g.over);
      card.classList.toggle('left-game', !!g.left[u]);
      const home = g.tokens[g.colors[u]].filter(x => x === 56).length;
      $$('.homes i', card).forEach((x, i) => x.classList.toggle('on', i < home));
      const p = (r.players || {})[u];
      const mic = $('.mic', card); if (mic) mic.classList.toggle('hidden', !(p && p.voice));
    }
    const dz = $('.dice-zone'); if (dz) dz.style.setProperty('--c', cc);
    const dice = $('#dice'); if (dice) { dice.classList.toggle('mine', mine && g.phase === 'roll'); dice.classList.toggle('wait', !mine); }
    $$('.tok').forEach(el => el.classList.remove('can'));
    if (mine && g.phase === 'move') for (const i of g.movable) { const el = $(`#tok-${curC}-${i}`); if (el) { el.classList.add('can'); el.style.zIndex = 300; } }
    const lbl = $('#turn-label');
    if (lbl && !g.over) lbl.innerHTML = mine ? `<span class="tl-pill me">${g.phase === 'roll' ? t('tap_dice') : t('choose_token')}</span>` : `<span class="tl-pill">${esc(g.names[cur])} · ${t('waiting_turn')}</span>`;
    if (mine && g.phase === 'roll' && S.lastBeep !== g.seq) { S.lastBeep = g.seq; beep('turn'); haptic('medium'); }
    const mb = $('#g-mic'); if (mb) { mb.classList.toggle('on', Voice.on); mb.innerHTML = (Voice.on ? ICONS.mic : ICONS.micoff) + `<span>${t('mic')}</span><em>FREE</em>`; }
    cancelAnimationFrame(rafId);
    const C = 2 * Math.PI * 27;
    const loop = () => {
      const gg = S.room && S.room.game; if (!gg || !$('.game')) return;
      const left = Math.max(0, gg.turnEnds - now());
      $$('.pcard .rfg').forEach(x => { x.style.strokeDasharray = C; x.style.strokeDashoffset = C; });
      const ring = $(`#pc-${gg.colors[gg.order[gg.turn]]} .rfg`);
      if (ring && !gg.over) { ring.style.strokeDashoffset = C * (1 - Math.min(1, left / TURN_MS)); ring.classList.toggle('low', left < 5000); }
      rafId = requestAnimationFrame(loop);
    };
    loop();
  }
  function showBubble(from, text) {
    const g = S.room && S.room.game; beep('pop');
    if (!g) { const p = S.room && S.room.players && S.room.players[from]; return toast(`${p ? p.name : ''}: ${text}`); }
    const card = $(`#pc-${g.colors[from]}`); if (!card) return;
    const old = $('.bubble', card); if (old) old.remove();
    const b = document.createElement('div'); b.className = 'bubble'; b.textContent = text; card.appendChild(b);
    setTimeout(() => b.remove(), 3200);
  }
  function sendChat(text) { db.ref('chat/' + S.code).push({ from: UID, text: String(text).slice(0, 60), at: firebase.database.ServerValue.TIMESTAMP }); }
  function chatSheet() {
    const q = t('quick');
    sheet(`<h3>💬 ${t('chat')}</h3><div class="quick mt">${q.map((x, i) => `<button data-i="${i}" class="${x.length > 3 ? 'txt' : ''}">${esc(x)}</button>`).join('')}</div>
      <div class="row mt"><input class="input grow" id="ct" maxlength="60" placeholder="…"><button class="btn primary" id="cs" style="height:50px">➤</button></div>`, el => {
      $$('.quick button', el).forEach(b => b.onclick = () => { sendChat(q[+b.dataset.i]); closeSheet(); });
      const go = () => { const v = $('#ct', el).value.trim(); if (v) { sendChat(v); closeSheet(); } };
      $('#cs', el).onclick = go; $('#ct', el).onkeydown = e => { if (e.key === 'Enter') go(); };
    });
  }
  function showResult(result) {
    const me = result.find(x => x.id === UID), won = me && me.win;
    beep(won ? 'win' : 'lose'); haptic(won ? 'success' : 'warning');
    if (won) confetti();
    const mode = S.room.mode, size = S.room.size, tourn = S.room.tid;
    setTimeout(() => {
      sheet(`<div class="result"><div class="trophy">${won ? '🏆' : '🎲'}</div><h3>${won ? t('win_title') : t('lose_title')}</h3>
        <div class="res-list">${result.map(x => `<div class="res-item ${x.id === UID ? 'me' : ''}"><div class="pl">${x.win ? '🥇' : x.place + '.'}</div><div class="nm">${esc(x.name)}${x.left ? ' 🚪' : ''}</div><div class="dl ${x.delta >= 0 ? 'up' : 'down'}">${x.delta > 0 ? '+' : ''}${x.delta}</div></div>`).join('')}</div>
        <div class="row">${tg ? `<button class="btn glassb grow" id="rc">${t('back_chat')}</button>` : ''}<button class="btn primary grow" id="ra">${tourn ? t('tab_tour') : t('play_again')}</button></div></div>`, el => {
        const rc = $('#rc', el); if (rc) rc.onclick = () => tg.close();
        $('#ra', el).onclick = () => { sheetClose = null; closeSheet(); goTabs(); if (tourn) { S.tab = 'tour'; render(); } else setTimeout(() => startMode(mode, size), 200); };
      }, () => { if (S.room && S.room.status === 'over') goTabs(); });
    }, 900);
  }
  function confetti() {
    const box = document.createElement('div'); box.className = 'confetti';
    const cols = ['#ff453a', '#30d158', '#ffd60a', '#0a84ff', '#bf5af2', '#fff'];
    for (let i = 0; i < 90; i++) { const c = document.createElement('i'); c.style.left = Math.random() * 100 + '%'; c.style.background = cols[i % cols.length]; c.style.animationDuration = (1.8 + Math.random() * 1.8) + 's'; c.style.animationDelay = Math.random() * 0.6 + 's'; box.appendChild(c); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 4500);
  }
  function startMode(mode) {
    if (mode === 'random') return quickMatch();
    if (mode === 'team') return createRoom('team', 4);
    return createRoom('standart', 4);
  }

  // ---------------- Profil ----------------
  const LEAGUES = [['bronze', 0, '🥉'], ['silver', 600, '🥈'], ['gold', 800, '🥇'], ['platinum', 1000, '💠'], ['diamond', 1200, '💎']];
  const BADGES = [['first_win', '🎉', u => u.wins >= 1], ['wins10', '🏅', u => u.wins >= 10], ['wins50', '🎖️', u => u.wins >= 50], ['streak3', '🔥', u => u.best >= 3], ['streak5', '⚡', u => u.best >= 5], ['games10', '🎮', u => u.games >= 10], ['games50', '🎲', u => u.games >= 50], ['games100', '🕹️', u => u.games >= 100], ['games500', '👑', u => u.games >= 500], ['gold', '🌟', u => u.rating >= 800], ['hunter', '🎯', u => u.games >= 25 && u.wins / u.games >= 0.5], ['tourn', '🏆', u => (u.tWon || 0) >= 1]];
  function profileHTML() {
    const u = { rating: 500, games: 0, wins: 0, best: 0, ...S.me };
    let lg = LEAGUES[0]; for (const l of LEAGUES) if (u.rating >= l[1]) lg = l;
    const badges = BADGES.map(([k, ic, f]) => ({ k, ic, got: !!f(u) }));
    const got = badges.filter(b => b.got).length;
    const list = S.allBadges ? badges : badges.slice(0, 8);
    const wr = u.games ? Math.round(u.wins / u.games * 100) : 0;
    const ban = u.banUntil && u.banUntil > now() ? `<div class="ban-box"><div style="font-size:28px">⛔</div><div><b>${t('banned')}</b><div class="muted" style="font-size:13px">${t('banned_until')}: ${fmtDate(u.banUntil)}</div></div></div>` : '';
    return `${ban}<div class="glass prof-head">${avatar({ id: UID, name: MY_NAME, photo: MY_PHOTO }, 'xl')}<h2>${esc(MY_NAME)}</h2><span class="chip">${lg[2]} ${t('leagues.' + lg[0])}</span></div>
      <div class="glass prof-stats mt"><div class="rating-big"><small>${t('rating')}</small><b>${u.rating}</b></div>
        <div class="stats"><div><b>${u.games}</b><span>${t('games')}</span></div><div><b>${u.wins}</b><span>${t('wins')}</span></div><div><b>${wr}%</b><span>${t('winrate')}</span></div><div><b>${u.best || 0}</b><span>${t('best_streak')}</span></div></div></div>
      <div class="sec-title">${t('badges')} <span class="link">${got} / ${badges.length}</span></div>
      <div class="badges">${list.map(b => `<div class="bdg glass ${b.got ? 'got' : 'locked'}"><div class="e">${b.got ? b.ic : '🔒'}</div><small>${t('badge.' + b.k)}</small></div>`).join('')}</div>
      <button class="btn glassb block mt" id="allb">${S.allBadges ? t('less') : t('all_badges')}</button>`;
  }
  function bindProfile() { $('#allb').onclick = () => { S.allBadges = !S.allBadges; haptic('select'); render(); }; }

  // ---------------- Turnir ----------------
  function stageName(n) { if (n === 2) return t('final'); if (n === 4) return t('semi'); if (n === 8) return t('quarter'); return `1/${n / 2} ${t('final').toLowerCase()}`; }
  const ST = { reg: 'registration', run: 'running', done: 'finished' };
  function tourCard(tr) {
    const players = tr.players || {}, count = Object.keys(players).length, status = ST[tr.status] || tr.status;
    const rounds = arrOf(tr.rounds).map(arrOf);
    const stages = []; for (let n = tr.size; n >= 2; n /= 2) stages.push(n);
    const cur = rounds.length ? rounds[rounds.length - 1] : null;
    const curPlayers = tr.status === 'run' && cur ? cur.length * 2 : 0;
    let my = '';
    if (tr.status === 'run' && players[UID] && cur) {
      const m = cur.find(x => x && (x.p1 === UID || x.p2 === UID));
      if (m && !m.winner && m.room) { const opp = m.p1 === UID ? m.n2 : m.n1; my = `<div class="glass my-match ready"><div class="row" style="width:100%">${avatar({ id: UID, name: MY_NAME, photo: MY_PHOTO })}<span class="vs">VS</span>${avatar({ name: opp || '?' })}<div class="grow"><b>${esc(opp || '?')}</b><div class="muted" style="font-size:12px;font-weight:600">${t('my_match')}</div></div></div><button class="btn green" data-enter="${m.room}">${t('enter_match')}</button></div>`; }
      else if (m && m.winner === UID) my = `<div class="glass my-match">✅<div class="grow"><b>${t('match_won')}</b><div class="muted" style="font-size:12px">${t('match_wait')}</div></div></div>`;
      else my = `<div class="glass my-match">😔<div class="grow"><b>${t('eliminated')}</b></div></div>`;
    }
    const btn = tr.status === 'reg' ? (players[UID] ? `<button class="btn glassb block mt2" data-unreg="${tr.id}">✓ ${t('registered')} · ${t('unregister')}</button>` : `<button class="btn gold block mt2" data-reg="${tr.id}" ${count >= tr.size ? 'disabled' : ''}>🏆 ${t('register')}</button>`) : '';
    const champ = tr.status === 'done' && tr.winnerName ? `<div class="glass champ mt"><div class="crown">👑</div><div class="muted" style="font-weight:700;font-size:12px;text-transform:uppercase">${t('champion')}</div><div style="font-size:22px;font-weight:900;margin-top:4px">${esc(tr.winnerName)}</div></div>` : '';
    return `<div class="glass t-card">
      <div class="t-head"><div class="t-name">🏆 ${esc(tr.name)}</div><span class="t-status ${status}">${t(status === 'registration' ? 'reg_open' : status)}</span></div>
      <div class="t-count">${count} / ${tr.size}<small>${t('participants')}</small></div>
      <div class="pbar"><i style="width:${Math.round(count / tr.size * 100)}%"></i></div>
      ${my}${btn}${champ}
      <div class="stages"><div class="sr hd"><span>${t('stage')}</span><span>${t('players')}</span></div>${stages.map(n => `<div class="sr ${n === curPlayers ? 'cur' : ''}"><b>${stageName(n)}</b><span>${n}</span></div>`).join('')}</div>
      ${(tr.p1 || tr.p2 || tr.p3) ? `<div class="prizes">${[['p1', '🥇', 'prize1'], ['p2', '🥈', 'prize2'], ['p3', '🥉', 'prize3']].filter(([k]) => tr[k]).map(([k, md, l]) => `<div class="prize"><div class="md">${md}</div><div><small>${t(l)}</small><b>${esc(tr[k])}</b></div></div>`).join('')}</div>` : ''}
    </div>
    ${rounds.length ? `<div class="sec-title">${t('bracket')}</div><div class="bracket">${rounds.map(rd => `<div class="br-col"><h4>${stageName(rd.length * 2)}</h4>${rd.map(m => `<div class="glass br-m">${[[m.p1, m.n1], [m.p2, m.n2]].map(([pid, nm]) => `<div class="bp ${m.winner ? (pid && m.winner === pid ? 'w' : 'l') : ''}"><span>${pid ? esc(nm) : '—'}</span>${m.winner && pid && m.winner === pid ? '✓' : ''}</div>`).join('')}</div>`).join('')}</div>`).join('')}</div>` : ''}`;
  }
  function tourHTML() {
    const main = S.tours.filter(x => x.status === 'reg' || x.status === 'run');
    const done = S.tours.filter(x => x.status === 'done').slice(0, 3);
    return `<div class="big-title" style="margin-bottom:16px">🏆 ${t('tab_tour')}</div>
      ${main.length ? main.map(tourCard).join('<div style="height:16px"></div>') : `<div class="glass empty-st"><div class="e">🏆</div><b>${t('no_tour')}</b><p>${t('no_tour_d')}</p></div>`}
      ${S.news.length ? `<div class="sec-title">📰 ${t('news')}</div><div class="glass list">${S.news.map(n => `<div class="news-item"><div class="ni">📣</div><div><b>${esc(n.title)}</b>${n.text ? `<p>${esc(n.text)}</p>` : ''}<time>${fmtDate(n.at)}</time></div></div>`).join('')}</div>` : ''}
      ${done.length ? `<div class="sec-title">${t('finished')}</div>${done.map(tr => `<div class="glass banner"><div class="bi">👑</div><div class="grow"><b>${esc(tr.name)}</b><small>${t('champion')}: ${esc(tr.winnerName || '—')}</small></div></div>`).join('')}` : ''}`;
  }
  function bindTour() {
    $$('[data-reg]').forEach(b => b.onclick = async () => {
      if (banned()) return toast(t('banned'), 'err');
      haptic('medium');
      let err = null;
      await db.ref('tournaments/' + b.dataset.reg).transaction(tr => {
        if (tr === null) return null;
        err = null; tr.players = tr.players || {};
        if (tr.status !== 'reg') { err = 'reg_closed'; return; }
        if (Object.keys(tr.players).length >= tr.size) { err = 'full'; return; }
        tr.players[UID] = { name: MY_NAME }; return tr;
      });
      if (err) toast(t(err), 'err'); else { haptic('success'); toast('✅ ' + t('registered')); }
    });
    $$('[data-unreg]').forEach(b => b.onclick = () => db.ref(`tournaments/${b.dataset.unreg}/players/${UID}`).remove());
    $$('[data-enter]').forEach(b => b.onclick = () => joinRoom(b.dataset.enter));
  }

  // ---------------- Sazlamalar ----------------
  function settingsHTML() {
    const u = S.me || {}, theme = u.theme === 'dark' ? 'dark' : 'classic', skin = u.skin === 'phoenix' ? 'phoenix' : 'classic';
    return `<div class="big-title" style="margin-bottom:16px">${t('tab_settings')}</div>
      <div class="glass card set-block"><div class="themes">${['classic', 'dark'].map(th => `<button class="theme-opt ${theme === th ? 'on' : ''}" data-theme="${th}"><div class="prev">${boardSVG(th)}</div><b>${t(th === 'classic' ? 'theme_classic' : 'theme_dark')}</b></button>`).join('')}</div>
        <p class="note">${t('theme_note')}</p></div>
      <div class="sec-title">${t('piece_style')} <span class="free-tag">${t('free')}</span></div>
      <div class="skins">${['classic', 'phoenix'].map(sk => `<button class="glass skin-opt ${skin === sk ? 'on' : ''} ${sk}" data-skin="${sk}"><div class="pins">${COLORS.map(c => pinHTML(c, sk)).join('')}</div><b>${t('skin.' + sk)}</b><small>${t('skin_d.' + sk)}</small><span class="st">${skin === sk ? '✓ ' + t('selected') : t('choose')}</span></button>`).join('')}</div>
      <div class="sec-title">${t('language')}</div>
      <div class="glass list">${LANGS.map(l => `<button class="li" data-lang="${l.code}"><div class="lt">${l.name}</div>${S.lang === l.code ? '<div class="check">✓</div>' : ''}</button>`).join('')}</div>
      <div class="credit">LudoKar · Platforma avtorı: @Qonarbaev_Darmenbay</div>`;
  }
  function bindSettings() {
    const save = (k, v) => { haptic('select'); S.me[k] = v; if (k === 'lang') { S.lang = v; renderTabbar(); } render(); db.ref(`users/${UID}/${k}`).set(v); };
    $$('[data-theme]').forEach(b => b.onclick = () => save('theme', b.dataset.theme));
    $$('[data-skin]').forEach(b => b.onclick = () => save('skin', b.dataset.skin));
    $$('[data-lang]').forEach(b => b.onclick = () => save('lang', b.dataset.lang));
  }

  // =====================================================================
  //  MIKROFON (WebRTC, signaling Firebase arqalı)
  // =====================================================================
  const Voice = {
    stream: null, on: false, pcs: new Map(), audios: new Map(), speaker: true,
    ice: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }].concat(typeof TURN_SERVER !== 'undefined' && TURN_SERVER ? [TURN_SERVER] : []),
    sig(to, data) { db.ref(`rtc/${S.code}/${to}`).push({ from: UID, data: JSON.parse(JSON.stringify(data)), at: now() }); },
    async toggle() {
      if (this.on) return this.stop();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return toast(t('mic_denied'), 'err');
      try { this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
      catch (e) { toast(t('mic_denied'), 'err'); haptic('error'); return; }
      this.on = true; haptic('success'); toast('🎙 ' + t('mic_on'));
      roomRef(S.code).child(`players/${UID}/voice`).set(true);
      this.callAll(); updateGame();
    },
    stop() {
      if (this.stream) this.stream.getTracks().forEach(x => x.stop());
      this.stream = null; this.on = false;
      if (S.code) roomRef(S.code).child(`players/${UID}/voice`).set(false);
      toast(t('mic_off')); this.callAll(); updateGame();
    },
    callAll() { const ps = (S.room && S.room.players) || {}; for (const id in ps) if (id !== UID && ps[id].online) this.call(id); },
    newPc(peer) {
      this.drop(peer, true);
      const pc = new RTCPeerConnection({ iceServers: this.ice });
      pc.onicecandidate = e => { if (e.candidate) this.sig(peer, { type: 'ice', c: e.candidate.toJSON() }); };
      pc.ontrack = e => this.attach(peer, e.streams[0] || new MediaStream([e.track]));
      pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') this.drop(peer); };
      this.pcs.set(peer, pc); return pc;
    },
    async call(peer) {
      try {
        const pc = this.newPc(peer);
        if (this.stream) this.stream.getTracks().forEach(tr => pc.addTrack(tr, this.stream)); else pc.addTransceiver('audio', { direction: 'recvonly' });
        await pc.setLocalDescription(await pc.createOffer());
        this.sig(peer, { type: 'offer', sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } });
      } catch (e) { console.warn('rtc', e); }
    },
    async onSignal(from, d) {
      try {
        let pc = this.pcs.get(from);
        if (d.type === 'offer') {
          if (pc && pc.signalingState === 'have-local-offer' && UID < from) return;
          pc = this.newPc(from);
          await pc.setRemoteDescription(d.sdp);
          if (this.stream) this.stream.getTracks().forEach(tr => pc.addTrack(tr, this.stream));
          await pc.setLocalDescription(await pc.createAnswer());
          this.sig(from, { type: 'answer', sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } });
        } else if (d.type === 'answer' && pc && pc.signalingState === 'have-local-offer') await pc.setRemoteDescription(d.sdp);
        else if (d.type === 'ice' && pc) await pc.addIceCandidate(d.c).catch(() => {});
      } catch (e) { console.warn('rtc', e); }
    },
    attach(peer, stream) {
      let a = this.audios.get(peer);
      if (!a) { a = document.createElement('audio'); a.autoplay = true; a.setAttribute('playsinline', ''); $('#audio-root').appendChild(a); this.audios.set(peer, a); }
      a.srcObject = stream; a.muted = !this.speaker;
      a.play().catch(() => document.addEventListener('click', () => a.play().catch(() => {}), { once: true }));
    },
    setSpeaker(v) { this.speaker = v; for (const a of this.audios.values()) a.muted = !v; },
    drop(peer, keepAudio) {
      const pc = this.pcs.get(peer); if (pc) { try { pc.close(); } catch (e) { /* */ } this.pcs.delete(peer); }
      if (!keepAudio) { const a = this.audios.get(peer); if (a) { a.srcObject = null; a.remove(); this.audios.delete(peer); } }
    },
    reset() { for (const id of [...this.pcs.keys()]) this.drop(id); for (const id of [...this.audios.keys()]) this.drop(id); if (this.stream) this.stream.getTracks().forEach(x => x.stop()); this.stream = null; this.on = false; },
  };

  // =====================================================================
  //  ISKE TÚSIRIW
  // =====================================================================
  async function boot() {
    pinDefs();
    const uref = db.ref('users/' + UID);
    await uref.transaction(u => {
      if (!u) return { name: MY_NAME, photo: MY_PHOTO, rating: 500, games: 0, wins: 0, streak: 0, best: 0, theme: 'classic', skin: 'classic', lang: 'kaa', joined: now(), lastSeen: now() };
      u.name = MY_NAME; if (MY_PHOTO) u.photo = MY_PHOTO; u.lastSeen = now(); return u;
    }).catch(e => { $('#app').innerHTML = `<div class="glass empty-st" style="margin-top:28vh"><div class="e">⚠️</div><b>Firebase qátesi</b><p>${esc(e.message)}</p></div>`; throw e; });
    const first = (await uref.once('value')).val();
    S.me = first; S.lang = first.lang || 'kaa';
    uref.on('value', s => { const v = s.val(); if (!v) return; const re = !S.room && (v.rating !== S.me.rating || v.games !== S.me.games || v.banUntil !== S.me.banUntil); S.me = v; if (re) render(); });
    db.ref('online/' + UID).set({ at: firebase.database.ServerValue.TIMESTAMP });
    db.ref('online/' + UID).onDisconnect().remove();
    db.ref('tournaments').limitToLast(10).on('value', s => { const list = []; s.forEach(c => { list.unshift({ id: c.key, ...c.val() }); }); S.tours = list; if (!S.room && S.tab === 'tour') render(); });
    db.ref('news').limitToLast(20).on('value', s => { const list = []; s.forEach(c => { list.unshift(c.val()); }); S.news = list; if (!S.room && S.tab === 'tour') render(); });

    const q = new URLSearchParams(location.search);
    const sp = (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) || '';
    const roomCode = q.get('room') || (sp.startsWith('r_') ? sp.slice(2) : '');
    const mode = q.get('mode'), tab = q.get('tab');
    if (tab === 'tournament' || sp === 'tournament') S.tab = 'tour'; else if (tab === 'settings') S.tab = 'settings';
    history.replaceState(null, '', location.pathname);

    if (roomCode) { if (await joinRoom(roomCode)) return; }
    else if (first.room) {
      const r = (await roomRef(first.room).once('value')).val();
      if (r && r.players && r.players[UID] && !(r.game && r.game.left && r.game.left[UID]) && (r.status === 'playing' || (r.status === 'waiting' && !mode))) { enterRoom(first.room); return; }
      db.ref('users/' + UID + '/room').remove();
    }
    if (mode) return startMode(mode);
    render();
  }
  boot();
})();
