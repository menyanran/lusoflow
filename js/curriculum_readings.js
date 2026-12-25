/* =========================================================
   Interactive Graded Readings (A0, A1, A2, B1 × life/work)
   8 authentic Portuguese passages with clickable glossary,
   6-language translations, and comprehension questions
   ========================================================= */
(function (global) {
  const LusoFlow = (global.LusoFlow = global.LusoFlow || {});

  LusoFlow.READINGS = {
    A0_life: {
      titlePt: "No Café em Lisboa",
      titleTr: { zh: "在里斯本的咖啡馆", en: "At a Café in Lisbon", es: "En un café de Lisboa", ja: "リスボンのカフェで", fr: "Dans un café à Lisbonne", ko: "리스본의 카페에서" },
      sentences: [
        {
          pt: "Bom dia! Eu quero um café e um pastel de nata, por favor.",
          tr: { zh: "早上好！请给我一杯咖啡和一个葡式蛋挞。", en: "Good morning! I want a coffee and a pastel de nata, please.", es: "¡Buenos días! Quiero un café y un pastel de nata, por favor.", ja: "おはようございます！コーヒー1杯とエッグタルトを1つお願いします。", fr: "Bonjour ! Je veux un café et un pastel de nata, s'il vous plaît.", ko: "좋은 아침이에요! 커피 한 잔과 에그타르트 하나 부탁합니다." },
        },
        {
          pt: "Claro! Uma água também?",
          tr: { zh: "好的！需要一杯水吗？", en: "Of course! A water too?", es: "¡Claro! ¿Un agua también?", ja: "もちろんです！お水もいかがですか？", fr: "Bien sûr ! Une eau aussi ?", ko: "물론이죠! 물도 드릴까요?" },
        },
        {
          pt: "Sim, uma água fria, obrigado. Quanto custa?",
          tr: { zh: "是的，一杯冰水，谢谢。一共多少钱？", en: "Yes, a cold water, thank you. How much is it?", es: "Sí, un agua fría, gracias. ¿Cuánto cuesta?", ja: "はい、冷たいお水をありがとう。いくらですか？", fr: "Oui, une eau fraîche, merci. Combien ça coûte ?", ko: "네, 시원한 물 한 잔 주세요. 얼마인가요?" },
        },
        {
          pt: "São três euros. Bom apetite!",
          tr: { zh: "一共三欧元。祝您用餐愉快！", en: "That's three euros. Enjoy your meal!", es: "Son tres euros. ¡Buen provecho!", ja: "3ユーロです。どうぞ召し上がれ！", fr: "Ça fait trois euros. Bon appétit !", ko: "3유로입니다. 맛있게 드세요!" },
        },
      ],
      glossary: {
        "quero": { pos: "v. querer", tr: { zh: "我想要", en: "I want", es: "quiero", ja: "〜が欲しい", fr: "je veux", ko: "원하다" } },
        "pastel de nata": { pos: "m.", tr: { zh: "葡式蛋挞", en: "custard tart", es: "pastel de nata", ja: "エッグタルト", fr: "flan portugais", ko: "에그타르트" } },
        "Claro": { pos: "adv.", tr: { zh: "当然、好的", en: "of course", es: "claro", ja: "もちろん", fr: "bien sûr", ko: "물론이죠" } },
        "também": { pos: "adv.", tr: { zh: "也", en: "also / too", es: "también", ja: "〜も", fr: "aussi", ko: "또한 / ~도" } },
        "fria": { pos: "adj. (f.)", tr: { zh: "冰凉的（修饰阴性 água）", en: "cold (f.)", es: "fría", ja: "冷たい（女性形）", fr: "fraîche / froide", ko: "차가운 (여성형)" } },
        "Quanto custa": { pos: "frase", tr: { zh: "多少钱？", en: "How much is it?", es: "¿Cuánto cuesta?", ja: "いくらですか？", fr: "Combien ça coûte ?", ko: "얼마인가요?" } },
      },
      questions: [
        {
          q: { zh: "顾客一共点了哪些东西？", en: "What did the customer order?", es: "¿Qué pidió el cliente?", ja: "お客さんは何を注文しましたか？", fr: "Qu'a commandé le client ?", ko: "손님은 무엇을 주문했나요?" },
          options: [
            { zh: "咖啡、葡式蛋挞和一杯冰水", en: "Coffee, a pastel de nata, and cold water", es: "Café, pastel de nata y agua fría", ja: "コーヒー、エッグタルト、冷たい水", fr: "Café, pastel de nata et eau fraîche", ko: "커피, 에그타르트, 시원한 물" },
            { zh: "两杯热茶和面包", en: "Two hot teas and bread", es: "Dos tés calientes y pan", ja: "温かいお茶2杯とパン", fr: "Deux thés chauds et du pain", ko: "따뜻한 차 두 잔과 빵" },
            { zh: "只要了一杯橙汁", en: "Only an orange juice", es: "Solo un jugo de naranja", ja: "オレンジジュースだけ", fr: "Seulement un jus d'orange", ko: "오렌지 주스 한 잔만" },
          ],
          correct: 0,
        },
        {
          q: { zh: "一共花了多少钱？", en: "How much did everything cost?", es: "¿Cuánto costó todo?", ja: "合計いくらでしたか？", fr: "Combien cela a-t-il coûté ?", ko: "총 얼마였나요?" },
          options: ["3 €", "5 €", "10 €"],
          correct: 0,
        },
      ],
    },

    A0_work: {
      titlePt: "Primeiro Dia na Equipe",
      titleTr: { zh: "加入团队的第一天", en: "First Day on the Team", es: "Primer día en el equipo", ja: "チーム参加の初日", fr: "Premier jour dans l'équipe", ko: "팀에 합류한 첫날" },
      sentences: [
        {
          pt: "Olá! Meu nome é Lucas. Bem-vindo à nossa empresa!",
          tr: { zh: "你好！我叫卢卡斯。欢迎来到我们公司！", en: "Hello! My name is Lucas. Welcome to our company!", es: "¡Hola! Mi nombre es Lucas. ¡Bienvenido a nuestra empresa!", ja: "こんにちは！私の名前はルーカスです。ようこそ私たちの会社へ！", fr: "Bonjour ! Je m'appelle Lucas. Bienvenue dans notre entreprise !", ko: "안녕하세요! 제 이름은 루카스예요. 우리 회사에 오신 걸 환영합니다!" },
        },
        {
          pt: "Muito obrigado, Lucas! Eu sou novo aqui.",
          tr: { zh: "非常感谢，卢卡斯！我是新来的。", en: "Thank you very much, Lucas! I am new here.", es: "¡Muchas gracias, Lucas! Soy nuevo aquí.", ja: "ありがとうございます、ルーカスさん！ここは初めてです。", fr: "Merci beaucoup, Lucas ! Je suis nouveau ici.", ko: "정말 감사합니다, 루카스! 저는 여기 처음 왔어요." },
        },
        {
          pt: "Esta é a sua mesa e este é o seu livro de notas.",
          tr: { zh: "这是你的办公桌，这是你的笔记本。", en: "This is your desk and this is your notebook.", es: "Esta es tu mesa y este es tu cuaderno.", ja: "こちらがあなたの机で、これがノートです。", fr: "Voici votre bureau et voici votre carnet.", ko: "여기가 당신의 책상이고, 이건 노트입니다." },
        },
        {
          pt: "A reunião começa às dez horas. Até já!",
          tr: { zh: "会议十点开始。一会儿见！", en: "The meeting starts at ten o'clock. See you soon!", es: "La reunión empieza a las diez. ¡Hasta ahora!", ja: "会議は10時に始まります。また後ほど！", fr: "La réunion commence à dix heures. À tout à l'heure !", ko: "회의는 10시에 시작해요. 이따 봐요!" },
        },
      ],
      glossary: {
        "Meu nome": { pos: "m.", tr: { zh: "我的名字", en: "my name", es: "mi nombre", ja: "私の名前", fr: "mon nom", ko: "내 이름" } },
        "Bem-vindo": { pos: "adj.", tr: { zh: "欢迎", en: "welcome", es: "bienvenido", ja: "ようこそ", fr: "bienvenue", ko: "환영합니다" } },
        "empresa": { pos: "f.", tr: { zh: "公司", en: "company", es: "empresa", ja: "会社", fr: "entreprise", ko: "회사" } },
        "mesa": { pos: "f.", tr: { zh: "桌子、办公桌", en: "desk / table", es: "mesa / escritorio", ja: "机・テーブル", fr: "bureau / table", ko: "책상 / 테이블" } },
        "começa": { pos: "v. começar", tr: { zh: "开始", en: "starts", es: "empieza", ja: "始まる", fr: "commence", ko: "시작하다" } },
        "Até já": { pos: "frase", tr: { zh: "一会儿见", en: "See you soon", es: "Hasta ahora", ja: "またすぐに", fr: "À tout de suite", ko: "곧 봐요" } },
      },
      questions: [
        {
          q: { zh: "会议几点开始？", en: "What time does the meeting start?", es: "¿A qué hora empieza la reunión?", ja: "会議は何時に始まりますか？", fr: "À quelle heure commence la réunion ?", ko: "회의는 몇 시에 시작하나요?" },
          options: ["10:00", "08:00", "14:00"],
          correct: 0,
        },
        {
          q: { zh: "卢卡斯介绍了什么东西？", en: "What did Lucas show the newcomer?", es: "¿Qué mostró Lucas?", ja: "ルーカスは何を案内しましたか？", fr: "Qu'a montré Lucas ?", ko: "루카스는 무엇을 보여 주었나요?" },
          options: [
            { zh: "办公桌和笔记本", en: "A desk and a notebook", es: "Una mesa y un cuaderno", ja: "机とノート", fr: "Un bureau et un carnet", ko: "책상과 노트" },
            { zh: "餐厅和车站", en: "A restaurant and a station", es: "Un restaurante y una estación", ja: "レストランと駅", fr: "Un restaurant et une gare", ko: "식당과 역" },
            { zh: "一台电脑和咖啡机", en: "A computer and a coffee maker", es: "Una computadora y cafetera", ja: "パソコンとコーヒーメーカー", fr: "Un ordinateur et une cafetière", ko: "컴퓨터와 커피 머신" },
          ],
          correct: 0,
        },
      ],
    },

    A1_life: {
      titlePt: "Um Sábado Ensolarado no Rio",
      titleTr: { zh: "里约晴朗的周六", en: "A Sunny Saturday in Rio", es: "Un sábado soleado en Río", ja: "リオの晴れた土曜日", fr: "Un samedi ensoleillé à Rio", ko: "리우의 화창한 토요일" },
      sentences: [
        {
          pt: "Hoje é sábado e o dia está lindo no Rio de Janeiro.",
          tr: { zh: "今天是周六，里约热内卢的天气好极了。", en: "Today is Saturday and the day is gorgeous in Rio de Janeiro.", es: "Hoy es sábado y el día está precioso en Río de Janeiro.", ja: "今日は土曜日で、リオデジャネイロは素晴らしい天気です。", fr: "Aujourd'hui c'est samedi et il fait magnifique à Rio.", ko: "오늘은 토요일이고 리우데자네이루 날씨가 정말 좋아요." },
        },
        {
          pt: "Eu moro perto da praia, então sempre caminho de manhã.",
          tr: { zh: "我住在海滩附近，所以早上总是去散步。", en: "I live near the beach, so I always walk in the morning.", es: "Vivo cerca de la playa, así que siempre camino por la mañana.", ja: "ビーチの近くに住んでいるので、朝はいつも散歩します。", fr: "J'habite près de la plage, donc je marche toujours le matin.", ko: "해변 근처에 살아서 아침마다 항상 산책해요." },
        },
        {
          pt: "Depois, encontro minha amiga Sofia em um quiosque e tomamos água de coco.",
          tr: { zh: "之后我在海边小亭和朋友索菲亚碰面，一起喝椰子水。", en: "Afterwards, I meet my friend Sofia at a kiosk and we drink coconut water.", es: "Después encuentro a mi amiga Sofía en un quiosco y tomamos agua de coco.", ja: "その後、友達のソフィアと海辺のキオスクで会い、ココナッツウォーターを飲みます。", fr: "Ensuite, je retrouve mon amie Sofia à un kiosque pour boire de l'eau de coco.", ko: "그다음 해변 키오스크에서 친구 소피아를 만나 코코넛 워터를 마셔요." },
        },
        {
          pt: "Nós falamos sobre música, viagens e planos para a semana.",
          tr: { zh: "我们聊音乐、旅行，还有下一周的计划。", en: "We talk about music, travel, and plans for the week.", es: "Hablamos sobre música, viajes y planes para la semana.", ja: "私たちは音楽や旅行、来週の予定について話します。", fr: "Nous parlons de musique, de voyages et de nos projets.", ko: "우리는 음악, 여행, 그리고 다음 주 계획에 대해 이야기해요." },
        },
      ],
      glossary: {
        "lindo": { pos: "adj.", tr: { zh: "美丽的、棒极了", en: "gorgeous / lovely", es: "precioso", ja: "美しい・最高", fr: "magnifique", ko: "아름다운 / 멋진" } },
        "então": { pos: "conj.", tr: { zh: "所以、那么", en: "so / therefore", es: "así que / entonces", ja: "だから・それで", fr: "donc / alors", ko: "그래서" } },
        "caminho": { pos: "v. caminhar", tr: { zh: "我散步、走路", en: "I walk", es: "camino", ja: "歩く", fr: "je marche", ko: "산책하다 / 걷다" } },
        "Depois": { pos: "adv.", tr: { zh: "之后、然后", en: "afterwards / then", es: "después", ja: "その後", fr: "ensuite", ko: "그 후에" } },
        "água de coco": { pos: "f.", tr: { zh: "椰子水（巴西海滩标配）", en: "coconut water", es: "agua de coco", ja: "ココナッツウォーター", fr: "eau de coco", ko: "코코넛 워터" } },
        "planos": { pos: "m. pl.", tr: { zh: "计划", en: "plans", es: "planes", ja: "予定・計画", fr: "projets / plans", ko: "계획들" } },
      },
      questions: [
        {
          q: { zh: "为什么作者早上经常去散步？", en: "Why does the writer always walk in the morning?", es: "¿Por qué camina siempre por la mañana?", ja: "なぜ筆者は朝いつも散歩しますか？", fr: "Pourquoi l'auteur marche-t-il toujours le matin ?", ko: "글쓴이는 왜 아침마다 산책하나요?" },
          options: [
            { zh: "因为住在海滩附近", en: "Because they live near the beach", es: "Porque vive cerca de la playa", ja: "ビーチの近くに住んでいるから", fr: "Parce qu'il habite près de la plage", ko: "해변 근처에 살기 때문에" },
            { zh: "因为去上班必须走很远", en: "Because work is far away", es: "Porque el trabajo queda lejos", ja: "職場が遠いから", fr: "Parce que le travail est loin", ko: "직장이 멀기 때문에" },
            { zh: "因为家里没有公交车", en: "Because there are no buses", es: "Porque no hay autobuses", ja: "バスがないから", fr: "Parce qu'il n'y a pas de bus", ko: "버스가 없어서" },
          ],
          correct: 0,
        },
        {
          q: { zh: "作者和索菲亚一起喝了什么？", en: "What do the writer and Sofia drink?", es: "¿Qué beben con Sofía?", ja: "筆者とソフィアは何を飲みますか？", fr: "Que boivent-ils avec Sofia ?", ko: "글쓴이와 소피아는 무엇을 마시나요?" },
          options: [
            { zh: "椰子水", en: "Coconut water", es: "Agua de coco", ja: "ココナッツウォーター", fr: "De l'eau de coco", ko: "코코넛 워터" },
            { zh: "热巧克力", en: "Hot chocolate", es: "Chocolate caliente", ja: "ホットチョコレート", fr: "Du chocolat chaud", ko: "핫초코" },
            { zh: "红酒", en: "Red wine", es: "Vino tinto", ja: "赤ワイン", fr: "Du vin rouge", ko: "레드 와인" },
          ],
          correct: 0,
        },
      ],
    },

    A1_work: {
      titlePt: "Minha Rotina de Estudo e Trabalho",
      titleTr: { zh: "我的工作与学习日常", en: "My Study & Work Routine", es: "Mi rutina de estudio y trabajo", ja: "私の仕事と学習ルーティン", fr: "Ma routine travail et études", ko: "나의 업무와 학습 루틴" },
      sentences: [
        {
          pt: "De segunda a sexta, eu acordo cedo e tomo um café forte.",
          tr: { zh: "周一到周五，我起得很早，喝一杯浓咖啡。", en: "Monday to Friday, I wake up early and drink a strong coffee.", es: "De lunes a viernes me despierto temprano y tomo un café fuerte.", ja: "月曜から金曜まで早起きして、濃いコーヒーを飲みます。", fr: "Du lundi au vendredi, je me lève tôt et je bois un café fort.", ko: "월요일부터 금요일까지 일찍 일어나 진한 커피를 마셔요." },
        },
        {
          pt: "Eu sou designer e trabalho com uma equipe internacional.",
          tr: { zh: "我是一名设计师，与一个国际团队一起工作。", en: "I am a designer and I work with an international team.", es: "Soy diseñador y trabajo con un equipo internacional.", ja: "私はデザイナーで、国際チームと一緒に働いています。", fr: "Je suis designer et je travaille avec une équipe internationale.", ko: "저는 디자이너이고 글로벌 팀과 함께 일해요." },
        },
        {
          pt: "À tarde, sempre estudo português por vinte minutos.",
          tr: { zh: "下午我总是学习二十分钟葡萄牙语。", en: "In the afternoon, I always study Portuguese for twenty minutes.", es: "Por la tarde siempre estudio portugués durante veinte minutos.", ja: "午後にはいつも20分間ポルトガル語を勉強します。", fr: "L'après-midi, j'étudie toujours le portugais pendant vingt minutes.", ko: "오후에는 항상 20분씩 포르투갈어를 공부해요." },
        },
        {
          pt: "Hoje estou feliz porque já entendo muitas palavras novas!",
          tr: { zh: "今天我很开心，因为我已经听懂很多新词了！", en: "Today I'm happy because I already understand many new words!", es: "¡Hoy estoy feliz porque ya entiendo muchas palabras nuevas!", ja: "新しい単語をたくさん理解できるようになって、今日は嬉しいです！", fr: "Aujourd'hui je suis ravi(e) car je comprends déjà beaucoup de nouveaux mots !", ko: "새 단어를 많이 이해하게 되어 오늘 정말 기뻐요!" },
        },
      ],
      glossary: {
        "De segunda a sexta": { pos: "frase", tr: { zh: "周一到周五", en: "Monday to Friday", es: "de lunes a viernes", ja: "月曜から金曜", fr: "du lundi au vendredi", ko: "월요일부터 금요일까지" } },
        "acordo cedo": { pos: "v. acordar", tr: { zh: "早起", en: "I wake up early", es: "me despierto temprano", ja: "早起きする", fr: "je me lève tôt", ko: "일찍 일어나다" } },
        "À tarde": { pos: "frase", tr: { zh: "在下午", en: "in the afternoon", es: "por la tarde", ja: "午後に", fr: "l'après-midi", ko: "오후에" } },
        "vinte minutos": { pos: "m. pl.", tr: { zh: "二十分钟", en: "twenty minutes", es: "veinte minutos", ja: "20分間", fr: "vingt minutes", ko: "20분" } },
        "porque": { pos: "conj.", tr: { zh: "因为", en: "because", es: "porque", ja: "なぜなら", fr: "parce que", ko: "왜냐하면" } },
        "palavras novas": { pos: "f. pl.", tr: { zh: "新单词", en: "new words", es: "palabras nuevas", ja: "新しい単語", fr: "nouveaux mots", ko: "새로운 단어들" } },
      },
      questions: [
        {
          q: { zh: "作者每天花多长时间学葡萄牙语？", en: "How long does the writer study Portuguese each day?", es: "¿Cuánto tiempo estudia portugués cada día?", ja: "筆者は毎日どれくらいポルトガル語を勉強しますか？", fr: "Combien de temps étudie-t-il le portugais par jour ?", ko: "글쓴이는 매일 얼마나 포르투갈어를 공부하나요?" },
          options: ["20 min", "2 h", "5 min"],
          correct: 0,
        },
        {
          q: { zh: "作者为什么今天很开心？", en: "Why is the writer happy today?", es: "¿Por qué está feliz hoy?", ja: "筆者が今日嬉しい理由は？", fr: "Pourquoi est-il content aujourd'hui ?", ko: "오늘 기쁜 이유는 무엇인가요?" },
          options: [
            { zh: "因为已经能懂很多新单词", en: "Because they already understand many new words", es: "Porque ya entiende muchas palabras nuevas", ja: "新しい単語をたくさん理解できるから", fr: "Car il comprend déjà plein de nouveaux mots", ko: "새로운 단어를 많이 이해하게 되어서" },
            { zh: "因为今天放假不用上班", en: "Because today is a holiday", es: "Porque hoy es festivo", ja: "今日が祝日だから", fr: "Car c'est un jour férié", ko: "오늘이 휴일이라서" },
            { zh: "因为买了一辆新车", en: "Because they bought a new car", es: "Porque compró un coche nuevo", ja: "新しい車を買ったから", fr: "Car il a acheté une voiture", ko: "새 차를 사서" },
          ],
          correct: 0,
        },
      ],
    },

    A2_life: {
      titlePt: "Um Fim de Semana no Porto",
      titleTr: { zh: "波尔图周末小记", en: "A Weekend in Porto", es: "Un fin de semana en Oporto", ja: "ポルトでの週末", fr: "Un week-end à Porto", ko: "포르투에서의 주말" },
      sentences: [
        {
          pt: "No mês passado, eu viajei de trem para o Porto com dois amigos.",
          tr: { zh: "上个月，我和两位朋友坐火车去了波尔图。", en: "Last month, I traveled by train to Porto with two friends.", es: "El mes pasado viajé en tren a Oporto con dos amigos.", ja: "先月、友達2人と列車でポルトへ旅行しました。", fr: "Le mois dernier, j'ai pris le train pour Porto avec deux amis.", ko: "지난달에 친구 두 명과 기차를 타고 포르투로 여행을 갔어요." },
        },
        {
          pt: "Nós caminhamos pelas ruas antigas e tiramos muitas fotos dos azulejos na estação de São Bento.",
          tr: { zh: "我们漫步在古老的街道上，并在圣本笃车站拍了好多彩绘瓷砖的照片。", en: "We walked through the old streets and took many photos of the azulejos at São Bento station.", es: "Caminamos por las calles antiguas e hicimos muchas fotos de los azulejos en São Bento.", ja: "古い街並みを歩き、サン・ベント駅のアズレージョの写真をたくさん撮りました。", fr: "Nous avons arpenté les vieilles rues et photographié les azulejos de la gare São Bento.", ko: "오래된 거리를 걷고 상벤투 역의 아줄레주 사진을 많이 찍었어요." },
        },
        {
          pt: "À noite, jantamos perto do rio Douro e ouvimos Fado pela primeira vez.",
          tr: { zh: "晚上我们在杜罗河畔吃了晚饭，还第一次听了法朵民谣。", en: "In the evening, we had dinner near the Douro River and listened to Fado for the first time.", es: "Por la noche cenamos cerca del río Duero y escuchamos Fado por primera vez.", ja: "夜はドウロ川の近くで夕食をとり、初めてファドを聴きました。", fr: "Le soir, nous avons dîné près du Douro et écouté du Fado pour la première fois.", ko: "저녁에는 도루 강 근처에서 식사하고 처음으로 파두 음악을 들었어요." },
        },
        {
          pt: "Aproveitamos tanto a cidade que já estamos com saudade!",
          tr: { zh: "我们太享受这座城市了，现在就已经开始怀念了！", en: "We enjoyed the city so much that we already miss it!", es: "¡Disfrutamos tanto la ciudad que ya sentimos saudade!", ja: "この街を満喫しすぎて、もう恋しくなっています！", fr: "Nous avons tellement aimé la ville qu'elle nous manque déjà !", ko: "도시를 너무 즐겁게 여행해서 벌써 그리워요!" },
        },
      ],
      glossary: {
        "No mês passado": { pos: "frase", tr: { zh: "上个月", en: "last month", es: "el mes pasado", ja: "先月", fr: "le mois dernier", ko: "지난달에" } },
        "de trem": { pos: "frase", tr: { zh: "乘火车（葡语常说 de comboio）", en: "by train", es: "en tren", ja: "列車で", fr: "en train", ko: "기차로" } },
        "pelas ruas": { pos: "por + as", tr: { zh: "沿着街道", en: "through the streets", es: "por las calles", ja: "通りを歩いて", fr: "dans les rues", ko: "거리를 따라" } },
        "tiramos fotos": { pos: "v. tirar", tr: { zh: "拍了照片", en: "we took photos", es: "tomamos fotos", ja: "写真を撮った", fr: "nous avons pris des photos", ko: "사진을 찍었다" } },
        "ouvimos": { pos: "v. ouvir", tr: { zh: "我们听了", en: "we listened", es: "escuchamos", ja: "聴いた", fr: "nous avons écouté", ko: "들었다" } },
        "pela primeira vez": { pos: "frase", tr: { zh: "第一次", en: "for the first time", es: "por primera vez", ja: "初めて", fr: "pour la première fois", ko: "처음으로" } },
      },
      questions: [
        {
          q: { zh: "他们在圣本笃车站做了什么？", en: "What did they do at São Bento station?", es: "¿Qué hicieron en la estación de São Bento?", ja: "サン・ベント駅で何をしましたか？", fr: "Qu'ont-ils fait à la gare de São Bento ?", ko: "상벤투 역에서 무엇을 했나요?" },
          options: [
            { zh: "拍了很多葡式瓷砖的照片", en: "Took many photos of the azulejo tiles", es: "Tomaron muchas fotos de los azulejos", ja: "アズレージョの写真をたくさん撮った", fr: "Ils ont pris de nombreuses photos des azulejos", ko: "아줄레주 사진을 많이 찍었다" },
            { zh: "买了一把吉他", en: "Bought a guitar", es: "Compraron una guitarra", ja: "ギターを買った", fr: "Ils ont acheté une guitare", ko: "기타를 샀다" },
            { zh: "错过了回程火车", en: "Missed the return train", es: "Perdieron el tren de vuelta", ja: "帰りの電車に乗り遅れた", fr: "Ils ont raté le train retour", ko: "돌아가는 기차를 놓쳤다" },
          ],
          correct: 0,
        },
        {
          q: { zh: "晚上他们在杜罗河附近有什么新体验？", en: "What new experience did they have in the evening?", es: "¿Qué nueva experiencia tuvieron por la noche?", ja: "夜にどんな初体験をしましたか？", fr: "Quelle nouvelle expérience ont-ils vécue le soir ?", ko: "저녁에 어떤 첫 경험을 했나요?" },
          options: [
            { zh: "第一次听了法朵（Fado）音乐", en: "Listened to Fado music for the first time", es: "Escucharon Fado por primera vez", ja: "初めてファドを聴いた", fr: "Ils ont écouté du Fado pour la première fois", ko: "처음으로 파두를 들었다" },
            { zh: "坐游船出海看日出", en: "Took a boat to see the sunrise", es: "Vieron el amanecer en barco", ja: "船で朝日を見た", fr: "Ils ont vu le lever du soleil en bateau", ko: "배를 타고 일출을 보았다" },
            { zh: "去博物馆看了画展", en: "Visited an art exhibition", es: "Visitaron una exposición", ja: "美術展に行った", fr: "Ils ont visité une exposition", ko: "미술 전시회를 보았다" },
          ],
          correct: 0,
        },
      ],
    },

    A2_work: {
      titlePt: "Um Novo Projeto com São Paulo",
      titleTr: { zh: "与圣保罗的新合作项目", en: "A New Project with São Paulo", es: "Un nuevo proyecto con São Paulo", ja: "サンパウロとの新プロジェクト", fr: "Un nouveau projet avec São Paulo", ko: "상파울루와의 새 프로젝트" },
      sentences: [
        {
          pt: "Na terça-feira passada, nossa equipe recebeu um e-mail de uma parceira em São Paulo.",
          tr: { zh: "上周二，我们团队收到了圣保罗一位合作伙伴的邮件。", en: "Last Tuesday, our team received an email from a partner in São Paulo.", es: "El martes pasado nuestro equipo recibió un correo de una socia en São Paulo.", ja: "先週火曜日、私たちのチームはサンパウロのパートナーからメールを受け取りました。", fr: "Mardi dernier, notre équipe a reçu un e-mail d'une partenaire à São Paulo.", ko: "지난 화요일, 우리 팀은 상파울루의 파트너에게서 이메일을 받았어요." },
        },
        {
          pt: "Ela propôs um projeto conjunto e combinamos uma reunião online na quinta.",
          tr: { zh: "她提议开展一个联合项目，于是我们约定了周四线上开会。", en: "She proposed a joint project, and we scheduled an online meeting for Thursday.", es: "Propuso un proyecto conjunto y acordamos una reunión en línea el jueves.", ja: "共同プロジェクトの提案があり、木曜日にオンライン会議を設定しました。", fr: "Elle a proposé un projet commun et nous avons fixé une réunion en ligne jeudi.", ko: "공동 프로젝트를 제안했고 목요일에 온라인 회의를 잡았어요." },
        },
        {
          pt: "Antes da chamada, eu revisei o resumo da apresentação e tirei duas dúvidas com meu colega.",
          tr: { zh: "通话前，我检查了演示摘要，并向同事确认了两个疑问。", en: "Before the call, I reviewed the presentation summary and cleared up two questions with my colleague.", es: "Antes de la llamada revisé el resumen y aclaré dos dudas con mi colega.", ja: "通話の前に発表の要約を見直し、同僚に2つの疑問点を確認しました。", fr: "Avant l'appel, j'ai relu le résumé et éclairci deux questions avec mon collègue.", ko: "통화 전에 발표 요약을 검토하고 동료에게 두 가지 의문을 확인했어요." },
        },
        {
          pt: "No final, conseguimos definir o prazo e todos ficaram animados.",
          tr: { zh: "最后我们顺利确定了截止日期，大家都干劲十足。", en: "In the end, we managed to set the deadline and everyone was excited.", es: "Al final logramos definir el plazo y todos quedaron entusiasmados.", ja: "最終的に締め切りを決めることができ、全員が前向きな気持ちになりました。", fr: "Au final, nous avons fixé l'échéance et tout le monde était enthousiaste.", ko: "결국 마감 기한을 정할 수 있었고 모두가 기대에 찼어요." },
        },
      ],
      glossary: {
        "recebeu": { pos: "v. receber", tr: { zh: "收到了", en: "received", es: "recibió", ja: "受け取った", fr: "a reçu", ko: "받았다" } },
        "parceira": { pos: "f.", tr: { zh: "女性合作伙伴", en: "partner (f.)", es: "socia / colaboradora", ja: "パートナー（女性）", fr: "partenaire (f.)", ko: "여성 파트너" } },
        "combinamos": { pos: "v. combinar", tr: { zh: "我们约定了", en: "we arranged", es: "acordamos", ja: "約束した", fr: "nous avons convenu", ko: "약속했다" } },
        "Antes da": { pos: "de + a", tr: { zh: "在……之前", en: "before the", es: "antes de la", ja: "〜の前に", fr: "avant la", ko: "~ 전에" } },
        "tirei duas dúvidas": { pos: "expressão", tr: { zh: "解决了两个疑问", en: "cleared up two questions", es: "aclaré dos dudas", ja: "2つの疑問を解消した", fr: "j'ai levé deux doutes", ko: "두 가지 의문을 풀었다" } },
        "definir o prazo": { pos: "frase", tr: { zh: "确定截止日期", en: "set the deadline", es: "definir el plazo", ja: "締め切りを決める", fr: "fixer l'échéance", ko: "마감일을 정하다" } },
      },
      questions: [
        {
          q: { zh: "线上会议定在星期几？", en: "Which day was the online meeting scheduled for?", es: "¿Qué día fue la reunión en línea?", ja: "オンライン会議は何曜日に設定されましたか？", fr: "Quel jour la réunion en ligne a-t-elle été fixée ?", ko: "온라인 회의는 무슨 요일로 잡혔나요?" },
          options: [
            { zh: "星期四 (quinta)", en: "Thursday (quinta)", es: "Jueves (quinta)", ja: "木曜日 (quinta)", fr: "Jeudi (quinta)", ko: "목요일 (quinta)" },
            { zh: "星期二 (terça)", en: "Tuesday (terça)", es: "Martes (terça)", ja: "火曜日 (terça)", fr: "Mardi (terça)", ko: "화요일 (terça)" },
            { zh: "星期一 (segunda)", en: "Monday (segunda)", es: "Lunes (segunda)", ja: "月曜日 (segunda)", fr: "Lundi (segunda)", ko: "월요일 (segunda)" },
          ],
          correct: 0,
        },
        {
          q: { zh: "会议最终取得了什么成果？", en: "What was the outcome of the meeting?", es: "¿Cuál fue el resultado de la reunión?", ja: "会議の最終的な成果は何でしたか？", fr: "Quel a été le résultat de la réunion ?", ko: "회의의 최종 결과는 무엇이었나요?" },
          options: [
            { zh: "成功确定了项目截止期限", en: "They set the project deadline", es: "Definieron el plazo del proyecto", ja: "プロジェクトの締め切りを決められた", fr: "Ils ont défini l'échéance du projet", ko: "프로젝트 마감 기한을 정했다" },
            { zh: "取消了合作计划", en: "They canceled the project", es: "Cancelaron el proyecto", ja: "計画を中止した", fr: "Ils ont annulé le projet", ko: "협업을 취소했다" },
            { zh: "决定改到下个月再聊", en: "They postponed until next month", es: "Lo pospusieron al próximo mes", ja: "来月に延期した", fr: "Ils ont reporté au mois prochain", ko: "다음 달로 연기했다" },
          ],
          correct: 0,
        },
      ],
    },

    B1_life: {
      titlePt: "O Ritmo da Bossa Nova nas Cidades",
      titleTr: { zh: "都市里的波萨诺瓦节奏", en: "The Rhythm of Bossa Nova in City Life", es: "El ritmo de la Bossa Nova en la ciudad", ja: "街に流れるボサノヴァのリズム", fr: "Le rythme de la Bossa Nova en ville", ko: "도시 속 보사노바의 리듬" },
      sentences: [
        {
          pt: "Quando eu morava perto do centro, costumava parar em uma pequena livraria sempre que chovia.",
          tr: { zh: "以前我住在市中心附近时，只要下雨，我就习惯去一家小书店歇脚。", en: "When I used to live near downtown, I would stop by a small bookstore whenever it rained.", es: "Cuando vivía cerca del centro, solía entrar en una pequeña librería siempre que llovía.", ja: "中心街の近くに住んでいた頃、雨が降るたびに小さな本屋へ立ち寄る習慣がありました。", fr: "Quand j'habitais près du centre, j'avais l'habitude d'entrer dans une petite librairie dès qu'il pleuvait.", ko: "시내 근처에 살던 시절에는 비가 올 때마다 작은 서점에 들르곤 했어요." },
        },
        {
          pt: "Lá dentro tocava Bossa Nova suave, e o cheiro de café recém-passado transformava a tarde.",
          tr: { zh: "店里总是放着轻柔的波萨诺瓦，现煮咖啡的香气让整个下午焕然一新。", en: "Soft Bossa Nova played inside, and the aroma of freshly brewed coffee transformed the afternoon.", es: "Dentro sonaba Bossa Nova suave y el aroma a café recién hecho transformaba la tarde.", ja: "店内には穏やかなボサノヴァが流れ、淹れたてのコーヒーの香りが午後を変えてくれました。", fr: "Une douce Bossa Nova y jouait, et l'odeur du café fraîchement préparé transformait l'après-midi.", ko: "안에서는 잔잔한 보사노바가 흘러나왔고, 갓 내린 커피 향이 오후를 바꿔 놓았죠." },
        },
        {
          pt: "Embora a vida urbana seja acelerada, percebi que pequenas pausas fazem toda a diferença.",
          tr: { zh: "尽管都市生活节奏很快，我意识到短暂的片刻停顿能带来截然不同的感受。", en: "Although urban life is fast-paced, I realized that small pauses make all the difference.", es: "Aunque la vida urbana sea acelerada, me di cuenta de que las pequeñas pausas marcan la diferencia.", ja: "都会の暮らしは慌ただしいけれど、小さなひと休みが大きな違いを生むと気づきました。", fr: "Bien que la vie urbaine soit rapide, j'ai compris que de petites pauses font toute la différence.", ko: "도시 생활이 빠르게 돌아가지만, 작은 휴식이 큰 차이를 만든다는 걸 깨달았어요." },
        },
        {
          pt: "Espero que você também encontre um cantinho tranquilo para praticar português todos os dias.",
          tr: { zh: "希望你也能找到一个安静的小角落，每天享受练习葡语的时光。", en: "I hope you also find a cozy little corner to practice Portuguese every day.", es: "Espero que tú también encuentres un rincón tranquilo para practicar portugués cada día.", ja: "あなたも毎日ポルトガル語を練習できる落ち着いたお気に入りの場所を見つけられますように。", fr: "J'espère que vous trouverez aussi un coin paisible pour pratiquer le portugais chaque jour.", ko: "당신도 매일 포르투갈어를 연습할 아늑한 나만의 공간을 찾길 바라요." },
        },
      ],
      glossary: {
        "costumava": { pos: "imp. costumar", tr: { zh: "过去常常、习惯于", en: "used to", es: "solía", ja: "〜する習慣があった", fr: "avais l'habitude de", ko: "~하곤 했다" } },
        "recém-passado": { pos: "adj.", tr: { zh: "现冲泡的（咖啡）", en: "freshly brewed", es: "recién hecho", ja: "淹れたての", fr: "fraîchement préparé", ko: "갓 내린" } },
        "Embora": { pos: "conj. (+subj.)", tr: { zh: "尽管、虽然", en: "although", es: "aunque", ja: "〜にもかかわらず", fr: "bien que", ko: "비록 ~이지만" } },
        "acelerada": { pos: "adj. (f.)", tr: { zh: "快节奏的", en: "fast-paced", es: "acelerada", ja: "慌ただしい・速い", fr: "effrénée / rapide", ko: "바쁘고 빠른" } },
        "percebi": { pos: "perf. perceber", tr: { zh: "我意识到", en: "I realized", es: "me di cuenta", ja: "気づいた", fr: "j'ai compris", ko: "깨달았다" } },
        "cantinho": { pos: "m. (dim.)", tr: { zh: "温馨小角落（-inho 表亲切）", en: "cozy little corner", es: "rinconcito", ja: "お気に入りの小さな場所", fr: "petit coin douillet", ko: "아늑한 작은 공간" } },
      },
      questions: [
        {
          q: { zh: "作者在雨天常去的小书店有什么特色？", en: "What made the small bookstore special on rainy afternoons?", es: "¿Qué hacía especial a la librería en días de lluvia?", ja: "雨の日に訪れていた小さな本屋の特徴は何ですか？", fr: "Qu'est-ce qui rendait la petite librairie spéciale ?", ko: "비 오는 날 들르던 작은 서점의 특징은 무엇인가요?" },
          options: [
            { zh: "放着轻柔的波萨诺瓦并飘着现磨咖啡香", en: "Soft Bossa Nova and freshly brewed coffee aroma", es: "Bossa Nova suave y olor a café recién hecho", ja: "穏やかなボサノヴァと淹れたてコーヒーの香り", fr: "Bossa Nova douce et arôme de café frais", ko: "잔잔한 보사노바와 갓 내린 커피 향" },
            { zh: "每晚举办热闹的摇滚音乐会", en: "Loud rock concerts every night", es: "Conciertos de rock cada noche", ja: "毎晩ロックコンサートが開かれていた", fr: "Des concerts de rock chaque soir", ko: "매일 밤 록 콘서트가 열렸다" },
            { zh: "只卖外文旅游指南", en: "It only sold travel guides", es: "Solo vendía guías turísticas", ja: "旅行ガイドしか売っていなかった", fr: "Elle ne vendait que des guides", ko: "여행 가이드북만 팔았다" },
          ],
          correct: 0,
        },
        {
          q: { zh: "作者通过这段经历得出了什么感悟？", en: "What did the writer realize from this experience?", es: "¿De qué se dio cuenta el autor?", ja: "筆者はこの経験から何に気づきましたか？", fr: "Qu'a compris l'auteur grâce à cette expérience ?", ko: "글쓴이가 이 경험을 통해 깨달은 점은?" },
          options: [
            { zh: "在快节奏生活中，小小的停顿意义非凡", en: "Small pauses make a big difference in fast-paced life", es: "Las pequeñas pausas marcan la diferencia", ja: "忙しい日常の中でも小さな休憩が大きな違いを生む", fr: "De petites pauses font toute la différence", ko: "바쁜 일상 속 작은 휴식이 큰 차이를 만든다" },
            { zh: "下雨天不应该出门看书", en: "One shouldn't go out when it rains", es: "No hay que salir cuando llueve", ja: "雨の日は外出すべきではない", fr: "Il ne faut pas sortir sous la pluie", ko: "비 오는 날엔 외출하면 안 된다" },
            { zh: "学语言必须每天学三小时", en: "You must study 3 hours daily", es: "Hay que estudiar 3 horas diarias", ja: "毎日3時間勉強しないとダメだ", fr: "Il faut étudier 3 heures par jour", ko: "하루 3시간씩 공부해야 한다" },
          ],
          correct: 0,
        },
      ],
    },

    B1_work: {
      titlePt: "Trabalho Remoto no Mundo Lusófono",
      titleTr: { zh: "葡语世界的远程协作", en: "Remote Work Across the Lusophone World", es: "Trabajo remoto en el mundo lusófono", ja: "ポルトガル語圏のリモートワーク", fr: "Le télétravail dans le monde lusophone", ko: "포르투갈어권의 원격 근무" },
      sentences: [
        {
          pt: "Há alguns anos, poucas empresas permitiam que seus funcionários trabalhassem à distância.",
          tr: { zh: "几年前，很少有公司允许员工远程办公。", en: "A few years ago, few companies allowed their employees to work remotely.", es: "Hace unos años, pocas empresas permitían trabajar a distancia.", ja: "数年前まで、社員のリモートワークを認める企業はわずかでした。", fr: "Il y a quelques années, peu d'entreprises autorisaient le télétravail.", ko: "몇 년 전만 해도 직원의 원격 근무를 허용하는 기업은 드물었습니다." },
        },
        {
          pt: "Hoje, porém, equipes no Brasil, em Portugal e em Angola colaboram diariamente na mesma língua.",
          tr: { zh: "然而如今，巴西、葡萄牙和安哥拉的团队每天都在用同一种语言协同工作。", en: "Today, however, teams in Brazil, Portugal, and Angola collaborate daily in the same language.", es: "Hoy, sin embargo, equipos de Brasil, Portugal y Angola colaboran a diario en el mismo idioma.", ja: "しかし今では、ブラジル・ポルトガル・アンゴラのチームが同じ言語で毎日協働しています。", fr: "Aujourd'hui, des équipes au Brésil, au Portugal et en Angola collaborent chaque jour dans la même langue.", ko: "하지만 오늘날 브라질, 포르투갈, 앙골라의 팀들은 같은 언어로 매일 협업합니다." },
        },
        {
          pt: "Embora existam diferenças de sotaque e fuso horário, a comunicação flui muito bem quando há respeito.",
          tr: { zh: "尽管存在口音和时区差异，只要彼此尊重，沟通就会非常顺畅。", en: "Although there are differences in accent and time zone, communication flows smoothly with respect.", es: "Aunque haya diferencias de acento y huso horario, la comunicación fluye bien con respeto.", ja: "アクセントや時差の違いはあっても、敬意があればコミュニケーションは円滑に進みます。", fr: "Bien qu'il y ait des différences d'accent et de fuseau horaire, la communication reste fluide avec respect.", ko: "억양과 시차의 차이가 있지만 상호 존중이 있으면 소통이 매우 원활합니다." },
        },
        {
          pt: "Além disso, dominar o português abre portas para mercados vibrantes em quatro continentes.",
          tr: { zh: "此外，掌握葡萄牙语会为你打开横跨四大洲活力市场的大门。", en: "Moreover, mastering Portuguese opens doors to vibrant markets across four continents.", es: "Además, dominar el portugués abre puertas a mercados dinámicos en cuatro continentes.", ja: "さらに、ポルトガル語を習得すると4大陸に広がる活気ある市場への扉が開きます。", fr: "De plus, maîtriser le portugais ouvre des portes sur quatre continents.", ko: "게다가 포르투갈어를 구사하면 4개 대륙의 활기찬 시장으로 가는 문이 열립니다." },
        },
      ],
      glossary: {
        "Há alguns anos": { pos: "frase", tr: { zh: "几年前", en: "a few years ago", es: "hace unos años", ja: "数年前", fr: "il y a quelques années", ko: "몇 년 전에" } },
        "à distância": { pos: "frase", tr: { zh: "远程、远距离", en: "remotely", es: "a distancia", ja: "リモートで", fr: "à distance", ko: "원격으로" } },
        "porém": { pos: "conj.", tr: { zh: "然而、但是", en: "however", es: "sin embargo", ja: "しかし", fr: "cependant", ko: "그러나" } },
        "sotaque": { pos: "m.", tr: { zh: "口音", en: "accent", es: "acento", ja: "アクセント・なまり", fr: "accent", ko: "억양" } },
        "fuso horário": { pos: "m.", tr: { zh: "时区", en: "time zone", es: "huso horario", ja: "時差・タイムゾーン", fr: "fuseau horaire", ko: "시간대 / 시차" } },
        "abre portas": { pos: "expressão", tr: { zh: "打开大门、带来机遇", en: "opens doors", es: "abre puertas", ja: "扉を開く", fr: "ouvre des portes", ko: "문을 열다" } },
      },
      questions: [
        {
          q: { zh: "文章提到葡语跨国协作有哪些需要克服的小差异？", en: "Which differences in cross-country collaboration are mentioned?", es: "¿Qué diferencias menciona el texto?", ja: "国際チームでの協働において言及されている違いは何ですか？", fr: "Quelles différences sont mentionnées dans le texte ?", ko: "국제 협업에서 언급된 차이점은 무엇인가요?" },
          options: [
            { zh: "口音与时区差异", en: "Accents and time zones", es: "Acentos y husos horarios", ja: "アクセントと時差", fr: "Accents et fuseaux horaires", ko: "억양과 시차" },
            { zh: "字母表完全不同", en: "Completely different alphabets", es: "Alfabetos distintos", ja: "文字体系がまったく異なる", fr: "Alphabets différents", ko: "알파벳이 완전히 다름" },
            { zh: "只能寄纸质信件", en: "Only paper letters can be used", es: "Solo cartas en papel", ja: "紙の手紙しか使えない", fr: "Uniquement du courrier papier", ko: "종이 편지만 사용 가능" },
          ],
          correct: 0,
        },
        {
          q: { zh: "文章最后强调掌握葡语有什么优势？", en: "What advantage of mastering Portuguese does the text highlight?", es: "¿Qué ventaja destaca el final del texto?", ja: "文章の最後で強調されている利点は何ですか？", fr: "Quel avantage est souligné à la fin ?", ko: "글의 마지막에서 강조하는 포르투갈어의 장점은?" },
          options: [
            { zh: "通向横跨四大洲的活力市场", en: "Access to vibrant markets across four continents", es: "Acceso a mercados en cuatro continentes", ja: "4大陸に広がる市場への扉が開く", fr: "Accès à des marchés sur quatre continents", ko: "4개 대륙의 활기찬 시장으로 가는 문이 열림" },
            { zh: "可以免考所有大学课程", en: "Exempts you from all university exams", es: "Exime de todos los exámenes", ja: "大学の試験がすべて免除される", fr: "Dispense de tous les examens", ko: "모든 대학 시험 면제" },
            { zh: "只需要学习一天就能精通", en: "Can be mastered in one day", es: "Se domina en un solo día", ja: "1日で完璧に習得できる", fr: "Se maîtrise en un jour", ko: "하루 만에 완벽 마스터 가능" },
          ],
          correct: 0,
        },
      ],
    },
  };
})(window);
