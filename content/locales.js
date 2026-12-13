// Homepages share the same controls. Each language also has its own short reading guide.
module.exports = {
    en: require('../src/english.json'),
    es: {
        name: 'Español', title: 'Molino de oración tibetano en línea', guide: 'Guía y preguntas frecuentes',
        back: 'Volver al molino', loading: 'Cargando el molino…', failed: 'Se necesita WebGL y conexión a internet. Vuelve a cargar la página.',
        spin: 'Desliza el dedo o arrastra hacia la izquierda para girar el molino.', settings: 'Personaliza tu molino', close: 'Cerrar',
        message: 'Mensaje', include: 'Incluir las oraciones tradicionales', preview: 'Vista previa', share: 'Compartir molino',
        qr: 'Código QR', card: 'Descargar tarjeta', reset: 'Restablecer', copied: 'Enlace copiado', copy: 'Copia este enlace',
        privacy: 'Cualquier persona con el enlace puede leer tu mensaje.', error: 'No se pudo crear la imagen. Prueba a compartir el enlace.',
        prayers: ['Que todos los seres sean felices y libres', 'Que todos los seres estén libres de sufrimiento', 'Que mis pensamientos, palabras y acciones contribuyan a la felicidad y la libertad de todos'],
        description: 'Gira un molino de oración tibetano en 3D gratis. Dedica unas palabras a alguien y descubre el significado del mantra Om Mani Padme Hum.',
        faq: [
            ['¿Qué es una rueda de oración?', 'También se llama molino de oración. Es un cilindro que gira sobre un eje. En su interior se enrollan hojas con mantras impresos. En el budismo tibetano, hacerlo girar con intención es una forma de recitar esos mantras.'],
            ['¿En qué sentido se gira?', 'Se suele girar en el sentido de las agujas del reloj. En la pantalla, mantén el giro rápido unos segundos para que aparezca una oración.'],
            ['¿Qué significa Om Mani Padme Hum?', 'Es el mantra de seis sílabas de Avalokiteshvara, el bodisatva de la compasión. La joya y el loto evocan la intención de ayudar y la sabiduría.'],
            ['¿Cómo envío una dedicatoria?', 'Pulsa el engranaje, escribe hasta 250 caracteres y elige Compartir molino. El mensaje aparecerá al abrir el enlace. No incluyas datos privados.']
        ]
    },
    fr: {
        name: 'Français', title: 'Moulin à prières tibétain en ligne', guide: 'Guide et questions fréquentes',
        back: 'Retour au moulin', loading: 'Chargement du moulin…', failed: 'WebGL et une connexion Internet sont nécessaires. Rechargez la page.',
        spin: 'Faites glisser le doigt ou la souris vers la gauche pour tourner le moulin.', settings: 'Personnaliser le moulin', close: 'Fermer',
        message: 'Message', include: 'Inclure les prières traditionnelles', preview: 'Aperçu', share: 'Partager le moulin',
        qr: 'Code QR', card: 'Télécharger la carte', reset: 'Réinitialiser', copied: 'Lien copié', copy: 'Copiez ce lien',
        privacy: 'Toute personne disposant du lien peut lire votre message.', error: 'Image indisponible. Essayez de partager le lien.',
        prayers: ['Que tous les êtres soient heureux et libres', 'Que tous les êtres soient libérés de la souffrance', 'Que mes pensées, mes paroles et mes actes contribuent au bonheur et à la liberté de tous'],
        description: 'Faites tourner gratuitement un moulin à prières tibétain en 3D, partagez une dédicace et découvrez le mantra Om Mani Padme Hum.',
        faq: [
            ['Que contient un moulin à prières ?', 'Le cylindre renferme des feuilles couvertes de mantras et enroulées autour d’un axe. Dans le bouddhisme tibétain, faire tourner le moulin avec une intention précise est une façon de réciter ces mantras.'],
            ['Dans quel sens le faire tourner ?', 'On le fait généralement tourner dans le sens des aiguilles d’une montre. À l’écran, maintenez une rotation rapide pendant quelques secondes pour lire une prière.'],
            ['Que signifie Om Mani Padme Hum ?', 'Ces six syllabes forment le mantra d’Avalokiteshvara, le bodhisattva de la compassion. Le joyau et le lotus évoquent la volonté d’aider et la sagesse.'],
            ['Comment envoyer une dédicace ?', 'Touchez la roue dentée, écrivez un message de 250 caractères maximum et choisissez Partager le moulin. Le texte apparaît à l’ouverture du lien. Évitez les informations privées.']
        ]
    },
    de: {
        name: 'Deutsch', title: 'Tibetische Gebetsmühle online', guide: 'Anleitung und häufige Fragen',
        back: 'Zur Gebetsmühle', loading: 'Gebetsmühle wird geladen…', failed: 'WebGL und eine Internetverbindung sind erforderlich. Bitte neu laden.',
        spin: 'Zum Drehen nach links wischen oder mit der Maus ziehen.', settings: 'Gebetsmühle gestalten', close: 'Schließen',
        message: 'Nachricht', include: 'Traditionelle Gebete einblenden', preview: 'Vorschau', share: 'Gebetsmühle teilen',
        qr: 'QR-Code', card: 'Karte herunterladen', reset: 'Zurücksetzen', copied: 'Link kopiert', copy: 'Link kopieren',
        privacy: 'Alle mit dem Link können deine Nachricht lesen.', error: 'Bild konnte nicht erstellt werden. Teile den Link.',
        prayers: ['Mögen alle Wesen glücklich und frei sein', 'Mögen alle Wesen frei von Leid sein', 'Mögen meine Gedanken, Worte und Taten zum Glück und zur Freiheit aller beitragen'],
        description: 'Drehe kostenlos eine tibetische Gebetsmühle in 3D, verschicke einen persönlichen Wunsch und erfahre mehr über das Mantra Om Mani Padme Hum.',
        faq: [
            ['Was steckt in einer Gebetsmühle?', 'Im Zylinder sind Papierstreifen mit Mantras um eine Achse gewickelt. Im tibetischen Buddhismus gilt das bewusste Drehen der Mühle als eine Form der Rezitation.'],
            ['In welche Richtung dreht man sie?', 'Üblich ist der Uhrzeigersinn. Auf dem Bildschirm erscheint ein Gebet, wenn du die Mühle einige Sekunden lang schnell drehst.'],
            ['Was bedeutet Om Mani Padme Hum?', 'Die sechs Silben sind das Mantra von Avalokiteshvara, dem Bodhisattva des Mitgefühls. Juwel und Lotus stehen für den Wunsch zu helfen und für Weisheit.'],
            ['Wie verschicke ich eine Widmung?', 'Tippe auf das Zahnrad, schreibe bis zu 250 Zeichen und wähle „Gebetsmühle teilen“. Der Text erscheint beim Öffnen des Links. Lass private Angaben weg.']
        ]
    },
    ru: {
        name: 'Русский', title: 'Тибетский молитвенный барабан онлайн', guide: 'Как пользоваться барабаном',
        back: 'К барабану', loading: 'Загрузка барабана…', failed: 'Нужны WebGL и доступ в интернет. Перезагрузите страницу.',
        spin: 'Проведите пальцем или потяните мышью влево, чтобы раскрутить барабан.', settings: 'Настроить барабан', close: 'Закрыть',
        message: 'Пожелание', include: 'Добавить традиционные молитвы', preview: 'Предпросмотр', share: 'Поделиться',
        qr: 'QR-код', card: 'Скачать открытку', reset: 'Сбросить настройки', copied: 'Ссылка скопирована', copy: 'Скопируйте ссылку',
        privacy: 'Ваше пожелание увидят все, у кого есть ссылка.', error: 'Не удалось создать изображение. Поделитесь ссылкой.',
        prayers: ['Пусть все существа будут счастливы и свободны', 'Пусть все существа освободятся от страданий', 'Пусть мои мысли, слова и поступки способствуют счастью и свободе всех существ'],
        description: 'Вращайте бесплатный тибетский молитвенный барабан в 3D, отправьте пожелание близкому человеку и узнайте о мантре Ом Мани Падме Хум.',
        faq: [
            ['Что внутри молитвенного барабана?', 'Внутри цилиндра вокруг оси намотана бумага с мантрами. В тибетском буддизме осознанное вращение барабана считается одним из способов чтения мантр.'],
            ['В какую сторону его вращают?', 'Обычно по часовой стрелке. Чтобы на экране появилась молитва, поддерживайте быстрое вращение несколько секунд.'],
            ['Что означает Ом Мани Падме Хум?', 'Это шестислоговая мантра Авалокитешвары, бодхисаттвы сострадания. Драгоценность и лотос символизируют стремление помогать другим и мудрость.'],
            ['Как отправить пожелание?', 'Нажмите на шестерёнку, введите до 250 символов и выберите «Поделиться». Получатель увидит текст при открытии ссылки. Не указывайте личные данные.']
        ]
    },
    zh: {
        name: '简体中文', title: '在线藏传佛教转经筒', guide: '使用指南与常见问题',
        back: '返回转经筒', loading: '正在加载转经筒…', failed: '请检查网络连接和 WebGL 支持，然后刷新页面。',
        spin: '向左滑动或用鼠标向左拖动，即可转动经筒。', settings: '定制转经筒', close: '关闭',
        message: '祝福语', include: '同时显示传统祈愿文', preview: '预览', share: '分享转经筒',
        qr: '二维码', card: '下载祝福卡', reset: '恢复默认设置', copied: '链接已复制', copy: '请复制此链接',
        privacy: '任何获得链接的人都能看到你的祝福语。', error: '图片生成失败，请分享链接。',
        prayers: ['愿一切众生幸福自在', '愿一切众生远离痛苦', '愿我的每一个念头、每一句话和每一次行动，都能为众生带来幸福与自由'],
        description: '免费转动三维藏式转经筒，写下祝福并与亲友分享，了解六字真言「唵嘛呢叭咪吽」的含义。',
        faq: [
            ['转经筒里装着什么？', '经筒内有绕着中轴卷起的纸张，上面印着重复的真言。在藏传佛教中，怀着善愿转动经筒，被视为持诵真言的一种方式。'],
            ['应该往哪个方向转？', '通常按顺时针方向转动。在屏幕上让经筒保持快速转动几秒钟，就能看到祈愿文。'],
            ['六字真言是什么意思？', '「唵嘛呢叭咪吽」是观世音菩萨的心咒。其中的宝珠和莲花象征利益众生的愿心与智慧。'],
            ['怎样分享祝福？', '点击齿轮图标，输入不超过 250 个字符的祝福语，然后选择「分享转经筒」。打开链接时就能看到祝福。请勿填写私人信息。']
        ]
    },
    ja: {
        name: '日本語', title: 'オンラインで回すチベットのマニ車', guide: '使い方とよくある質問',
        back: 'マニ車に戻る', loading: 'マニ車を読み込んでいます…', failed: 'WebGL とネット接続を確認して再読み込みしてください。',
        spin: '左にスワイプするか、マウスで左にドラッグして回します。', settings: 'マニ車をカスタマイズ', close: '閉じる',
        message: 'メッセージ', include: '従来の祈りの言葉も表示', preview: 'プレビュー', share: 'マニ車を共有',
        qr: 'QRコード', card: 'カードを保存', reset: '初期設定に戻す', copied: 'リンクをコピーしました', copy: 'リンクをコピーしてください',
        privacy: 'リンクを知っている人は誰でもメッセージを読めます。', error: '画像を作成できませんでした。リンクを共有してください。',
        prayers: ['すべての生きものが幸せで自由でありますように', 'すべての生きものが苦しみから解放されますように', '私の思いと言葉と行いが、すべての生きものの幸せと自由につながりますように'],
        description: 'チベット仏教のマニ車を無料で回せる3Dサイトです。大切な人に願いを送り、六字真言の意味を学べます。',
        faq: [
            ['マニ車の中には何が入っていますか？', '筒の中には、真言を繰り返し記した紙が軸に巻かれています。チベット仏教では、願いを込めて回すことも真言を唱える方法の一つとされています。'],
            ['どちら向きに回しますか？', '通常は時計回りです。画面上で数秒間速く回し続けると、祈りの言葉が表示されます。'],
            ['六字真言とは何ですか？', '「オン・マニ・ペメ・フム」は慈悲を体現する観音菩薩の真言です。宝珠と蓮の花は、人々を助けたいという願いと智慧を象徴します。'],
            ['願いを送るには？', '歯車を押し、250文字以内で入力して「マニ車を共有」を選びます。リンクを開くとメッセージが表示されます。個人情報は書かないでください。']
        ]
    },
    hi: {
        name: 'हिन्दी', title: 'ऑनलाइन तिब्बती प्रार्थना चक्र', guide: 'उपयोग और सामान्य प्रश्न',
        back: 'चक्र पर लौटें', loading: 'चक्र लोड हो रहा है…', failed: 'WebGL और इंटरनेट कनेक्शन की जाँच करके पेज दोबारा खोलें।',
        spin: 'चक्र घुमाने के लिए बाईं ओर स्वाइप करें या माउस से खींचें।', settings: 'अपना चक्र सजाएँ', close: 'बंद करें',
        message: 'संदेश', include: 'पारंपरिक प्रार्थनाएँ भी दिखाएँ', preview: 'झलक देखें', share: 'चक्र साझा करें',
        qr: 'क्यूआर कोड', card: 'कार्ड डाउनलोड करें', reset: 'मूल सेटिंग वापस लाएँ', copied: 'लिंक कॉपी हो गया', copy: 'यह लिंक कॉपी करें',
        privacy: 'जिसके पास लिंक है वह आपका संदेश पढ़ सकता है।', error: 'चित्र नहीं बन पाया। लिंक साझा करें।',
        prayers: ['सभी प्राणी सुखी और स्वतंत्र हों', 'सभी प्राणी दुख से मुक्त हों', 'मेरे विचार, वचन और कर्म सभी के सुख और स्वतंत्रता में योगदान दें'],
        description: 'तिब्बती प्रार्थना चक्र को मुफ़्त में 3D में घुमाएँ, शुभकामना भेजें और ॐ मणि पद्मे हूँ मंत्र का अर्थ जानें।',
        faq: [
            ['प्रार्थना चक्र में क्या होता है?', 'बेलन के अंदर धुरी पर कागज़ लिपटा होता है जिस पर मंत्र बार-बार छपे होते हैं। तिब्बती बौद्ध परंपरा में शुभ भाव से चक्र घुमाना मंत्र जपने का एक तरीका माना जाता है।'],
            ['चक्र किस दिशा में घुमाते हैं?', 'आमतौर पर घड़ी की सुइयों की दिशा में। स्क्रीन पर कुछ सेकंड तक चक्र तेज़ी से घुमाने पर प्रार्थना दिखाई देती है।'],
            ['ॐ मणि पद्मे हूँ का क्या अर्थ है?', 'यह करुणा के बोधिसत्त्व अवलोकितेश्वर का छह अक्षरों का मंत्र है। मणि और कमल दूसरों के हित की कामना और प्रज्ञा के प्रतीक हैं।'],
            ['शुभकामना कैसे भेजें?', 'सेटिंग का चिह्न दबाएँ, 250 अक्षरों तक का संदेश लिखें और “चक्र साझा करें” चुनें। लिंक खोलते ही संदेश दिखाई देगा। निजी जानकारी न लिखें।']
        ]
    }
};
