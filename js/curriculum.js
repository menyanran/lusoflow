/* =========================================================
   Curriculum Data: Goals, Placement Test, Vocab, Grammar,
   Sentence Builder (Localized across zh, en, es, ja, fr, ko)
   ========================================================= */
(function (global) {
  const LusoFlow = (global.LusoFlow = global.LusoFlow || {});

  // -------------------------------------------------------
  // 1. Learning Goals (5 goals)
  // -------------------------------------------------------
  LusoFlow.GOALS = [
    {
      id: "travel",
      icon: "✈️",
      readingTrack: "life",
      title: {
        zh: "旅行与自由行",
        en: "Travel & Exploration",
        es: "Viajes y turismo",
        ja: "旅行・観光",
        fr: "Voyage & découverte",
        ko: "여행 & 자유여행",
      },
      desc: {
        zh: "点餐、问路、酒店入住与机场交通，轻松畅游巴西和葡萄牙。",
        en: "Order food, ask directions, check into hotels, and navigate Brazil & Portugal.",
        es: "Pedir comida, preguntar direcciones, hoteles y moverte por Brasil y Portugal.",
        ja: "注文、道案内、ホテル、空港など、ブラジルやポルトガル旅行にすぐ使える表現。",
        fr: "Commander, demander son chemin, hôtels et transports au Brésil et au Portugal.",
        ko: "음식 주문, 길 묻기, 호텔 체크인 등 브라질과 포르투갈 여행 필수 표현.",
      },
      tags: {
        zh: ["点餐", "交通", "礼貌问路"],
        en: ["Dining", "Transit", "Polite Phrases"],
        es: ["Restaurantes", "Transporte", "Cortesía"],
        ja: ["カフェ", "交通", "丁寧表現"],
        fr: ["Restos", "Transports", "Politesse"],
        ko: ["식당", "교통", "예절 표현"],
      },
    },
    {
      id: "daily",
      icon: "☕",
      readingTrack: "life",
      title: {
        zh: "日常生活与交友",
        en: "Daily Life & Conversation",
        es: "Vida diaria y conversación",
        ja: "日常会話・友達づくり",
        fr: "Vie quotidienne & échanges",
        ko: "일상 회화 & 친구 사귀기",
      },
      desc: {
        zh: "聊聊天气、周末安排、购物与心情，自然融入当地人聊天。",
        en: "Chat about routines, weekend plans, shopping, and making friends naturally.",
        es: "Habla de rutinas, planes de fin de semana, compras y haz amigos con naturalidad.",
        ja: "天気、週末の予定、買い物、気持ちなど、自然な日常コミュニケーション。",
        fr: "Parlez du quotidien, des sorties, des courses et faites des rencontres.",
        ko: "날씨, 주말 계획, 쇼핑, 일상 이야기를 자연스럽게 나누기.",
      },
      tags: {
        zh: ["寒暄", "日常安排", "生活表达"],
        en: ["Small Talk", "Routines", "Friends"],
        es: ["Charla", "Rutinas", "Amigos"],
        ja: ["あいさつ", "日常", "雑談"],
        fr: ["Discussions", "Routines", "Amis"],
        ko: ["인사", "일상", "스몰토크"],
      },
    },
    {
      id: "business",
      icon: "💼",
      readingTrack: "work",
      title: {
        zh: "工作与商务合作",
        en: "Work & Business",
        es: "Trabajo y negocios",
        ja: "ビジネス・仕事",
        fr: "Travail & affaires",
        ko: "비즈니스 & 업무",
      },
      desc: {
        zh: "职场自我介绍、会议沟通、邮件往来与葡语区客户合作。",
        en: "Meetings, emails, workplace introductions, and collaborating with Lusophone teams.",
        es: "Reuniones, correos, presentaciones y colaboración profesional en portugués.",
        ja: "自己紹介、会議、メール作成など、ポルトガル語圏での実務コミュニケーション。",
        fr: "Réunions, e-mails, présentations et collaborations professionnelles.",
        ko: "업무 자기소개, 회의, 이메일, 포르투갈어권 파트너와의 협업.",
      },
      tags: {
        zh: ["会议", "邮件", "职场礼仪"],
        en: ["Meetings", "Emails", "Formal Tone"],
        es: ["Reuniones", "Correos", "Formalidad"],
        ja: ["会議", "メール", "敬語"],
        fr: ["Réunions", "E-mails", "Registre formel"],
        ko: ["회의", "이메일", "비즈니스 매너"],
      },
    },
    {
      id: "academic",
      icon: "🎓",
      readingTrack: "work",
      title: {
        zh: "留学与考证打基础",
        en: "Study & Exam Prep",
        es: "Estudios y exámenes",
        ja: "留学・資格対策",
        fr: "Études & examens",
        ko: "유학 & 자격증 대비",
      },
      desc: {
        zh: "扎实掌握系统语法、词汇搭配与短文精读，备战 CELPE-Bras / CAPLE。",
        en: "Build structured grammar, academic vocabulary, and reading skills for CELPE-Bras / CAPLE.",
        es: "Refuerza gramática estructurada y lectura para CELPE-Bras o CAPLE.",
        ja: "体系的な文法と読解力を固め、留学やCELPE-Bras / CAPLE対策の基礎づくり。",
        fr: "Consolidez grammaire, lecture et bases solides pour le CELPE-Bras ou CAPLE.",
        ko: "체계적인 문법과 독해로 유학 및 CELPE-Bras / CAPLE 기초 완성.",
      },
      tags: {
        zh: ["语法体系", "精读", "考证基础"],
        en: ["Grammar", "Reading", "CELPE / CAPLE"],
        es: ["Gramática", "Lectura", "Exámenes"],
        ja: ["文法基礎", "精読", "資格対策"],
        fr: ["Grammaire", "Lecture", "Certifications"],
        ko: ["문법 체계", "정독", "시험 기초"],
      },
    },
    {
      id: "culture",
      icon: "🎸",
      readingTrack: "life",
      title: {
        zh: "文化、音乐与美食",
        en: "Culture, Music & Food",
        es: "Cultura, música y cocina",
        ja: "文化・音楽・グルメ",
        fr: "Culture, musique & cuisine",
        ko: "문화 · 음악 · 미식",
      },
      desc: {
        zh: "听懂波萨诺瓦与法朵、读懂葡式美食菜单与巴西影视文化。",
        en: "Enjoy Bossa Nova, Fado, Lusophone cinema, cafés, and authentic food culture.",
        es: "Disfruta la Bossa Nova, el Fado, el cine y la gastronomía lusófona.",
        ja: "ボサノヴァ、ファド、映画、カフェ文化や郷土料理をもっと深く味わう。",
        fr: "Savourez la Bossa Nova, le Fado, le cinéma et la gastronomie lusophone.",
        ko: "보사노바, 파두, 영화, 카페 문화와 현지 음식을 깊이 즐기기.",
      },
      tags: {
        zh: ["音乐", "美食", "地道文化"],
        en: ["Music", "Cuisine", "Traditions"],
        es: ["Música", "Gastronomía", "Cultura"],
        ja: ["音楽", "グルメ", "カルチャー"],
        fr: ["Musique", "Cuisine", "Traditions"],
        ko: ["음악", "미식", "로컬 문화"],
      },
    },
  ];

  // -------------------------------------------------------
  // 2. Placement Test (8 progressive questions: A1 -> B1)
  // -------------------------------------------------------
  LusoFlow.PLACEMENT_QUESTIONS = [
    {
      id: "q1",
      level: "A1",
      skill: "vocab",
      weight: 1,
      stimulus: "Bom dia! Muito obrigado.",
      prompt: {
        zh: "这句话在葡萄牙语中是什么意思？",
        en: "What does this Portuguese phrase mean?",
        es: "¿Qué significa esta frase en portugués?",
        ja: "このポルトガル語フレーズの意味はどれですか？",
        fr: "Que signifie cette expression en portugais ?",
        ko: "이 포르투갈어 표현의 뜻은 무엇인가요?",
      },
      options: [
        { zh: "早上好！非常感谢。", en: "Good morning! Thank you very much.", es: "¡Buenos días! Muchas gracias.", ja: "おはようございます！本当にありがとうございます。", fr: "Bonjour ! Merci beaucoup.", ko: "좋은 아침이에요! 정말 감사합니다." },
        { zh: "晚安！明天见。", en: "Good night! See you tomorrow.", es: "¡Buenas noches! Hasta mañana.", ja: "おやすみなさい！また明日。", fr: "Bonne nuit ! À demain.", ko: "안녕히 주무세요! 내일 봐요." },
        { zh: "不好意思，请问洗手间在哪？", en: "Excuse me, where is the restroom?", es: "Disculpe, ¿dónde está el baño?", ja: "すみません、お手洗いはどこですか？", fr: "Excusez-moi, où sont les toilettes ?", ko: "실례합니다, 화장실이 어디인가요?" },
        { zh: "很高兴认识你！", en: "Nice to meet you!", es: "¡Mucho gusto!", ja: "はじめまして！", fr: "Enchanté(e) !", ko: "만나서 반갑습니다!" },
      ],
      correctIndex: 0,
      explanation: {
        zh: "Bom dia = 早上好；Muito obrigado/a = 非常感谢（男性说 obrigado，女性说 obrigada）。",
        en: "Bom dia = Good morning; Muito obrigado/a = Thank you very much (obrigado for men, obrigada for women).",
        es: "Bom dia = Buenos días; Muito obrigado/a = Muchas gracias.",
        ja: "Bom dia = おはようございます、Muito obrigado/a = 本当にありがとう（男性は obrigado、女性は obrigada）。",
        fr: "Bom dia = Bonjour (le matin) ; Muito obrigado/a = Merci beaucoup.",
        ko: "Bom dia = 좋은 아침, Muito obrigado/a = 정말 감사합니다.",
      },
    },
    {
      id: "q2",
      level: "A1",
      skill: "grammar",
      weight: 1,
      stimulus: "Eu quero ___ água fria, por favor.",
      prompt: {
        zh: "选择正确的阴阳性定冠词或不定冠词（água 为阴性名词）：",
        en: "Choose the correct article for the feminine noun 'água' (water):",
        es: "Elige el artículo correcto para el sustantivo femenino 'água':",
        ja: "女性名詞 água（水）に合う冠詞を選んでください：",
        fr: "Choisissez le bon article pour le nom féminin « água » (eau) :",
        ko: "여성 명사 'água(물)'에 알맞은 관사를 고르세요:",
      },
      options: ["uma", "um", "os", "uns"],
      correctIndex: 0,
      explanation: {
        zh: "葡语名词分阴阳性：água（水）是阴性单数，所以用阴性不定冠词 uma（一杯/一瓶水）。",
        en: "Portuguese nouns have grammatical gender: água is feminine singular, so it takes 'uma' (a/some).",
        es: "En portugués, 'água' es femenino singular y usa el artículo indefinido 'uma'.",
        ja: "água は女性単数名詞なので、不定冠詞は女性形の uma を使います。",
        fr: "« Água » est féminin singulier en portugais : on utilise donc « uma ».",
        ko: "água는 여성 단수 명사이므로 여성 부정관사 uma를 사용합니다.",
      },
    },
    {
      id: "q3",
      level: "A1",
      skill: "grammar",
      weight: 1,
      stimulus: "Hoje o café ___ muito quente, mas eu ___ do Brasil.",
      prompt: {
        zh: "选择最恰当的 ser / estar 动词组合（咖啡此刻很烫；我来自巴西）：",
        en: "Pick the right pair of 'ser' vs 'estar' (the coffee is hot right now; I am from Brazil):",
        es: "Elige la combinación correcta de ser / estar (el café está caliente; soy de Brasil):",
        ja: "ser と estar の正しい組み合わせを選んでください（今コーヒーは熱い／私はブラジル出身）：",
        fr: "Choisissez la bonne paire ser / estar (le café est chaud maintenant ; je suis du Brésil) :",
        ko: "ser / estar의 알맞은 짝을 고르세요 (지금 커피가 뜨겁다 / 나는 브라질 출신이다):",
      },
      options: ["está / sou", "é / estou", "estão / é", "sou / está"],
      correctIndex: 0,
      explanation: {
        zh: "临时状态用 estar（o café está quente）；国籍/出身等永久属性用 ser（eu sou do Brasil）。",
        en: "Use 'estar' for temporary states (está quente) and 'ser' for permanent origin/identity (sou do Brasil).",
        es: "Usa 'estar' para estados temporales (está quente) y 'ser' para origen permanente (sou do Brasil).",
        ja: "一時的な状態には estar（está quente）、出身など本質的なことには ser（sou do Brasil）を使います。",
        fr: "« Estar » exprime un état temporaire (está quente) et « ser » une origine permanente (sou do Brasil).",
        ko: "일시적 상태는 estar(está quente), 출신·정체성은 ser(sou do Brasil)를 씁니다.",
      },
    },
    {
      id: "q4",
      level: "A1",
      skill: "grammar",
      weight: 1,
      stimulus: "Nós ___ português todos os dias.",
      prompt: {
        zh: "动词 falar（说）在第一人称复数 nós 下的现在时变位是：",
        en: "Choose the present-tense conjugation of 'falar' (to speak) for 'nós' (we):",
        es: "Elige la conjugación en presente de 'falar' para 'nós' (nosotros):",
        ja: "動詞 falar（話す）の nós（私たち）現在形活用はどれですか？",
        fr: "Choisissez la conjugaison au présent de « falar » avec « nós » :",
        ko: "동사 falar(말하다)의 nós(우리) 현재형 활용을 고르세요:",
      },
      options: ["falamos", "falo", "fala", "falam"],
      correctIndex: 0,
      explanation: {
        zh: "以 -ar 结尾的规则动词，nós 对应的词尾是 -amos：nós falamos（我们说）。",
        en: "For regular -ar verbs, the 'nós' ending is -amos: nós falamos (we speak).",
        es: "En verbos regulares en -ar, la terminación de 'nós' es -amos: nós falamos.",
        ja: "-ar 規則動詞の nós 活用は -amos になります（nós falamos）。",
        fr: "Pour les verbes réguliers en -ar, la terminaison avec « nós » est -amos : nós falamos.",
        ko: "-ar 규칙 동사의 nós 어미는 -amos입니다: nós falamos.",
      },
    },
    {
      id: "q5",
      level: "A2",
      skill: "grammar",
      weight: 1.5,
      stimulus: "A Maria trabalha ___ biblioteca do centro.",
      prompt: {
        zh: "选择正确的介词+冠词缩合形式（em + a = 在阴性地点里）：",
        en: "Choose the right preposition contraction for 'in the' before feminine 'biblioteca':",
        es: "Elige la contracción correcta de preposición + artículo (em + a) ante 'biblioteca':",
        ja: "女性名詞 biblioteca の前に入る前置詞＋冠詞の縮合形（em + a）を選んでください：",
        fr: "Choisissez la contraction correcte (em + a) devant le nom féminin « biblioteca » :",
        ko: "여성 명사 biblioteca 앞에 오는 전치사+관사 축약형(em + a)을 고르세요:",
      },
      options: ["na", "no", "da", "pelo"],
      correctIndex: 0,
      explanation: {
        zh: "在葡语中，介词 em 与冠词必须缩合：em + a = na（在……里，阴性）；em + o = no（阳性）。",
        en: "In Portuguese, 'em' always contracts with definite articles: em + a = na, em + o = no.",
        es: "En portugués, 'em' se contrae obligatoriamente: em + a = na, em + o = no.",
        ja: "前置詞 em と定冠詞は必ず縮合します：em + a = na、em + o = no。",
        fr: "En portugais, « em » se contracte toujours avec l'article : em + a = na.",
        ko: "포르투갈어에서 em과 정관사는 항상 축약됩니다: em + a = na, em + o = no.",
      },
    },
    {
      id: "q6",
      level: "A2",
      skill: "grammar",
      weight: 1.5,
      stimulus: "Ontem eu ___ um filme brasileiro muito interessante.",
      prompt: {
        zh: "动词 assistir（观看）或 ver（看）：表示“昨天我看了一部电影”，应选哪项？",
        en: "To say 'Yesterday I watched/saw a very interesting Brazilian movie', choose the past form of 'ver':",
        es: "Para decir «Ayer vi una película brasileña muy interesante», elige el pasado de 'ver':",
        ja: "「昨日とても面白いブラジル映画を見た」を表す ver の過去形はどれですか？",
        fr: "Pour dire « Hier j'ai vu un film brésilien très intéressant », choisissez le passé de « ver » :",
        ko: "'어제 아주 흥미로운 브라질 영화를 보았다'에 맞는 ver의 과거형은?",
      },
      options: ["vi", "vejo", "via", "vou ver"],
      correctIndex: 0,
      explanation: {
        zh: "表示过去已完成的动作（ontem 昨天）用简单过去时（Pretérito Perfeito）：ver 的第一人称单数是 eu vi。",
        en: "Completed past actions with 'ontem' (yesterday) use Pretérito Perfeito: eu vi (I saw).",
        es: "Para acciones concluidas en el pasado ('ontem') se usa el Pretérito Perfeito: eu vi.",
        ja: "昨日完了した出来事には完全過去形を使います。ver の eu 形は vi です。",
        fr: "Pour une action achevée hier (ontem), on utilise le passé simple : eu vi.",
        ko: "어제 완료된 행동(ontem)에는 단순 과거형을 쓰며, ver의 1인칭 단수는 vi입니다.",
      },
    },
    {
      id: "q7",
      level: "A2",
      skill: "reading",
      weight: 1.5,
      stimulus: "Atenção: o trem para o Porto sai às 14h30 da plataforma 4. Por favor, chegue 10 minutos antes.",
      prompt: {
        zh: "阅读这则车站广播，以下哪项信息是正确的？",
        en: "Read this station announcement. Which statement is true?",
        es: "Lee este aviso de estación. ¿Qué afirmación es correcta?",
        ja: "この駅のアナウンスを読んで、正しいものを選んでください：",
        fr: "Lisez cette annonce de gare. Quelle affirmation est vraie ?",
        ko: "이 역 안내 방송을 읽고 올바른 내용을 고르세요:",
      },
      options: [
        { zh: "开往波尔图的列车 14:30 从 4 号站台发车，建议提前 10 分钟到场。", en: "The train to Porto leaves at 14:30 from platform 4; arrive 10 minutes early.", es: "El tren a Oporto sale a las 14:30 del andén 4; llega 10 minutos antes.", ja: "ポルト行き列車は14時30分に4番ホーム発で、10分前到着が案内されている。", fr: "Le train pour Porto part à 14h30 du quai 4 ; il faut arriver 10 min avant.", ko: "포르투행 기차는 14시 30분 4번 승강장에서 출발하며 10분 전 도착을 권장한다." },
        { zh: "开往波尔图的列车延误了 10 分钟。", en: "The train to Porto is delayed by 10 minutes.", es: "El tren a Oporto lleva 10 minutos de retraso.", ja: "ポルト行き列車は10分遅れている。", fr: "Le train pour Porto a 10 minutes de retard.", ko: "포르투행 기차가 10분 지연되었다." },
        { zh: "乘客需要去 10 号站台换乘巴士。", en: "Passengers must go to platform 10 to transfer to a bus.", es: "Los pasajeros deben ir al andén 10 para tomar un autobús.", ja: "乗客は10番ホームでバスに乗り換える必要がある。", fr: "Les passagers doivent aller au quai 10 pour prendre un bus.", ko: "승객들은 10번 승강장에서 버스로 갈아타야 한다." },
        { zh: "列车下午 4 点发车，且已经停止检票。", en: "The train departs at 4 PM and boarding is closed.", es: "El tren sale a las 4 PM y el embarque está cerrado.", ja: "列車は午後4時出発で、すでに乗車終了している。", fr: "Le train part à 16h et l'embarquement est fermé.", ko: "기차는 오후 4시에 출발하며 탑승이 마감되었다." },
      ],
      correctIndex: 0,
      explanation: {
        zh: "sai às 14h30 = 14:30 发车；da plataforma 4 = 从 4 号站台；chegue 10 minutos antes = 请提前 10 分钟到达。",
        en: "'sai às 14h30' = leaves at 14:30; 'plataforma 4' = platform 4; 'chegue 10 minutos antes' = arrive 10 min early.",
        es: "'sai' = sale; 'plataforma 4' = andén 4; 'chegue 10 minutos antes' = llega 10 minutos antes.",
        ja: "sai às 14h30（14:30出発）、plataforma 4（4番ホーム）、chegue 10 minutos antes（10分前に到着してください）。",
        fr: "« sai às 14h30 » = part à 14h30 ; « chegue 10 minutos antes » = arrivez 10 min avant.",
        ko: "sai(출발한다), plataforma 4(4번 승강장), chegue 10 minutos antes(10분 전에 도착하세요).",
      },
    },
    {
      id: "q8",
      level: "B1",
      skill: "grammar",
      weight: 2,
      stimulus: "Espero que você ___ uma ótima viagem e ___ descansar bastante!",
      prompt: {
        zh: "在表达祝愿的 'Espero que...' 后需使用现在虚拟式，请选择正确搭配：",
        en: "After 'Espero que...' (I hope that...), Portuguese requires the Present Subjunctive. Pick the right pair:",
        es: "Después de «Espero que...» el portugués exige presente de subjuntivo. Elige la pareja correcta:",
        ja: "願望を表す「Espero que...」の後には接続法現在形が来ます。正しい組み合わせは？",
        fr: "Après « Espero que... », le portugais demande le subjonctif présent. Choisissez la bonne paire :",
        ko: "기원을 나타내는 'Espero que...' 뒤에는 접속법 현재형이 옵니다. 알맞은 짝은?",
      },
      options: ["tenha / possa", "tem / pode", "teve / pôde", "terá / poderá"],
      correctIndex: 0,
      explanation: {
        zh: "Espero que + 虚拟式现在时：ter → tenha，poder → possa（希望你旅途愉快并能好好休息）。",
        en: "'Espero que' triggers Present Subjunctive: ter → tenha, poder → possa.",
        es: "'Espero que' exige subjuntivo presente: ter → tenha, poder → possa.",
        ja: "Espero que の後は接続法現在：ter → tenha、poder → possa になります。",
        fr: "« Espero que » déclenche le subjonctif présent : ter → tenha, poder → possa.",
        ko: "Espero que 뒤에는 접속법 현재가 쓰입니다: ter → tenha, poder → possa.",
      },
    },
  ];

  // -------------------------------------------------------
  // 3. Vocabulary Packs
  //    Each plan combines: 4 Level Core Words + 4 Goal Words = 8 Words
  // -------------------------------------------------------
  LusoFlow.VOCAB_BY_LEVEL = {
    A0: [
      {
        pt: "Olá / Oi",
        phonetic: "[oˈla / oj]",
        pos: { zh: "感叹词", en: "Greeting", es: "Saludo", ja: "挨拶", fr: "Salutation", ko: "인사" },
        meaning: { zh: "你好（Olá 通用，Oi 在巴西更亲切）", en: "Hello / Hi (Oi is friendly in Brazil)", es: "Hola (Oi es muy común en Brasil)", ja: "こんにちは（Oiはブラジルで親しみやすい表現）", fr: "Bonjour / Salut", ko: "안녕하세요 / 안녕" },
        exPt: "Olá! Tudo bem com você?",
        exTr: { zh: "你好！你最近好吗？", en: "Hello! How are you doing?", es: "¡Hola! ¿Todo bien contigo?", ja: "こんにちは！元気ですか？", fr: "Bonjour ! Tout va bien ?", ko: "안녕하세요! 잘 지내세요?" },
      },
      {
        pt: "Obrigado / Obrigada",
        phonetic: "[o.bɾiˈɡa.du / da]",
        pos: { zh: "礼貌用语", en: "Polite", es: "Cortesía", ja: "丁寧語", fr: "Politesse", ko: "예절" },
        meaning: { zh: "谢谢（男用 obrigado，女用 obrigada）", en: "Thank you (m. obrigado / f. obrigada)", es: "Gracias (hombres: obrigado / mujeres: obrigada)", ja: "ありがとう（男性 obrigado / 女性 obrigada）", fr: "Merci (h. obrigado / f. obrigada)", ko: "감사합니다 (남 obrigado / 여 obrigada)" },
        exPt: "Muito obrigado pela ajuda!",
        exTr: { zh: "非常感谢你的帮助！", en: "Thank you very much for your help!", es: "¡Muchas gracias por la ayuda!", ja: "助けてくれて本当にありがとう！", fr: "Merci beaucoup pour votre aide !", ko: "도와주셔서 정말 감사합니다!" },
      },
      {
        pt: "Por favor",
        phonetic: "[poʁ faˈvoʁ]",
        pos: { zh: "礼貌短语", en: "Phrase", es: "Frase", ja: "フレーズ", fr: "Expression", ko: "표현" },
        meaning: { zh: "请、劳驾", en: "Please", es: "Por favor", ja: "お願いします・どうぞ", fr: "S'il vous plaît", ko: "부탁합니다 / 제발" },
        exPt: "Um café com leite, por favor.",
        exTr: { zh: "请给我一杯拿铁咖啡。", en: "A coffee with milk, please.", es: "Un café con leche, por favor.", ja: "カフェオレを一つお願いします。", fr: "Un café au lait, s'il vous plaît.", ko: "카페라떼 한 잔 부탁합니다." },
      },
      {
        pt: "Desculpe / Com licença",
        phonetic: "[dʒisˈkuw.pi / kõ liˈsẽ.sɐ]",
        pos: { zh: "礼貌短语", en: "Phrase", es: "Frase", ja: "フレーズ", fr: "Expression", ko: "표현" },
        meaning: { zh: "对不起 / 借过、打扰一下", en: "Sorry / Excuse me", es: "Disculpe / Con permiso", ja: "すみません・失礼します", fr: "Pardon / Excusez-moi", ko: "죄송합니다 / 실례합니다" },
        exPt: "Com licença, posso entrar?",
        exTr: { zh: "打扰一下，我可以进来吗？", en: "Excuse me, may I come in?", es: "Con permiso, ¿puedo entrar?", ja: "失礼します、入ってもいいですか？", fr: "Excusez-moi, puis-je entrer ?", ko: "실례합니다, 들어가도 될까요?" },
      },
    ],
    A1: [
      {
        pt: "Morar",
        phonetic: "[moˈɾaʁ]",
        pos: { zh: "动词 (-ar)", en: "Verb (-ar)", es: "Verbo (-ar)", ja: "動詞 (-ar)", fr: "Verbe (-ar)", ko: "동사 (-ar)" },
        meaning: { zh: "居住、住在", en: "To live / reside", es: "Vivir / residir", ja: "住む", fr: "Habiter", ko: "살다 / 거주하다" },
        exPt: "Eu moro perto do metrô.",
        exTr: { zh: "我住在地铁站附近。", en: "I live near the subway.", es: "Vivo cerca del metro.", ja: "私は地下鉄の近くに住んでいます。", fr: "J'habite près du métro.", ko: "저는 지하철역 근처에 살아요." },
      },
      {
        pt: "Precisar (de)",
        phonetic: "[pɾe.siˈzaʁ]",
        pos: { zh: "动词 (-ar)", en: "Verb (-ar)", es: "Verbo (-ar)", ja: "動詞 (-ar)", fr: "Verbe (-ar)", ko: "동사 (-ar)" },
        meaning: { zh: "需要（后接名词常加 de）", en: "To need (followed by 'de' + noun)", es: "Necesitar", ja: "必要とする", fr: "Avoir besoin de", ko: "필요로 하다" },
        exPt: "Eu preciso de mais tempo.",
        exTr: { zh: "我需要更多时间。", en: "I need more time.", es: "Necesito más tiempo.", ja: "もっと時間が必要です。", fr: "J'ai besoin de plus de temps.", ko: "시간이 더 필요해요." },
      },
      {
        pt: "Sempre / Nunca",
        phonetic: "[ˈsẽ.pɾi / ˈnũ.kɐ]",
        pos: { zh: "副词", en: "Adverb", es: "Adverbio", ja: "副詞", fr: "Adverbe", ko: "부사" },
        meaning: { zh: "总是 / 从不", en: "Always / Never", es: "Siempre / Nunca", ja: "いつも / 決して〜ない", fr: "Toujours / Jamais", ko: "항상 / 결코 ~않다" },
        exPt: "Ela sempre toma café de manhã.",
        exTr: { zh: "她早上总是喝咖啡。", en: "She always drinks coffee in the morning.", es: "Ella siempre toma café por la mañana.", ja: "彼女は朝いつもコーヒーを飲みます。", fr: "Elle boit toujours du café le matin.", ko: "그녀는 아침에 항상 커피를 마셔요." },
      },
      {
        pt: "Perto / Longe",
        phonetic: "[ˈpɛʁ.tu / ˈlõ.ʒi]",
        pos: { zh: "副词", en: "Adverb", es: "Adverbio", ja: "副詞", fr: "Adverbe", ko: "부사" },
        meaning: { zh: "近 / 远", en: "Near / Far", es: "Cerca / Lejos", ja: "近い / 遠い", fr: "Près / Loin", ko: "가까운 / 먼" },
        exPt: "A praia fica perto daqui?",
        exTr: { zh: "海滩离这里近吗？", en: "Is the beach close to here?", es: "¿La playa queda cerca de aquí?", ja: "ビーチはここから近いですか？", fr: "La plage est-elle près d'ici ?", ko: "해변이 여기서 가깝나요?" },
      },
    ],
    A2: [
      {
        pt: "Aproveitar",
        phonetic: "[a.pɾo.vejˈtaʁ]",
        pos: { zh: "动词 (-ar)", en: "Verb (-ar)", es: "Verbo (-ar)", ja: "動詞 (-ar)", fr: "Verbe (-ar)", ko: "동사 (-ar)" },
        meaning: { zh: "充分享受、把握利用", en: "To enjoy / make the most of", es: "Aprovechar / disfrutar", ja: "楽しむ・活用する", fr: "Profiter de", ko: "즐기다 / 잘 활용하다" },
        exPt: "Aproveitamos muito o fim de semana.",
        exTr: { zh: "我们尽情享受了这个周末。", en: "We really enjoyed the weekend.", es: "Aprovechamos mucho el fin de semana.", ja: "週末をたっぷり楽しみました。", fr: "Nous avons bien profité du week-end.", ko: "주말을 정말 알차게 즐겼어요." },
      },
      {
        pt: "Combinar",
        phonetic: "[kõ.biˈnaʁ]",
        pos: { zh: "动词 (-ar)", en: "Verb (-ar)", es: "Verbo (-ar)", ja: "動詞 (-ar)", fr: "Verbe (-ar)", ko: "동사 (-ar)" },
        meaning: { zh: "约定、商定；搭配和谐", en: "To arrange / agree on; to match", es: "Quedar / acordar; combinar", ja: "約束する・合う", fr: "Convenir d'un rendez-vous / assortir", ko: "약속하다 / 어울리다" },
        exPt: "Vamos combinar um jantar na sexta?",
        exTr: { zh: "我们约周五一起吃晚饭怎么样？", en: "Shall we plan dinner on Friday?", es: "¿Quedamos para cenar el viernes?", ja: "金曜日に夕食の約束をしませんか？", fr: "On s'organise un dîner vendredi ?", ko: "금요일에 저녁 약속 잡을까요?" },
      },
      {
        pt: "Saudade",
        phonetic: "[sawˈda.dʒi]",
        pos: { zh: "阴性名词", en: "Noun (f.)", es: "Sustantivo (f.)", ja: "女性名詞", fr: "Nom (f.)", ko: "여성 명사" },
        meaning: { zh: "思念、怀念（葡语文化灵魂词）", en: "Deep longing / nostalgia", es: "Nostalgia / añoranza profunda", ja: "サウダーヂ（深い懐かしさ・恋しさ）", fr: "Nostalgie douce-amère", ko: "그리움 · 사우다지" },
        exPt: "Estou com saudade dos meus amigos.",
        exTr: { zh: "我很想念我的朋友们。", en: "I really miss my friends.", es: "Extraño mucho a mis amigos.", ja: "友達がとても恋しいです。", fr: "Mes amis me manquent beaucoup.", ko: "친구들이 정말 그리워요." },
      },
      {
        pt: "Conseguir",
        phonetic: "[kõ.seˈɡiʁ]",
        pos: { zh: "动词 (-ir)", en: "Verb (-ir)", es: "Verbo (-ir)", ja: "動詞 (-ir)", fr: "Verbe (-ir)", ko: "동사 (-ir)" },
        meaning: { zh: "成功做到、设法完成", en: "To manage to / succeed in", es: "Conseguir / lograr", ja: "うまくできる・達成する", fr: "Réussir à / parvenir à", ko: "해내다 / 성공하다" },
        exPt: "Ontem consegui terminar o livro.",
        exTr: { zh: "昨天我终于把那本书看完了。", en: "Yesterday I managed to finish the book.", es: "Ayer logré terminar el libro.", ja: "昨日ようやく本を読み終えました。", fr: "Hier j'ai réussi à finir le livre.", ko: "어제 드디어 그 책을 다 읽었어요." },
      },
    ],
    B1: [
      {
        pt: "Embora",
        phonetic: "[ẽˈbɔ.ɾɐ]",
        pos: { zh: "连词 (+虚拟式)", en: "Conjunction (+subj.)", es: "Conjunción (+subj.)", ja: "接続詞 (+接続法)", fr: "Conjonction (+subj.)", ko: "접속사 (+접속법)" },
        meaning: { zh: "尽管、虽然（后接虚拟式）", en: "Although / even though (+ subjunctive)", es: "Aunque (+ subjuntivo)", ja: "〜にもかかわらず（接続法を導く）", fr: "Bien que (+ subjonctif)", ko: "비록 ~일지라도 (+접속법)" },
        exPt: "Embora esteja chovendo, vamos sair.",
        exTr: { zh: "尽管正在下雨，我们还是出门吧。", en: "Although it's raining, let's go out.", es: "Aunque esté lloviendo, vamos a salir.", ja: "雨が降っているけれど、出かけましょう。", fr: "Bien qu'il pleuve, sortons.", ko: "비가 오고 있지만 나가자." },
      },
      {
        pt: "Além disso",
        phonetic: "[aˈlẽj ˈdʒi.su]",
        pos: { zh: "连接短语", en: "Connector", es: "Conector", ja: "接続表現", fr: "Connecteur", ko: "연결어" },
        meaning: { zh: "此外、而且", en: "Moreover / besides that", es: "Además de eso", ja: "それに加えて・さらに", fr: "De plus / en outre", ko: "게다가 / 뿐만 아니라" },
        exPt: "O curso é prático; além disso, é divertido.",
        exTr: { zh: "这门课很实用；此外还很有趣。", en: "The course is practical; moreover, it's fun.", es: "El curso es práctico; además, es divertido.", ja: "その講座は実用的で、しかも楽しいです。", fr: "Le cours est pratique ; de plus, il est amusant.", ko: "그 강의는 실용적이고 게다가 재미있어요." },
      },
      {
        pt: "Perceber",
        phonetic: "[peʁ.seˈbeʁ]",
        pos: { zh: "动词 (-er)", en: "Verb (-er)", es: "Verbo (-er)", ja: "動詞 (-er)", fr: "Verbe (-er)", ko: "동사 (-er)" },
        meaning: { zh: "意识到、察觉到（欧洲葡语也作“听懂”）", en: "To realize / notice (also 'understand' in PT)", es: "Darse cuenta / percibir", ja: "気づく（ポルトガルでは「理解する」も）", fr: "Remarquer / comprendre (PT)", ko: "깨닫다 / 알아차리다" },
        exPt: "Percebi que meu português melhorou muito.",
        exTr: { zh: "我意识到我的葡语进步很大。", en: "I realized my Portuguese improved a lot.", es: "Me di cuenta de que mi portugués mejoró mucho.", ja: "ポルトガル語がずいぶん上達したと気づきました。", fr: "J'ai remarqué que mon portugais s'est beaucoup amélioré.", ko: "내 포르투갈어가 많이 늘었다는 걸 깨달았어요." },
      },
      {
        pt: "Vale a pena",
        phonetic: "[ˈva.li a ˈpe.nɐ]",
        pos: { zh: "惯用表达", en: "Idiom", es: "Modismo", ja: "慣用表現", fr: "Expression", ko: "관용 표현" },
        meaning: { zh: "值得、划得来", en: "It's worth it", es: "Vale la pena", ja: "〜する価値がある", fr: "Ça vaut la peine", ko: "가치가 있다" },
        exPt: "Vale a pena praticar vinte minutos por dia.",
        exTr: { zh: "每天练习二十分钟非常值得。", en: "It's worth practicing twenty minutes a day.", es: "Vale la pena practicar veinte minutos al día.", ja: "毎日20分練習する価値があります。", fr: "Cela vaut la peine de pratiquer vingt minutes par jour.", ko: "하루 20분씩 연습할 가치가 충분해요." },
      },
    ],
  };

  LusoFlow.VOCAB_BY_GOAL = {
    travel: [
      {
        pt: "A conta",
        phonetic: "[a ˈkõ.tɐ]",
        pos: { zh: "阴性名词", en: "Noun (f.)", es: "Sustantivo (f.)", ja: "女性名詞", fr: "Nom (f.)", ko: "여성 명사" },
        meaning: { zh: "账单（结账时必用）", en: "The bill / check", es: "La cuenta", ja: "お会計・伝票", fr: "L'addition", ko: "계산서" },
        exPt: "A conta, por favor!",
        exTr: { zh: "麻烦结一下账！", en: "The bill, please!", es: "¡La cuenta, por favor!", ja: "お会計をお願いします！", fr: "L'addition, s'il vous plaît !", ko: "계산서 부탁합니다!" },
      },
      {
        pt: "O cardápio / A ementa",
        phonetic: "[kaʁˈda.pju / iˈmẽ.tɐ]",
        pos: { zh: "名词", en: "Noun", es: "Sustantivo", ja: "名詞", fr: "Nom", ko: "명사" },
        meaning: { zh: "菜单（巴西用 cardápio，葡萄牙用 ementa）", en: "Menu (BR: cardápio / PT: ementa)", es: "Menú (BR: cardápio / PT: ementa)", ja: "メニュー（BR: cardápio / PT: ementa）", fr: "Menu / carte (BR / PT)", ko: "메뉴판 (브라질 / 포르투갈)" },
        exPt: "Posso ver o cardápio?",
        exTr: { zh: "我可以看一下菜单吗？", en: "May I see the menu?", es: "¿Puedo ver el menú?", ja: "メニューを見てもいいですか？", fr: "Puis-je voir la carte ?", ko: "메뉴판 좀 볼 수 있을까요?" },
      },
      {
        pt: "Onde fica...?",
        phonetic: "[ˈõ.dʒi ˈfi.kɐ]",
        pos: { zh: "问路句型", en: "Question", es: "Pregunta", ja: "疑問表現", fr: "Question", ko: "질문 표현" },
        meaning: { zh: "……在哪里？（问固定地点）", en: "Where is...? (fixed location)", es: "¿Dónde queda...?", ja: "〜はどこにありますか？", fr: "Où se trouve... ?", ko: "~은 어디에 있나요?" },
        exPt: "Onde fica a estação de trem?",
        exTr: { zh: "火车站在哪里？", en: "Where is the train station?", es: "¿Dónde está la estación de tren?", ja: "鉄道の駅はどこですか？", fr: "Où se trouve la gare ?", ko: "기차역이 어디에 있나요?" },
      },
      {
        pt: "A reserva",
        phonetic: "[a ʁeˈzɛʁ.vɐ]",
        pos: { zh: "阴性名词", en: "Noun (f.)", es: "Sustantivo (f.)", ja: "女性名詞", fr: "Nom (f.)", ko: "여성 명사" },
        meaning: { zh: "预订（酒店或餐厅）", en: "Reservation / booking", es: "Reserva", ja: "予約", fr: "Réservation", ko: "예약" },
        exPt: "Eu tenho uma reserva para duas noites.",
        exTr: { zh: "我预订了两晚住宿。", en: "I have a reservation for two nights.", es: "Tengo una reserva para dos noches.", ja: "2泊の予約があります。", fr: "J'ai une réservation pour deux nuits.", ko: "2박 예약이 되어 있어요." },
      },
    ],
    daily: [
      {
        pt: "Tudo bem?",
        phonetic: "[ˈtu.du bẽj]",
        pos: { zh: "寒暄短语", en: "Greeting", es: "Saludo", ja: "挨拶", fr: "Salutation", ko: "인사" },
        meaning: { zh: "一切都好吗？ / 挺好的！", en: "All good? / Everything's fine!", es: "¿Todo bien? / ¡Todo bien!", ja: "元気？・大丈夫？", fr: "Tout va bien ?", ko: "잘 지내? / 괜찮아!" },
        exPt: "Oi! Tudo bem? — Tudo ótimo!",
        exTr: { zh: "嗨，最近好吗？— 特别好！", en: "Hi! All good? — Everything's great!", es: "¡Hola! ¿Todo bien? — ¡Todo genial!", ja: "やあ、元気？— 最高だよ！", fr: "Salut ! Ça va ? — Super bien !", ko: "안녕, 잘 지내? — 아주 좋아!" },
      },
      {
        pt: "O fim de semana",
        phonetic: "[fĩ dʒi seˈmɐ.nɐ]",
        pos: { zh: "阳性名词", en: "Noun (m.)", es: "Sustantivo (m.)", ja: "男性名詞", fr: "Nom (m.)", ko: "남성 명사" },
        meaning: { zh: "周末", en: "The weekend", es: "El fin de semana", ja: "週末", fr: "Le week-end", ko: "주말" },
        exPt: "O que você vai fazer no fim de semana?",
        exTr: { zh: "你周末打算做什么？", en: "What are you going to do this weekend?", es: "¿Qué vas a hacer el fin de semana?", ja: "週末は何をする予定ですか？", fr: "Que vas-tu faire ce week-end ?", ko: "주말에 뭐 할 예정이에요?" },
      },
      {
        pt: "A padaria",
        phonetic: "[a pa.daˈɾi.ɐ]",
        pos: { zh: "阴性名词", en: "Noun (f.)", es: "Sustantivo (f.)", ja: "女性名詞", fr: "Nom (f.)", ko: "여성 명사" },
        meaning: { zh: "面包房（巴西/葡萄牙每日早餐圣地）", en: "Bakery & café", es: "Panadería", ja: "パン屋（朝食カフェ）", fr: "Boulangerie", ko: "빵집 / 베이커리" },
        exPt: "Vou à padaria comprar pão fresco.",
        exTr: { zh: "我去面包店买新鲜面包。", en: "I'm going to the bakery to buy fresh bread.", es: "Voy a la panadería a comprar pan fresco.", ja: "焼きたてのパンを買いにパン屋へ行きます。", fr: "Je vais à la boulangerie acheter du pain frais.", ko: "신선한 빵을 사러 빵집에 가요." },
      },
      {
        pt: "Com certeza",
        phonetic: "[kõ seʁˈte.zɐ]",
        pos: { zh: "高频口语", en: "Expression", es: "Expresión", ja: "口語表現", fr: "Expression", ko: "회화 표현" },
        meaning: { zh: "当然！肯定没问题！", en: "For sure / Definitely!", es: "¡Por supuesto / Con certeza!", ja: "もちろん！確かに！", fr: "Bien sûr / Certainement !", ko: "물론이죠! 확실히!" },
        exPt: "Você vem à festa? — Com certeza!",
        exTr: { zh: "你来参加聚会吗？— 当然来！", en: "Are you coming to the party? — Definitely!", es: "¿Vienes a la fiesta? — ¡Por supuesto!", ja: "パーティーに来る？— もちろん！", fr: "Tu viens à la fête ? — Bien sûr !", ko: "파티에 올 거지? — 물론이지!" },
      },
    ],
    business: [
      {
        pt: "A reunião",
        phonetic: "[a ʁe.u.niˈɐ̃w]",
        pos: { zh: "阴性名词", en: "Noun (f.)", es: "Sustantivo (f.)", ja: "女性名詞", fr: "Nom (f.)", ko: "여성 명사" },
        meaning: { zh: "会议", en: "Meeting", es: "Reunión", ja: "会議・ミーティング", fr: "Réunion", ko: "회의" },
        exPt: "A reunião começa às dez horas.",
        exTr: { zh: "会议十点整开始。", en: "The meeting starts at ten o'clock.", es: "La reunión empieza a las diez.", ja: "会議は10時に始まります。", fr: "La réunion commence à dix heures.", ko: "회의는 10시에 시작합니다." },
      },
      {
        pt: "O prazo",
        phonetic: "[u ˈpɾa.zu]",
        pos: { zh: "阳性名词", en: "Noun (m.)", es: "Sustantivo (m.)", ja: "男性名詞", fr: "Nom (m.)", ko: "남성 명사" },
        meaning: { zh: "截止日期、期限", en: "Deadline / timeframe", es: "Plazo / fecha límite", ja: "締め切り・期限", fr: "Délai / échéance", ko: "마감 기한" },
        exPt: "Qual é o prazo deste projeto?",
        exTr: { zh: "这个项目的截止日期是什么时候？", en: "What is the deadline for this project?", es: "¿Cuál es el plazo de este proyecto?", ja: "このプロジェクトの締め切りはいつですか？", fr: "Quelle est l'échéance de ce projet ?", ko: "이 프로젝트 마감일이 언제인가요?" },
      },
      {
        pt: "Enviar",
        phonetic: "[ẽ.viˈaʁ]",
        pos: { zh: "动词 (-ar)", en: "Verb (-ar)", es: "Verbo (-ar)", ja: "動詞 (-ar)", fr: "Verbe (-ar)", ko: "동사 (-ar)" },
        meaning: { zh: "发送（邮件、报告等）", en: "To send (email, file)", es: "Enviar", ja: "送る・送信する", fr: "Envoyer", ko: "보내다 / 발송하다" },
        exPt: "Vou enviar o relatório hoje à tarde.",
        exTr: { zh: "我今天下午会把报告发过去。", en: "I will send the report this afternoon.", es: "Enviaré el informe hoy por la tarde.", ja: "今日の午後にレポートを送ります。", fr: "J'enverrai le rapport cet après-midi.", ko: "오늘 오후에 보고서를 보내겠습니다." },
      },
      {
        pt: "A equipe / A equipa",
        phonetic: "[eˈki.pi / iˈki.pɐ]",
        pos: { zh: "阴性名词", en: "Noun (f.)", es: "Sustantivo (f.)", ja: "女性名詞", fr: "Nom (f.)", ko: "여성 명사" },
        meaning: { zh: "团队（巴西拼作 equipe，葡萄牙拼作 equipa）", en: "Team (BR: equipe / PT: equipa)", es: "Equipo (BR: equipe / PT: equipa)", ja: "チーム（BR: equipe / PT: equipa）", fr: "Équipe", ko: "팀" },
        exPt: "Nossa equipe trabalha muito bem junta.",
        exTr: { zh: "我们团队配合得非常默契。", en: "Our team works very well together.", es: "Nuestro equipo trabaja muy bien unido.", ja: "私たちのチームはとても連携が良いです。", fr: "Notre équipe travaille très bien ensemble.", ko: "우리 팀은 호흡이 아주 잘 맞아요." },
      },
    ],
    academic: [
      {
        pt: "Aprender",
        phonetic: "[a.pɾẽˈdeʁ]",
        pos: { zh: "动词 (-er)", en: "Verb (-er)", es: "Verbo (-er)", ja: "動詞 (-er)", fr: "Verbe (-er)", ko: "동사 (-er)" },
        meaning: { zh: "学习、学会", en: "To learn", es: "Aprender", ja: "学ぶ・習得する", fr: "Apprendre", ko: "배우다" },
        exPt: "Gosto de aprender novas línguas.",
        exTr: { zh: "我喜欢学习新语言。", en: "I like learning new languages.", es: "Me gusta aprender nuevos idiomas.", ja: "新しい言語を学ぶのが好きです。", fr: "J'aime apprendre de nouvelles langues.", ko: "새로운 언어를 배우는 걸 좋아해요." },
      },
      {
        pt: "A dúvida",
        phonetic: "[a ˈdu.vi.dɐ]",
        pos: { zh: "阴性名词", en: "Noun (f.)", es: "Sustantivo (f.)", ja: "女性名詞", fr: "Nom (f.)", ko: "여성 명사" },
        meaning: { zh: "疑问、困惑（常搭配 tirar uma dúvida）", en: "Doubt / question", es: "Duda", ja: "疑問・質問", fr: "Doute / question", ko: "의문 / 질문" },
        exPt: "Professor, tenho uma dúvida sobre este texto.",
        exTr: { zh: "老师，我对这篇课文有个疑问。", en: "Professor, I have a question about this text.", es: "Profesor, tengo una duda sobre este texto.", ja: "先生、この文章について質問があります。", fr: "Professeur, j'ai une question sur ce texte.", ko: "선생님, 이 지문에 대해 질문이 있어요." },
      },
      {
        pt: "O resumo",
        phonetic: "[u ʁeˈzu.mu]",
        pos: { zh: "阳性名词", en: "Noun (m.)", es: "Sustantivo (m.)", ja: "男性名詞", fr: "Nom (m.)", ko: "남성 명사" },
        meaning: { zh: "摘要、总结", en: "Summary", es: "Resumen", ja: "要約・まとめ", fr: "Résumé", ko: "요약" },
        exPt: "Escrevi um resumo curto da aula.",
        exTr: { zh: "我写了一份简短的课堂总结。", en: "I wrote a short summary of the class.", es: "Escribí un resumen corto de la clase.", ja: "授業の短いまとめを書きました。", fr: "J'ai écrit un court résumé du cours.", ko: "수업의 짧은 요약을 작성했어요." },
      },
      {
        pt: "Entender",
        phonetic: "[ẽ.tẽˈdeʁ]",
        pos: { zh: "动词 (-er)", en: "Verb (-er)", es: "Verbo (-er)", ja: "動詞 (-er)", fr: "Verbe (-er)", ko: "동사 (-er)" },
        meaning: { zh: "理解、听懂", en: "To understand", es: "Entender / comprender", ja: "理解する・わかる", fr: "Comprendre", ko: "이해하다" },
        exPt: "Agora eu entendo a diferença!",
        exTr: { zh: "现在我明白区别了！", en: "Now I understand the difference!", es: "¡Ahora entiendo la diferencia!", ja: "今その違いがわかりました！", fr: "Maintenant je comprends la différence !", ko: "이제 차이를 이해했어요!" },
      },
    ],
    culture: [
      {
        pt: "O azulejo",
        phonetic: "[a.zuˈle.ʒu]",
        pos: { zh: "阳性名词", en: "Noun (m.)", es: "Sustantivo (m.)", ja: "男性名詞", fr: "Nom (m.)", ko: "남성 명사" },
        meaning: { zh: "葡式彩绘瓷砖（里斯本与波尔图标志）", en: "Traditional Portuguese painted tile", es: "Azulejo tradicional portugués", ja: "アズレージョ（ポルトガル伝統タイル）", fr: "Azulejo (carreau de faïence)", ko: "아줄레주 (포르투갈 전통 타일)" },
        exPt: "Lisboa tem prédios cheios de azulejos azuis.",
        exTr: { zh: "里斯本有很多贴满蓝色瓷砖的建筑。", en: "Lisbon has buildings covered in blue tiles.", es: "Lisboa tiene edificios llenos de azulejos azules.", ja: "リスボンには青いアズレージョで飾られた建物が多いです。", fr: "Lisbonne possède des façades ornées d'azulejos bleus.", ko: "리스본에는 파란 아줄레주로 꾸며진 건물이 많아요." },
      },
      {
        pt: "A música",
        phonetic: "[a ˈmu.zi.kɐ]",
        pos: { zh: "阴性名词", en: "Noun (f.)", es: "Sustantivo (f.)", ja: "女性名詞", fr: "Nom (f.)", ko: "여성 명사" },
        meaning: { zh: "音乐；一首歌", en: "Music / song", es: "Música / canción", ja: "音楽・曲", fr: "Musique / chanson", ko: "음악 / 노래" },
        exPt: "Essa música de Bossa Nova é muito calma.",
        exTr: { zh: "这首波萨诺瓦乐曲非常舒缓。", en: "This Bossa Nova song is very soothing.", es: "Esta canción de Bossa Nova es muy tranquila.", ja: "このボサノヴァの曲はとても穏やかです。", fr: "Cette chanson de Bossa Nova est très apaisante.", ko: "이 보사노바 노래는 정말 잔잔해요." },
      },
      {
        pt: "O pastel de nata",
        phonetic: "[pasˈtɛw dʒi ˈna.tɐ]",
        pos: { zh: "美食名词", en: "Pastry (m.)", es: "Dulce (m.)", ja: "スイーツ", fr: "Pâtisserie (m.)", ko: "디저트" },
        meaning: { zh: "葡式蛋挞（葡萄牙经典甜点）", en: "Portuguese custard tart", es: "Pastel de nata portugués", ja: "パステル・デ・ナタ（エッグタルト）", fr: "Pastel de nata (flan portugais)", ko: "파스텔 드 나타 (포르투갈 에그타르트)" },
        exPt: "O pastel de nata quentinho com canela é delicioso!",
        exTr: { zh: "热乎乎撒着肉桂粉的葡式蛋挞太美味了！", en: "Warm pastel de nata with cinnamon is delicious!", es: "¡El pastel de nata calentito con canela es delicioso!", ja: "シナモンをかけた温かいパステル・デ・ナタは絶品です！", fr: "Un pastel de nata tiède à la cannelle est délicieux !", ko: "시나몬을 뿌린 따뜻한 에그타르트는 정말 맛있어요!" },
      },
      {
        pt: "Alegria",
        phonetic: "[a.leˈɡɾi.ɐ]",
        pos: { zh: "阴性名词", en: "Noun (f.)", es: "Sustantivo (f.)", ja: "女性名詞", fr: "Nom (f.)", ko: "여성 명사" },
        meaning: { zh: "喜悦、欢快", en: "Joy / cheerfulness", es: "Alegría", ja: "喜び・明るさ", fr: "Joie / allégresse", ko: "기쁨 / 즐거움" },
        exPt: "O carnaval traz muita alegria às ruas.",
        exTr: { zh: "狂欢节给街头带来满满的欢乐。", en: "Carnival brings so much joy to the streets.", es: "El carnaval trae mucha alegría a las calles.", ja: "カーニバルは街にたくさんの喜びをもたらします。", fr: "Le carnaval apporte beaucoup de joie dans les rues.", ko: "카니발은 거리에 큰 기쁨을 가져다줘요." },
      },
    ],
  };

  // -------------------------------------------------------
  // 4. Grammar Micro-Lessons (A0, A1, A2, B1)
  // -------------------------------------------------------
  LusoFlow.GRAMMAR_LESSONS = {
    A0: {
      title: {
        zh: "名词阴阳性与冠词 (o / a, um / uma)",
        en: "Noun Gender & Articles (o / a, um / uma)",
        es: "Género y artículos (o / a, um / uma)",
        ja: "名詞の性と冠詞 (o / a, um / uma)",
        fr: "Genre des noms et articles (o / a, um / uma)",
        ko: "명사의 성과 관사 (o / a, um / uma)",
      },
      summary: {
        zh: "在葡萄牙语中，每个名词都有阳性（Masculino）或阴性（Feminino）。最实用的入门规律：以 -o 结尾的名词大多是阳性，搭配 o（这个）/ um（一个）；以 -a 结尾的名词大多是阴性，搭配 a / uma。复数只需在词尾加 -s！",
        en: "Every Portuguese noun is masculine or feminine. Your golden starter rule: nouns ending in -o are usually masculine (o / um), and nouns ending in -a are usually feminine (a / uma). Add -s to make them plural!",
        es: "Cada sustantivo portugués es masculino o femenino. Regla clave: los terminados en -o suelen ser masculinos (o / um) y los en -a femeninos (a / uma). ¡Para el plural basta añadir -s!",
        ja: "ポルトガル語の名詞にはすべて男性・女性があります。基本ルールは -o で終われば男性（o / um）、-a で終われば女性（a / uma）。複数形は語尾に -s をつけます！",
        fr: "Chaque nom portugais est masculin ou féminin. Règle d'or : les noms en -o sont généralement masculins (o / um), et ceux en -a féminins (a / uma). Ajoutez -s au pluriel !",
        ko: "포르투갈어 명사는 모두 남성 또는 여성입니다. 핵심 규칙: -o로 끝나면 대부분 남성(o / um), -a로 끝나면 대부분 여성(a / uma)이며 복수는 -s를 붙입니다!",
      },
      goalTip: {
        travel: { zh: "点餐时超管用：um café（阳性）、uma água（阴性）、a conta（账单）。", en: "Super useful for ordering: um café (m.), uma água (f.), a conta (f.).", es: "Útil al pedir: um café (m.), uma água (f.), a conta (f.).", ja: "注文に必須：um café（男性）、uma água（女性）、a conta（お会計）。", fr: "Très utile au café : um café (m.), uma água (f.), a conta (f.).", ko: "주문할 때 필수: um café(남성), uma água(여성), a conta(계산서)." },
        daily: { zh: "日常高频词：o amigo（男性朋友）、a amiga（女性朋友）、a casa（家）。", en: "Everyday essentials: o amigo, a amiga, a casa (the house).", es: "Muy comunes: o amigo, a amiga, a casa.", ja: "日常の基本：o amigo（男友達）、a amiga（女友達）、a casa（家）。", fr: "Au quotidien : o amigo, a amiga, a casa.", ko: "일상 필수어: o amigo, a amiga, a casa(집)." },
        business: { zh: "职场常见词：o trabalho（工作）、a empresa（公司）、o projeto（项目）。", en: "Workplace staples: o trabalho (work), a empresa (company), o projeto.", es: "En la oficina: o trabalho, a empresa, o projeto.", ja: "ビジネス基本：o trabalho（仕事）、a empresa（会社）、o projeto。", fr: "Au bureau : o trabalho, a empresa, o projeto.", ko: "업무 기본: o trabalho(일), a empresa(회사), o projeto." },
        academic: { zh: "学习必备词：o livro（书）、a aula（课）、o dicionário（词典）。", en: "Study basics: o livro (book), a aula (class), o dicionário.", es: "Para estudiar: o livro, a aula, o dicionário.", ja: "学習の基本：o livro（本）、a aula（授業）、o dicionário。", fr: "Pour étudier : o livro, a aula, o dicionário.", ko: "학습 기본: o livro(책), a aula(수업), o dicionário." },
        culture: { zh: "文化美食词：a música（音乐）、o filme（电影）、o azulejo（瓷砖）。", en: "Culture words: a música (music), o filme (movie), o azulejo.", es: "En cultura: a música, o filme, o azulejo.", ja: "文化単語：a música（音楽）、o filme（映画）、o azulejo。", fr: "En culture : a música, o filme, o azulejo.", ko: "문화 단어: a música(음악), o filme(영화), o azulejo." },
      },
      tableHeaders: {
        zh: ["类别", "阳性 (Masculino)", "阴性 (Feminino)"],
        en: ["Type", "Masculine", "Feminine"],
        es: ["Tipo", "Masculino", "Femenino"],
        ja: ["種類", "男性 (Masculino)", "女性 (Feminino)"],
        fr: ["Type", "Masculin", "Féminin"],
        ko: ["구분", "남성 (Masculino)", "여성 (Feminino)"],
      },
      tableRows: [
        [
          { zh: "定冠词 (the)", en: "Definite (the)", es: "Definido", ja: "定冠詞 (the)", fr: "Défini", ko: "정관사 (the)" },
          "o (单) / os (复) → o livro",
          "a (单) / as (复) → a casa",
        ],
        [
          { zh: "不定冠词 (a/some)", en: "Indefinite (a)", es: "Indefinido", ja: "不定冠詞 (a)", fr: "Indéfini", ko: "부정관사 (a)" },
          "um (单) / uns (复) → um café",
          "uma (单) / umas (复) → uma mesa",
        ],
      ],
      examples: [
        { pt: "Eu quero um café e uma água.", tr: { zh: "我想要一杯咖啡和一杯水。", en: "I want a coffee and a water.", es: "Quiero un café y un agua.", ja: "コーヒー1杯と水1杯をください。", fr: "Je veux un café et une eau.", ko: "커피 한 잔과 물 한 잔 주세요." } },
        { pt: "O hotel é bonito e a praia é perto.", tr: { zh: "酒店很漂亮，海滩也很近。", en: "The hotel is nice and the beach is nearby.", es: "El hotel es bonito y la playa está cerca.", ja: "ホテルは素敵で、ビーチも近いです。", fr: "L'hôtel est joli et la plage est proche.", ko: "호텔은 예쁘고 해변은 가까워요." } },
      ],
      drills: [
        {
          sentence: "Eu tenho ___ livro de português.",
          options: ["um", "uma", "as"],
          correct: 0,
          explain: { zh: "livro 以 -o 结尾，是阳性单数，用 um。", en: "'livro' ends in -o (masculine singular), so use 'um'.", es: "'livro' es masculino singular: usa 'um'.", ja: "livro は男性単数なので um を使います。", fr: "« livro » est masculin singulier : « um ».", ko: "livro는 남성 단수이므로 um을 씁니다." },
        },
        {
          sentence: "___ música brasileira é incrível!",
          options: ["O", "A", "Os"],
          correct: 1,
          explain: { zh: "música 以 -a 结尾，是阴性单数，定冠词用 A。", en: "'música' is feminine singular, so use 'A'.", es: "'música' es femenino singular: usa 'A'.", ja: "música は女性単数なので定冠詞 A を使います。", fr: "« música » est féminin singulier : « A ».", ko: "música는 여성 단수이므로 정관사 A를 씁니다." },
        },
        {
          sentence: "Quero ___ mesas para quatro pessoas.",
          options: ["uma", "duas", "um"],
          correct: 1,
          explain: { zh: "mesas 是阴性复数（两张桌子），所以用阴性数词 duas！", en: "'mesas' is feminine plural, so 'two' becomes feminine 'duas'!", es: "'mesas' es femenino plural, así que 'dos' es 'duas'.", ja: "mesas は女性複数なので「2」も女性形の duas になります！", fr: "« mesas » est féminin pluriel, donc « deux » devient « duas » !", ko: "mesas가 여성 복수이므로 숫자 2도 여성형 duas를 씁니다!" },
        },
      ],
    },

    A1: {
      title: {
        zh: "Ser vs. Estar 与 -ar 动词现在时",
        en: "Ser vs. Estar & Regular -ar Verbs",
        es: "Ser vs. Estar y verbos regulares en -ar",
        ja: "Ser / Estar の使い分けと -ar 動詞現在形",
        fr: "Ser vs. Estar et verbes réguliers en -ar",
        ko: "Ser vs. Estar 및 -ar 동사 현재형",
      },
      summary: {
        zh: "葡语有两个“是”：ser 描述持久身份、国籍、职业与本质（Eu sou chinês）；estar 描述此刻的情绪、状态或临时位置（Eu estou feliz / O café está quente）。另外，80% 的常用动词以 -ar 结尾（如 falar, morar），去掉 -ar 加 -o / -a / -amos / -am 就能造出海量句子！",
        en: "Portuguese splits 'to be' into two verbs: SER for permanent identity, nationality, and profession (Eu sou...); ESTAR for moods, temporary states, and current locations (Eu estou...). Meanwhile, regular -ar verbs like 'falar' follow one clean pattern: -o, -a, -amos, -am.",
        es: "El portugués distingue SER (identidad, origen, profesión) y ESTAR (estados temporales, ánimo, ubicación momentánea). Los verbos en -ar como 'falar' siguen las terminaciones -o, -a, -amos, -am.",
        ja: "英語の be 動詞は2つに分かれます：本質・出身・職業には SER、一時的な気分や状態には ESTAR。また、頻出の -ar 動詞（falar, morar）は語尾を -o / -a / -amos / -am に変えるだけで活用できます。",
        fr: "Le portugais distingue SER (identité, origine, métier) et ESTAR (état temporaire, humeur). Les verbes réguliers en -ar comme « falar » suivent le modèle -o, -a, -amos, -am.",
        ko: "포르투갈어는 '이다/있다'를 둘로 나눕니다: 변하지 않는 정체성·출신은 SER, 일시적 상태·기분은 ESTAR! 또한 -ar 동사(falar, morar)는 -o / -a / -amos / -am 어미만 붙이면 됩니다.",
      },
      goalTip: {
        travel: { zh: "旅行口诀：问建筑/景点的永久位置常用 fica（Onde fica o museu?），说自己此刻在哪用 estou（Estou no hotel）。", en: "Travel tip: use 'fica' for fixed landmarks and 'estou' for where you are right now!", es: "En viajes: usa 'fica' para lugares fijos y 'estou' para dónde estás ahora.", ja: "旅行のコツ：建物の位置には fica、今自分がいる場所には estou を使います。", fr: "En voyage : « fica » pour un lieu fixe, « estou » pour où vous êtes maintenant.", ko: "여행 팁: 건물 위치는 fica, 지금 내가 있는 곳은 estou!" },
        daily: { zh: "聊天开场万能句：Eu estou bem!（我很好）和 Eu moro em...（我住在……）。", en: "Conversation staples: Eu estou bem! and Eu moro em...", es: "Básicos diarios: Eu estou bem! y Eu moro em...", ja: "日常会話の定番：Eu estou bem!（元気です）、Eu moro em...（〜に住んでいます）。", fr: "Classiques du quotidien : Eu estou bem ! et Eu moro em...", ko: "일상 필수 문장: Eu estou bem! / Eu moro em..." },
        business: { zh: "介绍职业用 ser：Eu sou engenheiro / designer；谈团队合作：Nós trabalhamos juntos.", en: "For work: use 'ser' for roles (Eu sou gerente) and -ar verbs like 'trabalhar'.", es: "En el trabajo: usa 'ser' para tu cargo y verbos en -ar como 'trabalhar'.", ja: "仕事では職業に ser（Eu sou...）、働くは trabalhar を使います。", fr: "Au travail : « ser » pour votre métier et le verbe « trabalhar ».", ko: "직업 소개는 ser(Eu sou...), 일하다는 trabalhar를 활용하세요." },
        academic: { zh: "学习高频动词 estudar（学习）和 falar（说）都是规则 -ar 动词：Eu estudo português!", en: "'estudar' (to study) and 'falar' are both regular -ar verbs: Eu estudo português!", es: "'estudar' y 'falar' son verbos regulares en -ar: Eu estudo português.", ja: "estudar（勉強する）も falar も規則 -ar 動詞です：Eu estudo português!", fr: "« estudar » et « falar » sont des verbes réguliers en -ar.", ko: "estudar(공부하다)와 falar 모두 규칙 -ar 동사입니다!" },
        culture: { zh: "赞美艺术和美食用 ser：A música é linda! 表达食物此刻刚出炉很烫用 estar：Está quentinho!", en: "Praise art with 'ser' (A música é linda!) and fresh hot food with 'estar' (Está quente!).", es: "Elogia el arte con 'ser' y la comida recién hecha con 'estar'.", ja: "音楽の美しさには ser、料理が今熱いことには estar を使います。", fr: "« Ser » pour la beauté d'une chanson, « estar » pour un plat tout chaud.", ko: "음악 칭찬은 ser, 방금 나온 따뜻한 음식은 estar!" },
      },
      tableHeaders: {
        zh: ["人称", "SER (本质)", "ESTAR (状态)", "FALAR (说)"],
        en: ["Pronoun", "SER (permanent)", "ESTAR (state)", "FALAR (speak)"],
        es: ["Pronombre", "SER", "ESTAR", "FALAR"],
        ja: ["主語", "SER (本質)", "ESTAR (状態)", "FALAR (話す)"],
        fr: ["Pronom", "SER", "ESTAR", "FALAR"],
        ko: ["주어", "SER (본질)", "ESTAR (상태)", "FALAR (말하다)"],
      },
      tableRows: [
        ["Eu (我 / I)", "sou", "estou", "falo"],
        ["Você / Ele / Ela", "é", "está", "fala"],
        ["Nós (我们 / We)", "somos", "estamos", "falamos"],
        ["Vocês / Eles / Elas", "são", "estão", "falam"],
      ],
      examples: [
        { pt: "Eu sou estudante e estou muito animado hoje.", tr: { zh: "我是学生，今天我非常开心。", en: "I am a student and I am very excited today.", es: "Soy estudiante y estoy muy entusiasmado hoy.", ja: "私は学生で、今日はとてもわくわくしています。", fr: "Je suis étudiant(e) et je suis très enthousiaste aujourd'hui.", ko: "저는 학생이고 오늘 기분이 아주 좋아요." } },
        { pt: "Eles moram em Lisboa e falam português.", tr: { zh: "他们住在里斯本，说葡萄牙语。", en: "They live in Lisbon and speak Portuguese.", es: "Ellos viven en Lisboa y hablan portugués.", ja: "彼らはリスボンに住んでいて、ポルトガル語を話します。", fr: "Ils habitent à Lisbonne et parlent portugais.", ko: "그들은 리스본에 살고 포르투갈어를 말해요." } },
      ],
      drills: [
        {
          sentence: "Hoje eu ___ cansado, mas amanhã vou descansar.",
          options: ["sou", "estou", "somos"],
          correct: 1,
          explain: { zh: "“今天累了”属于暂时状态，所以用 estar → estou。", en: "Feeling tired today is a temporary state, so use 'estou'.", es: "Estar cansado hoy es un estado temporal: 'estou'.", ja: "今日疲れているのは一時的な状態なので estou を使います。", fr: "Être fatigué aujourd'hui est temporaire : « estou ».", ko: "오늘 피곤한 것은 일시적 상태이므로 estou를 씁니다." },
        },
        {
          sentence: "Você ___ português muito bem!",
          options: ["falo", "fala", "falamos"],
          correct: 1,
          explain: { zh: "主语 você 对应的 -ar 动词词尾是 -a → você fala。", en: "'você' takes the third-person singular ending -a: você fala.", es: "Con 'você' la terminación es -a: você fala.", ja: "você は3人称単数と同じ -a 活用です：você fala。", fr: "Avec « você », on utilise la terminaison -a : você fala.", ko: "você는 3인칭 단수 어미 -a를 씁니다: você fala." },
        },
        {
          sentence: "Nós ___ no centro da cidade.",
          options: ["moramos", "mora", "moram"],
          correct: 0,
          explain: { zh: "nós（我们）对应的词尾是 -amos → nós moramos。", en: "For 'nós', regular -ar verbs end in -amos: nós moramos.", es: "Para 'nós' la terminación es -amos: nós moramos.", ja: "nós の活用は -amos：nós moramos です。", fr: "Avec « nós », la terminaison est -amos : nós moramos.", ko: "nós의 어미는 -amos입니다: nós moramos." },
        },
      ],
    },

    A2: {
      title: {
        zh: "介词缩合 (no/na, do/da) 与简单过去时",
        en: "Preposition Contractions & Simple Past (Pretérito Perfeito)",
        es: "Contracciones (no/na, do/da) y Pretérito Perfeito",
        ja: "前置詞の縮合 (no/na, do/da) と完全過去形",
        fr: "Contractions (no/na, do/da) et passé simple",
        ko: "전치사 축약 (no/na, do/da) 및 단순 과거형",
      },
      summary: {
        zh: "想让葡语听起来地道，必须掌握两大核心：① 介词 em（在）和 de（的/从）遇到冠词 o/a 必须缩合成 no/na 和 do/da（绝不说 em o 或 de a）；② 讲述过去已完成的动作使用简单过去时（如 falar → falei, falou, falamos, falaram）。",
        en: "Two essentials make your Portuguese sound instantly natural: (1) Always contract 'em' and 'de' with articles (em+o=no, em+a=na, de+o=do, de+a=da); (2) Use Pretérito Perfeito for completed past events (-ei, -ou, -amos, -aram for -ar verbs).",
        es: "Dos claves para sonar natural: (1) contrae siempre 'em' y 'de' con artículos (no/na, do/da); (2) usa el Pretérito Perfeito para hechos pasados concluidos (falei, falou, falamos, falaram).",
        ja: "自然なポルトガル語の鍵は2つ：① 前置詞 em / de と冠詞 o / a は必ず縮合（no/na、do/da）させる；② 完了した過去の出来事には完全過去形（falei / falou / falamos / falaram）を使います。",
        fr: "Deux clés pour parler naturellement : (1) contractez toujours « em » et « de » avec l'article (no/na, do/da) ; (2) utilisez le Pretérito Perfeito pour les actions passées achevées.",
        ko: "자연스러운 포르투갈어의 두 가지 핵심: ① em/de와 관사 o/a는 반드시 no/na, do/da로 축약합니다. ② 과거에 완료된 일은 단순 과거형(falei, falou, falamos, falaram)을 씁니다.",
      },
      goalTip: {
        travel: { zh: "聊旅途经历超高频：Cheguei no aeroporto（我到了机场）、Gostei muito da cidade（我很喜欢这座城市）。", en: "Tell travel stories easily: Cheguei no aeroporto, Gostei muito da cidade!", es: "Cuenta tu viaje: Cheguei no aeroporto, Gostei muito da cidade.", ja: "旅の思い出に：Cheguei no aeroporto、Gostei muito da cidade!", fr: "Racontez vos voyages : Cheguei no aeroporto, Gostei muito da cidade.", ko: "여행 후기에 딱: Cheguei no aeroporto, Gostei muito da cidade!" },
        daily: { zh: "分享昨天做了什么：Ontem jantei na casa de um amigo（昨天我在朋友家吃了晚饭）。", en: "Share your day: Ontem jantei na casa de um amigo.", es: "Comparte tu día: Ontem jantei na casa de um amigo.", ja: "昨日の出来事：Ontem jantei na casa de um amigo.", fr: "Racontez votre journée : Ontem jantei na casa de um amigo.", ko: "어제 일 공유하기: Ontem jantei na casa de um amigo." },
        business: { zh: "汇报进度必备：Enviei o relatório na segunda（我周一发了报告）、Falei com o cliente do Porto.", en: "Work updates: Enviei o relatório na segunda, Falei com o cliente.", es: "En el trabajo: Enviei o relatório na segunda, Falei com o cliente.", ja: "業務報告に：Enviei o relatório na segunda（月曜にレポートを送りました）。", fr: "Au bureau : Enviei o relatório na segunda, Falei com o cliente.", ko: "업무 보고 필수: Enviei o relatório na segunda." },
        academic: { zh: "写作与考试常考考点：de + a = da, em + os = nos，务必检查冠词阴阳性！", en: "Exam favorite: always double-check noun gender before contracting (do/da/dos/das).", es: "Clave de examen: revisa siempre el género antes de contraer (do/da/no/na).", ja: "試験頻出ポイント：縮合する前に名詞の性・数（do/da/dos/das）を確認！", fr: "Point clé d'examen : vérifiez toujours le genre avant la contraction.", ko: "시험 단골 출제: 축약 전에 명사의 성·수(do/da/no/na)를 꼭 확인하세요!" },
        culture: { zh: "推荐电影音乐：Adorei a música do filme!（我超爱这部电影的配乐！）", en: "Talk about favorites: Adorei a música do filme!", es: "Habla de cultura: Adorei a música do filme!", ja: "感想を伝える：Adorei a música do filme!（その映画の音楽が大好きだった！）", fr: "Partagez vos coups de cœur : Adorei a música do filme !", ko: "감상 나누기: Adorei a música do filme!" },
      },
      tableHeaders: {
        zh: ["组合", "缩合结果", "例句"],
        en: ["Combination", "Contraction", "Example"],
        es: ["Combinación", "Contracción", "Ejemplo"],
        ja: ["組み合わせ", "縮合形", "例文"],
        fr: ["Combinaison", "Contraction", "Exemple"],
        ko: ["조합", "축약형", "예문"],
      },
      tableRows: [
        ["em + o / a", "no / na", "no trabalho · na praia"],
        ["de + o / a", "do / da", "do Brasil · da cidade"],
        ["Falar (过去时)", "falei / falou / falamos / falaram", "Ontem eu falei com ela."],
      ],
      examples: [
        { pt: "No sábado passado, nós visitamos o museu da cidade.", tr: { zh: "上周六我们参观了城市博物馆。", en: "Last Saturday, we visited the city museum.", es: "El sábado pasado visitamos el museo de la ciudad.", ja: "先週の土曜日、私たちは市立博物館を訪れました。", fr: "Samedi dernier, nous avons visité le musée de la ville.", ko: "지난 토요일에 우리는 시립 박물관을 방문했어요." } },
        { pt: "Eu comprei um presente na loja do centro.", tr: { zh: "我在市中心的商店买了一份礼物。", en: "I bought a gift at the downtown shop.", es: "Compré un regalo en la tienda del centro.", ja: "中心街の店でプレゼントを買いました。", fr: "J'ai acheté un cadeau dans la boutique du centre.", ko: "시내 중심가 가게에서 선물을 샀어요." } },
      ],
      drills: [
        {
          sentence: "Ontem eu ___ (comprar) café ___ padaria.",
          options: ["comprei / na", "compro / em a", "comprou / no"],
          correct: 0,
          explain: { zh: "eu 对应简单过去时 comprei；padaria 是阴性，em + a = na。", en: "Past tense for 'eu' is 'comprei'; 'padaria' is feminine, so em + a = 'na'.", es: "Pasado de 'eu': comprei; 'padaria' es femenino: em + a = na.", ja: "eu の過去形は comprei、女性名詞 padaria なので em + a = na。", fr: "Passé avec « eu » : comprei ; em + a = na devant « padaria ».", ko: "eu의 과거형은 comprei, padaria는 여성이므로 em + a = na." },
        },
        {
          sentence: "Ela gosta muito ___ música ___ Brasil.",
          options: ["de / de", "da / do", "na / no"],
          correct: 1,
          explain: { zh: "gostar de + a música = da música；de + o Brasil = do Brasil。", en: "gostar de + a música = 'da música'; de + o Brasil = 'do Brasil'.", es: "de + a música = da música; de + o Brasil = do Brasil.", ja: "de + a = da、de + o = do（Brasil は男性冠詞をとります）。", fr: "de + a = da ; de + o = do (o Brasil).", ko: "de + a = da, de + o = do(o Brasil)." },
        },
        {
          sentence: "Na semana passada, eles ___ (viajar) para o Porto.",
          options: ["viajam", "viajaram", "viajou"],
          correct: 1,
          explain: { zh: "eles 对应的 -ar 动词简单过去时词尾是 -aram → viajaram。", en: "For 'eles', the simple past -ar ending is -aram: viajaram.", es: "Para 'eles' en pasado simple: viajaram.", ja: "eles の完全過去語尾は -aram：viajaram です。", fr: "Pour « eles » au passé simple : viajaram.", ko: "eles의 단순 과거 어미는 -aram입니다: viajaram." },
        },
      ],
    },

    B1: {
      title: {
        zh: "过去时态对比 (Perfeito vs. Imperfeito) 与虚拟式入门",
        en: "Past Tenses (Perfeito vs. Imperfeito) & Intro to Subjunctive",
        es: "Perfeito vs. Imperfeito e introducción al subjuntivo",
        ja: "2つの過去時制の使い分けと接続法現在入門",
        fr: "Passé simple vs imparfait et bases du subjonctif",
        ko: "과거 시제 비교 (완료 vs 불완료) 및 접속법 입문",
      },
      summary: {
        zh: "迈入中级葡语的两把钥匙：① 讲故事时，用未完成过去时（Imperfeito: falava, era, estava）铺陈背景或过去习惯，用简单过去时（Perfeito: falou, chegou）推进具体事件；② 在表达希望、建议或让步（Espero que..., Embora...）时使用现在虚拟式（词尾互换：-ar → -e，-er/-ir → -a）。",
        en: "Two hallmarks of intermediate fluency: (1) Pair Imperfeito (background scenes & past habits: 'chovia', 'eu morava') with Perfeito (sudden completed events: 'chegou'); (2) Trigger Present Subjunctive after wishes/doubt ('Espero que...', 'Embora...') by flipping verb vowels (-ar → -e, -er/-ir → -a).",
        es: "Dos claves del nivel intermedio: (1) combina Imperfeito (fondo y hábitos: chovia, morava) con Perfeito (acción puntual: chegou); (2) tras 'Espero que' o 'Embora' usa el subjuntivo presente (-ar → -e, -er/-ir → -a).",
        ja: "中級への2つの鍵：① 背景や過去の習慣には不完全過去（Imperfeito: chovia, morava）、起きた出来事には完全過去（Perfeito: chegou）；② Espero que や Embora の後は接続法現在（-ar → -e、-er/-ir → -a に母音を反転）を使います。",
        fr: "Deux piliers du niveau B1 : (1) associer l'imparfait (décor, habitude) et le passé simple (événement précis) ; (2) utiliser le subjonctif présent après « Espero que » ou « Embora » (-ar → -e, -er/-ir → -a).",
        ko: "중급 도약의 두 열쇠: ① 배경·습관은 불완료과거(Imperfeito), 구체적 사건은 완료과거(Perfeito)로 대비하기. ② Espero que / Embora 뒤에는 어미 모음을 바꾸는 접속법 현재(-ar→-e, -er/-ir→-a)를 씁니다.",
      },
      goalTip: {
        travel: { zh: "写游记与祝福：Quando eu caminhava por Lisboa, encontrei um café incrível! Espero que você goste!", en: "Vivid stories & warm wishes: Quando caminhava por Lisboa, encontrei um café incrível!", es: "Relatos vivos: Quando caminhava por Lisboa, encontrei um café incrível!", ja: "旅の語りに：Quando caminhava por Lisboa, encontrei um café incrível!", fr: "Récits vivants : Quando caminhava por Lisboa, encontrei um café incroyable !", ko: "생생한 여행기: Quando caminhava por Lisboa, encontrei um café incrível!" },
        daily: { zh: "告别与祝愿最地道：Espero que você tenha uma ótima semana!（祝你这周愉快！）", en: "Warm everyday sign-off: Espero que você tenha uma ótima semana!", es: "Despedida natural: Espero que você tenha uma ótima semana!", ja: "自然な別れの挨拶：Espero que você tenha uma ótima semana!", fr: "Formule chaleureuse : Espero que você tenha uma ótima semana !", ko: "자연스러운 인사: Espero que você tenha uma ótima semana!" },
        business: { zh: "职场礼貌建议与客套：Espero que este e-mail o encontre bem; Sugiro que revisemos o plano.", en: "Polite business Portuguese: Sugiro que revisemos o plano (I suggest we review the plan).", es: "En negocios: Sugiro que revisemos o plano.", ja: "丁寧なビジネス提案：Sugiro que revisemos o plano（計画を見直すことを提案します）。", fr: "En affaires : Sugiro que revisemos o plano.", ko: "정중한 비즈니스 제안: Sugiro que revisemos o plano." },
        academic: { zh: "CELPE-Bras / CAPLE 高分利器：善用 embora + 虚拟式（Embora seja difícil...）瞬间提升论述层次。", en: "Exam booster: opening a point with 'Embora seja...' instantly elevates your essays.", es: "Punto clave de examen: usar 'Embora seja...' eleva tu redacción.", ja: "試験の得点源：Embora seja... を使うと文章の説得力が一気に上がります。", fr: "Atout examen : « Embora seja... » enrichit immédiatement votre style.", ko: "시험 고득점 전략: Embora seja... 구문은 에세이 수준을 확 높여줍니다." },
        culture: { zh: "文学与歌词里高频出现 Imperfeito 营造怀旧氛围，配合 saudade 韵味十足。", en: "Bossa Nova lyrics love the Imperfeito to evoke warm nostalgia and saudade.", es: "Las letras de Bossa Nova adoran el Imperfeito para evocar nostalgia.", ja: "ボサノヴァの歌詞では懐かしさを描く不完全過去（Imperfeito）が頻出します。", fr: "La Bossa Nova adore l'imparfait pour évoquer la nostalgie.", ko: "보사노바 가사에는 그리움을 자아내는 불완료과거가 자주 등장해요." },
      },
      tableHeaders: {
        zh: ["语法点", "核心特征", "高频示范"],
        en: ["Structure", "Core Use", "Key Model"],
        es: ["Estructura", "Uso clave", "Modelo"],
        ja: ["文法項目", "主な役割", "代表例"],
        fr: ["Structure", "Emploi clé", "Modèle"],
        ko: ["문법 요소", "핵심 쓰임", "대표 표현"],
      },
      tableRows: [
        ["Imperfeito (-ava / -ia)", { zh: "背景、过去习惯", en: "Background / habit", es: "Fondo / hábito", ja: "背景・過去の習慣", fr: "Décor / habitude", ko: "배경 / 과거 습관" }, "Quando eu era criança, morava no Rio."],
        ["Presente do Subjuntivo", { zh: "希望、假设、让步", en: "Wishes / concession", es: "Deseos / concesión", ja: "願望・譲歩", fr: "Souhaits / concession", ko: "기원 / 양보" }, "Espero que você fale / coma / tenha."],
      ],
      examples: [
        { pt: "Enquanto eu estudava, meu amigo ligou para mim.", tr: { zh: "我正在学习的时候，我朋友给我打了电话。", en: "While I was studying, my friend called me.", es: "Mientras estudiaba, mi amigo me llamó.", ja: "私が勉強している間に、友達から電話がかかってきた。", fr: "Pendant que j'étudiais, mon ami m'a appelé.", ko: "내가 공부하고 있을 때 친구가 나에게 전화했다." } },
        { pt: "Embora o texto seja longo, ele é muito claro.", tr: { zh: "尽管这篇文章很长，但写得非常清晰。", en: "Although the text is long, it is very clear.", es: "Aunque el texto sea largo, es muy claro.", ja: "文章は長いけれど、とても明快です。", fr: "Bien que le texte soit long, il est très clair.", ko: "글이 길지만 매우 명확하다." } },
      ],
      drills: [
        {
          sentence: "Quando eu ___ (morar) em São Paulo, ia ao parque todo domingo.",
          options: ["morei", "morava", "more"],
          correct: 1,
          explain: { zh: "描述过去的持续背景与习惯（每周日都去），用未完成过去时 morava。", en: "Ongoing past background + habit calls for Imperfeito: 'morava'.", es: "Contexto continuo en el pasado: Imperfeito 'morava'.", ja: "過去の継続的な背景・習慣には不完全過去 morava を使います。", fr: "Arrière-plan et habitude passée : imparfait « morava ».", ko: "과거의 지속적 배경과 습관이므로 불완료과거 morava를 씁니다." },
        },
        {
          sentence: "Espero que vocês ___ (gostar) da comida portuguesa!",
          options: ["gostam", "gostem", "gostaram"],
          correct: 1,
          explain: { zh: "Espero que 后用虚拟式现在时：gostar (-ar) → 词尾变为 -em → gostem。", en: "'Espero que' requires Present Subjunctive: gostar (-ar) → 'gostem'.", es: "Tras 'Espero que' va subjuntivo: gostar → gostem.", ja: "Espero que の後は接続法現在：gostar (-ar) → gostem。", fr: "Après « Espero que », subjonctif présent : gostar → gostem.", ko: "Espero que 뒤에는 접속법 현재: gostar → gostem." },
        },
        {
          sentence: "Embora ___ (estar) tarde, ainda quero terminar esta lição.",
          options: ["está", "esteja", "estava"],
          correct: 1,
          explain: { zh: "Embora（尽管）必接虚拟式：estar 的现在虚拟式是 esteja。", en: "'Embora' always triggers the subjunctive: estar → 'esteja'.", es: "'Embora' siempre exige subjuntivo: estar → esteja.", ja: "Embora の後は常に接続法：estar → esteja です。", fr: "« Embora » exige toujours le subjonctif : estar → esteja.", ko: "Embora 뒤에는 항상 접속법: estar → esteja." },
        },
      ],
    },
  };

  // -------------------------------------------------------
  // 5. Wrap-up Sentence Builders (2 per CEFR level)
  // -------------------------------------------------------
  LusoFlow.SENTENCE_BUILDERS = {
    A0: [
      {
        prompt: {
          zh: "早上好！请给我一杯咖啡。",
          en: "Good morning! A coffee, please.",
          es: "¡Buenos días! Un café, por favor.",
          ja: "おはようございます！コーヒーを1杯お願いします。",
          fr: "Bonjour ! Un café, s'il vous plaît.",
          ko: "좋은 아침이에요! 커피 한 잔 부탁합니다.",
        },
        tokens: ["Bom", "dia!", "Um", "café,", "por", "favor."],
      },
      {
        prompt: {
          zh: "非常感谢你的帮助！",
          en: "Thank you very much for the help!",
          es: "¡Muchas gracias por la ayuda!",
          ja: "助けてくれて本当にありがとう！",
          fr: "Merci beaucoup pour l'aide !",
          ko: "도와주셔서 정말 감사합니다!",
        },
        tokens: ["Muito", "obrigado", "pela", "ajuda!"],
      },
    ],
    A1: [
      {
        prompt: {
          zh: "我住在市中心，而且我每天学习葡语。",
          en: "I live downtown and I study Portuguese every day.",
          es: "Vivo en el centro y estudio portugués todos los días.",
          ja: "私は中心街に住んでいて、毎日ポルトガル語を勉強しています。",
          fr: "J'habite au centre et j'étudie le portugais tous les jours.",
          ko: "저는 시내에 살고 매일 포르투갈어를 공부해요.",
        },
        tokens: ["Eu", "moro", "no", "centro", "e", "estudo", "português."],
      },
      {
        prompt: {
          zh: "今天的咖啡很烫，非常棒！",
          en: "Today the coffee is hot and very good!",
          es: "¡Hoy el café está caliente y muy bueno!",
          ja: "今日のコーヒーは熱くて、とてもおいしい！",
          fr: "Aujourd'hui le café est chaud et très bon !",
          ko: "오늘 커피는 뜨겁고 정말 좋아요!",
        },
        tokens: ["Hoje", "o", "café", "está", "quente", "e", "ótimo!"],
      },
    ],
    A2: [
      {
        prompt: {
          zh: "昨天我们在那家面包店买了新鲜面包。",
          en: "Yesterday we bought fresh bread at the bakery.",
          es: "Ayer compramos pan fresco en la panadería.",
          ja: "昨日私たちはパン屋で焼きたてのパンを買いました。",
          fr: "Hier nous avons acheté du pain frais à la boulangerie.",
          ko: "어제 우리는 빵집에서 신선한 빵을 샀어요.",
        },
        tokens: ["Ontem", "nós", "compramos", "pão", "fresco", "na", "padaria."],
      },
      {
        prompt: {
          zh: "我很想念我的巴西朋友们。",
          en: "I really miss my Brazilian friends.",
          es: "Extraño mucho a mis amigos brasileños.",
          ja: "ブラジルの友達がとても恋しいです。",
          fr: "Mes amis brésiliens me manquent beaucoup.",
          ko: "저는 브라질 친구들이 정말 그리워요.",
        },
        tokens: ["Estou", "com", "saudade", "dos", "meus", "amigos", "brasileiros."],
      },
    ],
    B1: [
      {
        prompt: {
          zh: "希望你今天度过愉快的一天！",
          en: "I hope you have a great day today!",
          es: "¡Espero que tengas un gran día hoy!",
          ja: "今日があなたにとって素晴らしい一日になりますように！",
          fr: "J'espère que tu passes une excellente journée aujourd'hui !",
          ko: "오늘 멋진 하루 보내시길 바라요!",
        },
        tokens: ["Espero", "que", "você", "tenha", "um", "ótimo", "dia!"],
      },
      {
        prompt: {
          zh: "尽管今天下雨，散步依然非常值得。",
          en: "Although it is raining, walking is still worth it.",
          es: "Aunque esté lloviendo, todavía vale la pena caminar.",
          ja: "雨が降っているけれど、散歩する価値はあります。",
          fr: "Bien qu'il pleuve, cela vaut quand même la peine de marcher.",
          ko: "비가 오고 있지만 걸을 가치가 충분히 있어요.",
        },
        tokens: ["Embora", "esteja", "chovendo,", "vale", "a", "pena", "caminhar."],
      },
    ],
  };

  // Helper to assemble a tailored study plan for (level, goalId)
  LusoFlow.getPlanData = function (level, goalId) {
    const safeLevel = LusoFlow.VOCAB_BY_LEVEL[level] ? level : "A0";
    const goalObj = LusoFlow.GOALS.find((g) => g.id === goalId) || LusoFlow.GOALS[0];
    const levelVocab = LusoFlow.VOCAB_BY_LEVEL[safeLevel];
    const goalVocab = LusoFlow.VOCAB_BY_GOAL[goalObj.id] || LusoFlow.VOCAB_BY_GOAL.travel;
    const readingKey = `${safeLevel}_${goalObj.readingTrack}`;
    const reading =
      (LusoFlow.READINGS && LusoFlow.READINGS[readingKey]) ||
      (LusoFlow.READINGS && LusoFlow.READINGS.A0_life);

    return {
      level: safeLevel,
      goal: goalObj,
      vocab: [...levelVocab, ...goalVocab],
      grammar: LusoFlow.GRAMMAR_LESSONS[safeLevel],
      reading,
      builders: LusoFlow.SENTENCE_BUILDERS[safeLevel],
    };
  };
})(window);
