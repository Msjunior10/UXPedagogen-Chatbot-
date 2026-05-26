(function (root, factory) {
  const faqCatalog = factory()

  if (typeof module === 'object' && module.exports) {
    module.exports = { faqCatalog }
  }

  if (root) {
    root.faqCatalog = faqCatalog
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  return [
    {
      id: 'next-lesson',
      locales: {
        sv: { question: 'När är nästa lektion?', answer: 'Nästa lektion är på måndag kl. 09.00–12.00. Du hittar länken till lektionen i lärplattformen.' },
        en: { question: 'When is the next lesson?', answer: 'The next lesson is on Monday from 09:00 to 12:00. You can find the lesson link in the learning platform.' },
        syc: { question: 'ܐܡܬܝ ܐܝܬ ܠܩܛܝܢܐ ܐܚܪܝܬܐ؟', answer: 'ܠܩܛܝܢܐ ܐܚܪܝܬܐ ܐܝܬܝܗ̇ ܒܝܘܡ ܬܪܝܢ ܒܫܒܐ ܡܢ 09:00 ܥܕܡܐ ܠ 12:00. ܬܫܟܚ ܠܩܘܫܝܐ ܕܠܩܛܝܢܐ ܓܘ ܦܠܛܦܘܪܡܐ ܕܝܘܠܦܢܐ.' },
        ar: { question: 'متى يكون الدرس القادم؟', answer: 'الدرس القادم يوم الاثنين من الساعة 09:00 إلى 12:00. ستجد رابط الدرس في منصة التعلم.' },
        es: { question: 'Cuándo será la próxima clase?', answer: 'La próxima clase es el lunes de 09:00 a 12:00. Encontrarás el enlace en la plataforma educativa.' },
        fr: { question: 'Quand a lieu le prochain cours ?', answer: 'Le prochain cours a lieu lundi de 09h00 à 12h00. Vous trouverez le lien dans la plateforme pédagogique.' },
        de: { question: 'Wann ist die nächste Unterrichtseinheit?', answer: 'Die nächste Unterrichtseinheit ist am Montag von 09:00 bis 12:00 Uhr. Den Link finden Sie in der Lernplattform.' },
        it: { question: 'Quando si tiene la prossima lezione?', answer: 'La prossima lezione è lunedì dalle 09:00 alle 12:00. Trovi il link nella piattaforma di apprendimento.' },
        pt: { question: 'Quando é a próxima aula?', answer: 'A próxima aula é na segunda-feira, das 09:00 às 12:00. Você encontra o link na plataforma de aprendizagem.' },
        ru: { question: 'Когда следующее занятие?', answer: 'Следующее занятие состоится в понедельник с 09:00 до 12:00. Ссылку вы найдете на учебной платформе.' },
        zh: { question: '下一节课是什么时候？', answer: '下一节课在周一 09:00 到 12:00。你可以在学习平台中找到课程链接。' },
        ja: { question: '次の授業はいつですか？', answer: '次の授業は月曜日の 09:00 から 12:00 です。リンクは学習プラットフォームにあります。' },
        ko: { question: '다음 수업은 언제인가요?', answer: '다음 수업은 월요일 09:00부터 12:00까지입니다. 링크는 학습 플랫폼에서 확인할 수 있습니다.' }
      }
    },
    {
      id: 'course-material',
      locales: {
        sv: { question: 'Var hittar jag kursmaterialet?', answer: 'Kursmaterialet finns i lärplattformen under aktuell lektion. Där hittar du presentationer, uppgifter och länkar.' },
        en: { question: 'Where can I find the course material?', answer: 'The course material is in the learning platform under the current lesson. There you will find presentations, assignments, and links.' },
        syc: { question: 'ܐܝܟܐ ܬܫܟܚ ܐܢܐ ܠܡܛܪܝܠܐ ܕܟܘܪܣܐ؟', answer: 'ܡܛܪܝܠܐ ܕܟܘܪܣܐ ܐܝܬ ܓܘ ܦܠܛܦܘܪܡܐ ܕܝܘܠܦܢܐ ܬܚܝܬ ܠܩܛܝܢܐ ܕܗܫܐ. ܬܡܢ ܬܫܟܚ ܦܪܙܢܛܝܫܢ̈ܐ، ܡܘܬܒ̈ܐ ܘܩܘܫ̈ܝܐ.' },
        ar: { question: 'أين أجد مواد المقرر؟', answer: 'مواد المقرر موجودة في منصة التعلم تحت الدرس الحالي. هناك ستجد العروض والواجبات والروابط.' },
        es: { question: 'Dónde puedo encontrar el material del curso?', answer: 'El material del curso está en la plataforma educativa, dentro de la lección actual. Allí encontrarás presentaciones, tareas y enlaces.' },
        fr: { question: 'Où trouver le matériel du cours ?', answer: 'Le matériel du cours se trouve dans la plateforme pédagogique sous la leçon en cours. Vous y trouverez présentations, devoirs et liens.' },
        de: { question: 'Wo finde ich das Kursmaterial?', answer: 'Das Kursmaterial befindet sich in der Lernplattform unter der aktuellen Lektion. Dort finden Sie Präsentationen, Aufgaben und Links.' },
        it: { question: 'Dove trovo il materiale del corso?', answer: 'Il materiale del corso si trova nella piattaforma di apprendimento sotto la lezione attuale. Lì trovi presentazioni, compiti e link.' },
        pt: { question: 'Onde encontro o material do curso?', answer: 'O material do curso está na plataforma de aprendizagem na lição atual. Lá você encontra apresentações, tarefas e links.' },
        ru: { question: 'Где найти материалы курса?', answer: 'Материалы курса находятся на учебной платформе в разделе текущего занятия. Там вы найдете презентации, задания и ссылки.' },
        zh: { question: '我在哪里可以找到课程资料？', answer: '课程资料在学习平台的当前课程部分。你可以在那里找到演示文稿、作业和链接。' },
        ja: { question: 'コース資料はどこにありますか？', answer: 'コース資料は学習プラットフォームの現在の授業の項目にあります。プレゼン資料、課題、リンクを確認できます。' },
        ko: { question: '수업 자료는 어디에서 찾을 수 있나요?', answer: '수업 자료는 학습 플랫폼의 현재 수업 항목에 있습니다. 발표 자료, 과제, 링크를 সেখানে 확인할 수 있습니다.' }
      }
    },
    {
      id: 'assignment-deadline',
      locales: {
        sv: { question: 'När ska uppgiften lämnas in?', answer: 'Uppgiften ska lämnas in senast fredag kl. 23.59. Kontrollera alltid exakt datum i uppgiftsbeskrivningen.' },
        en: { question: 'When is the assignment due?', answer: 'The assignment must be submitted by Friday at 23:59. Always check the exact date in the assignment description.' },
        syc: { question: 'ܐܡܬܝ ܙܕܩ ܕܬܫܬܕܪ ܡܘܬܒܐ؟', answer: 'ܙܕܩ ܕܬܫܬܕܪ ܡܘܬܒܐ ܥܕܡܐ ܠܥܪܘܒܬܐ 23:59. ܚܙܝ ܟܠ ܙܒܢ ܠܬܐܪܝܟܐ ܬܪܝܨܐ ܓܘ ܬܘܫܥܝܬܐ ܕܡܘܬܒܐ.' },
        ar: { question: 'متى يجب تسليم الواجب؟', answer: 'يجب تسليم الواجب قبل يوم الجمعة الساعة 23:59. تحقق دائماً من التاريخ الدقيق في وصف الواجب.' },
        es: { question: 'Cuál es la fecha límite de entrega de la tarea?', answer: 'La tarea debe entregarse antes del viernes a las 23:59. Revisa siempre la fecha exacta en la descripción de la tarea.' },
        fr: { question: 'Quand faut-il rendre le devoir ?', answer: 'Le devoir doit être remis au plus tard vendredi à 23h59. Vérifiez toujours la date exacte dans l’énoncé.' },
        de: { question: 'Wann muss die Aufgabe abgegeben werden?', answer: 'Die Aufgabe muss spätestens am Freitag um 23:59 abgegeben werden. Prüfen Sie immer das genaue Datum in der Aufgabenbeschreibung.' },
        it: { question: 'Quando va consegnato il compito?', answer: 'Il compito deve essere consegnato entro venerdì alle 23:59. Controlla sempre la data esatta nella descrizione del compito.' },
        pt: { question: 'Quando a tarefa deve ser entregue?', answer: 'A tarefa deve ser enviada até sexta-feira às 23:59. Verifique sempre a data exata na descrição da tarefa.' },
        ru: { question: 'Когда нужно сдать задание?', answer: 'Задание нужно сдать не позднее пятницы 23:59. Всегда проверяйте точную дату в описании задания.' },
        zh: { question: '作业什么时候截止？', answer: '作业最晚需要在周五 23:59 前提交。请始终查看作业说明中的准确日期。' },
        ja: { question: '課題の締め切りはいつですか？', answer: '課題は金曜日の 23:59 までに提出する必要があります。正確な日付は課題説明で必ず確認してください。' },
        ko: { question: '과제 제출 마감은 언제인가요?', answer: '과제는 금요일 23:59까지 제출해야 합니다. 정확한 날짜는 과제 설명에서 항상 확인하세요.' }
      }
    },
    {
      id: 'submit-assignment',
      locales: {
        sv: { question: 'Hur lämnar jag in min uppgift?', answer: 'Du lämnar in uppgiften i lärplattformen genom att ladda upp filen eller klistra in länken till din prototyp.' },
        en: { question: 'How do I submit my assignment?', answer: 'You submit the assignment in the learning platform by uploading the file or pasting the link to your prototype.' },
        syc: { question: 'ܐܝܟܢܐ ܫܕܪ ܐܢܐ ܠܡܘܬܒܝ؟', answer: 'ܡܫܕܪ ܐܢܬ ܠܡܘܬܒܐ ܓܘ ܦܠܛܦܘܪܡܐ ܕܝܘܠܦܢܐ ܒܡܣܩܬ ܦܝܠܐ ܐܘ ܒܕܒܩܬ ܩܘܫܝܐ ܕܦܪܘܛܘܬܐܝܦܟ.' },
        ar: { question: 'كيف أسلم واجبي؟', answer: 'تقوم بتسليم الواجب في منصة التعلم عن طريق رفع الملف أو لصق رابط النموذج الأولي.' },
        es: { question: 'Cómo debo entregar mi tarea?', answer: 'Entregas la tarea en la plataforma educativa subiendo el archivo o pegando el enlace a tu prototipo.' },
        fr: { question: 'Comment rendre mon devoir ?', answer: 'Vous remettez votre devoir dans la plateforme pédagogique en téléversant le fichier ou en collant le lien vers votre prototype.' },
        de: { question: 'Wie reiche ich meine Aufgabe ein?', answer: 'Sie reichen die Aufgabe in der Lernplattform ein, indem Sie die Datei hochladen oder den Link zu Ihrem Prototyp einfügen.' },
        it: { question: 'Come consegno il mio compito?', answer: 'Consegni il compito nella piattaforma caricando il file oppure incollando il link al tuo prototipo.' },
        pt: { question: 'Como entrego minha tarefa?', answer: 'Você entrega a tarefa na plataforma de aprendizagem enviando o arquivo ou colando o link do seu protótipo.' },
        ru: { question: 'Как отправить задание?', answer: 'Вы отправляете задание на учебной платформе, загрузив файл или вставив ссылку на прототип.' },
        zh: { question: '我如何提交作业？', answer: '你可以在学习平台中上传文件，或粘贴你的原型链接来提交作业。' },
        ja: { question: '課題はどうやって提出しますか？', answer: '学習プラットフォームでファイルをアップロードするか、プロトタイプへのリンクを貼り付けて提出します。' },
        ko: { question: '과제는 어떻게 제출하나요?', answer: '학습 플랫폼에서 파일을 업로드하거나 프로토타입 링크를 붙여 넣어 제출합니다.' }
      }
    },
    {
      id: 'late-submission',
      locales: {
        sv: { question: 'Vad händer om jag lämnar in för sent?', answer: 'Om du lämnar in sent kan läraren behöva bedöma uppgiften vid nästa kompletteringstillfälle. Kontakta läraren om du är osäker.' },
        en: { question: 'What happens if I submit late?', answer: 'If you submit late, the teacher may need to assess the assignment at the next completion opportunity. Contact the teacher if you are unsure.' },
        syc: { question: 'ܡܢܐ ܗܘܐ ܐܢ ܫܕܪ ܐܢܐ ܒܚܪܬܐ؟', answer: 'ܐܢ ܡܫܕܪ ܐܢܬ ܒܚܪܬܐ، ܡܨܐ ܕܡܠܦܢܐ ܣܢܝܩ ܠܡܒܚܢ ܠܡܘܬܒܐ ܒܦܘܪܣܐ ܐܚܪܬܐ ܕܬܘܩܢܐ. ܩܪܝ ܠܡܠܦܢܐ ܐܢ ܠܐ ܒܪܝܪ ܠܟ.' },
        ar: { question: 'ماذا يحدث إذا سلمت متأخراً؟', answer: 'إذا قمت بالتسليم متأخراً فقد يحتاج المعلم إلى تقييم الواجب في فرصة الاستكمال التالية. تواصل مع المعلم إذا كنت غير متأكد.' },
        es: { question: 'Qué ocurre si entrego la tarea tarde?', answer: 'Si entregas tarde, el profesor puede evaluar la tarea en la siguiente oportunidad de recuperación. Contacta al profesor si no estás seguro.' },
        fr: { question: 'Que se passe-t-il si je rends en retard ?', answer: 'Si vous rendez en retard, l’enseignant devra peut-être évaluer le devoir lors de la prochaine session de rattrapage. Contactez l’enseignant en cas de doute.' },
        de: { question: 'Was passiert bei verspäteter Abgabe?', answer: 'Bei verspäteter Abgabe muss die Lehrkraft die Aufgabe eventuell beim nächsten Ergänzungstermin bewerten. Kontaktieren Sie die Lehrkraft, wenn Sie unsicher sind.' },
        it: { question: 'Cosa succede se consegno in ritardo?', answer: 'Se consegni in ritardo, il docente potrebbe valutare il compito alla prossima occasione di integrazione. Contatta il docente se hai dubbi.' },
        pt: { question: 'O que acontece se eu entregar atrasado?', answer: 'Se você entregar atrasado, o professor talvez precise avaliar a tarefa na próxima oportunidade de complementação. Entre em contato com o professor se tiver dúvidas.' },
        ru: { question: 'Что будет, если я сдам поздно?', answer: 'Если вы сдадите поздно, преподавателю, возможно, придется оценить задание на следующем этапе доработки. Свяжитесь с преподавателем, если не уверены.' },
        zh: { question: '如果我迟交会怎样？', answer: '如果你迟交，老师可能需要在下一次补交机会时再评估你的作业。如有疑问，请联系老师。' },
        ja: { question: '遅れて提出するとどうなりますか？', answer: '提出が遅れると、教員は次の補完機会で課題を評価する必要がある場合があります。不明な場合は教員に連絡してください。' },
        ko: { question: '늦게 제출하면 어떻게 되나요?', answer: '늦게 제출하면 교사가 다음 보완 기회 때 과제를 평가해야 할 수 있습니다. 확실하지 않다면 교사에게 문의하세요.' }
      }
    },
    {
      id: 'pass-requirements',
      locales: {
        sv: { question: 'Vad krävs för godkänt?', answer: 'För godkänt behöver du följa uppgiftens instruktioner, visa att du förstått centrala begrepp och lämna in ett komplett arbete.' },
        en: { question: 'What is required to pass?', answer: 'To pass, you need to follow the assignment instructions, show that you understand the key concepts, and submit a complete piece of work.' },
        syc: { question: 'ܡܢܐ ܙܕܩ ܠܡܥܒܪ؟', answer: 'ܠܡܥܒܪ ܙܕܩ ܕܬܛܥܐ ܒܬܘܪ̈ܨܐ ܕܡܘܬܒܐ، ܕܬܚܘܐ ܕܦܗܝܡ ܐܢܬ ܠܡܘܢܚ̈ܐ ܐܣܝ̈ܣܝܐ ܘܕܬܫܕܪ ܥܒܕܐ ܓܡܝܪܐ.' },
        ar: { question: 'ما المطلوب للنجاح؟', answer: 'للنجاح يجب عليك اتباع تعليمات الواجب، وإظهار فهمك للمفاهيم الأساسية، وتسليم عمل مكتمل.' },
        es: { question: 'Qué necesito para aprobar?', answer: 'Para aprobar, debes seguir las instrucciones de la tarea, demostrar que entiendes los conceptos clave y entregar un trabajo completo.' },
        fr: { question: 'Que faut-il pour réussir ?', answer: 'Pour réussir, vous devez suivre les consignes, montrer que vous comprenez les concepts clés et rendre un travail complet.' },
        de: { question: 'Was ist für ein Bestehen erforderlich?', answer: 'Zum Bestehen müssen Sie die Aufgabenanweisungen befolgen, zeigen, dass Sie die zentralen Begriffe verstehen, und eine vollständige Arbeit abgeben.' },
        it: { question: 'Cosa serve per essere promosso?', answer: 'Per superare l’attività devi seguire le istruzioni, dimostrare di aver capito i concetti chiave e consegnare un lavoro completo.' },
        pt: { question: 'O que é necessário para ser aprovado?', answer: 'Para ser aprovado, você precisa seguir as instruções da tarefa, mostrar que entende os conceitos principais e entregar um trabalho completo.' },
        ru: { question: 'Что нужно для зачета?', answer: 'Для зачета нужно следовать инструкциям задания, показать понимание ключевых понятий и сдать полноценную работу.' },
        zh: { question: '通过需要满足什么要求？', answer: '要通过，你需要遵循作业要求，展示你理解核心概念，并提交一份完整的作品。' },
        ja: { question: '合格するには何が必要ですか？', answer: '合格するには、課題の指示に従い、重要な概念を理解していることを示し、完成した提出物を出す必要があります。' },
        ko: { question: '통과하려면 무엇이 필요한가요?', answer: '통과하려면 과제 지침을 따르고, 핵심 개념을 이해했음을 보여 주며, 완전한 결과물을 제출해야 합니다.' }
      }
    },
    {
      id: 'high-grade',
      locales: {
        sv: { question: 'Vad krävs för väl godkänt?', answer: 'För väl godkänt behöver arbetet vara mer självständigt, väl motiverat och tydligt kopplat till UX-principer, användarbehov och designval.' },
        en: { question: 'What is required for a high grade?', answer: 'For a high grade, the work needs to be more independent, well motivated, and clearly connected to UX principles, user needs, and design decisions.' },
        syc: { question: 'ܡܢܐ ܙܕܩ ܠܕܪܓܐ ܪܡܬܐ؟', answer: 'ܠܕܪܓܐ ܪܡܬܐ ܙܕܩ ܕܥܒܕܐ ܢܗܘܐ ܝܬܝܪ ܒܢܦܫܗ، ܡܢܡܩ ܛܒ ܘܩܫܝܪ ܒܓܠܝܐ ܠܥܩܪ̈ܐ ܕ UX، ܠܣܢܝܩܘܬܐ ܕܡܫܬܡܫܢ̈ܐ ܘܠܓܒܝ̈ܐ ܕܕܝܙܝܢ.' },
        ar: { question: 'ما المطلوب للحصول على درجة عالية؟', answer: 'للحصول على درجة عالية يجب أن يكون العمل أكثر استقلالية، ومبرراً بشكل جيد، ومرتبطاً بوضوح بمبادئ UX واحتياجات المستخدم وقرارات التصميم.' },
        es: { question: 'Qué se necesita para una nota alta?', answer: 'Para una nota alta, el trabajo debe ser más independiente, estar bien justificado y mostrar una conexión clara con los principios de UX, las necesidades del usuario y las decisiones de diseño.' },
        fr: { question: 'Que faut-il pour obtenir une très bonne note ?', answer: 'Pour une très bonne note, le travail doit être plus autonome, bien justifié et clairement lié aux principes UX, aux besoins des utilisateurs et aux choix de design.' },
        de: { question: 'Was ist für eine sehr gute Note erforderlich?', answer: 'Für eine sehr gute Note muss die Arbeit eigenständiger, gut begründet und klar mit UX-Prinzipien, Nutzerbedürfnissen und Designentscheidungen verknüpft sein.' },
        it: { question: 'Cosa serve per un voto alto?', answer: 'Per un voto alto il lavoro deve essere più autonomo, ben motivato e chiaramente collegato ai principi UX, ai bisogni degli utenti e alle scelte di design.' },
        pt: { question: 'O que é necessário para uma nota alta?', answer: 'Para uma nota alta, o trabalho precisa ser mais independente, bem fundamentado e claramente ligado aos princípios de UX, às necessidades do usuário e às decisões de design.' },
        ru: { question: 'Что нужно для высокой оценки?', answer: 'Для высокой оценки работа должна быть более самостоятельной, хорошо обоснованной и явно связанной с UX-принципами, потребностями пользователей и дизайнерскими решениями.' },
        zh: { question: '获得高分需要什么？', answer: '要获得高分，作品需要更独立、论证更充分，并清楚体现与 UX 原则、用户需求和设计决策的联系。' },
        ja: { question: '高評価を取るには何が必要ですか？', answer: '高評価を得るには、より自立的で、十分な根拠があり、UX 原則・ユーザーのニーズ・デザイン判断とのつながりが明確である必要があります。' },
        ko: { question: '높은 평가를 받으려면 무엇이 필요한가요?', answer: '높은 평가를 받으려면 작업이 더 독립적이고, 근거가 분명하며, UX 원칙, 사용자 요구, 디자인 선택과의 연결이 명확해야 합니다.' }
      }
    },
    {
      id: 'use-ai',
      locales: {
        sv: { question: 'Får jag använda AI i uppgiften?', answer: 'Ja, AI kan användas som stöd för idéer, struktur och reflektion. Men du behöver själv förstå, bearbeta och kunna förklara ditt arbete.' },
        en: { question: 'Can I use AI in the assignment?', answer: 'Yes, AI can be used as support for ideas, structure, and reflection. But you need to understand, process, and be able to explain your own work.' },
        syc: { question: 'ܡܨܐ ܐܢܐ ܕܐܫܬܡܫ ܒ AI ܓܘ ܡܘܬܒܐ؟', answer: 'ܐܝܢ، AI ܡܨܐ ܕܢܫܬܡܫ ܐܝܟ ܥܘܕܪܢܐ ܠܪ̈ܥܝܢܐ، ܠܒܢܝܢܐ ܘܠܗܪܓܐ. ܐܠܐ ܙܕܩ ܕܐܢܬ ܒܢܦܫܟ ܬܦܗܡ، ܬܥܒܕ ܘܬܨܐ ܕܬܦܫܩ ܠܥܒܕܟ.' },
        ar: { question: 'هل يمكنني استخدام الذكاء الاصطناعي في الواجب؟', answer: 'نعم، يمكن استخدام الذكاء الاصطناعي كدعم للأفكار والبنية والتأمل. لكن يجب أن تفهم عملك بنفسك وأن تعالجه وتستطيع شرحه.' },
        es: { question: 'Puedo usar IA en la tarea?', answer: 'Sí, la IA puede utilizarse como apoyo para ideas, estructura y reflexión. Pero debes comprender, procesar y poder explicar tu propio trabajo.' },
        fr: { question: 'Puis-je utiliser l’IA dans le devoir ?', answer: 'Oui, l’IA peut être utilisée comme soutien pour les idées, la structure et la réflexion. Mais vous devez comprendre, traiter et pouvoir expliquer votre propre travail.' },
        de: { question: 'Darf ich KI in der Aufgabe verwenden?', answer: 'Ja, KI kann zur Unterstützung von Ideen, Struktur und Reflexion verwendet werden. Sie müssen Ihre Arbeit jedoch selbst verstehen, bearbeiten und erklären können.' },
        it: { question: 'Posso usare l’IA nel compito?', answer: 'Sì, l’IA può essere usata come supporto per idee, struttura e riflessione. Però devi capire, elaborare e saper spiegare il tuo lavoro.' },
        pt: { question: 'Posso usar IA na tarefa?', answer: 'Sim, a IA pode ser usada como apoio para ideias, estrutura e reflexão. Mas você precisa compreender, elaborar e ser capaz de explicar o seu trabalho.' },
        ru: { question: 'Можно ли использовать ИИ в задании?', answer: 'Да, ИИ можно использовать как поддержку для идей, структуры и рефлексии. Но вы должны сами понимать, перерабатывать и уметь объяснить свою работу.' },
        zh: { question: '我可以在作业中使用 AI 吗？', answer: '可以，AI 可以作为想法、结构和反思的辅助工具。但你必须真正理解、加工并能够解释自己的作品。' },
        ja: { question: '課題で AI を使ってもよいですか？', answer: 'はい。AI はアイデア出し、構成、振り返りの補助として使えます。ただし、自分で理解し、整理し、説明できる必要があります。' },
        ko: { question: '과제에 AI를 사용해도 되나요?', answer: '네, AI는 아이디어, 구조, 성찰을 돕는 용도로 사용할 수 있습니다. 하지만 자신의 작업을 스스로 이해하고 설명할 수 있어야 합니다.' }
      }
    },
    {
      id: 'prototype-finished',
      locales: {
        sv: { question: 'Måste prototypen vara färdigdesignad?', answer: 'Prototypen behöver inte vara perfekt, men den ska vara tydlig, testbar och visa hur användaren rör sig genom flödet.' },
        en: { question: 'Does the prototype need to be fully designed?', answer: 'The prototype does not need to be perfect, but it should be clear, testable, and show how the user moves through the flow.' },
        syc: { question: 'ܙܕܩ ܕܦܪܘܛܘܬܐܝܦ ܢܗܘܐ ܓܡܝܪ ܒܕܝܙܝܢ؟', answer: 'ܦܪܘܛܘܬܐܝܦ ܠܐ ܙܕܩ ܕܢܗܘܐ ܓܡܝܪ، ܐܠܐ ܙܕܩ ܕܢܗܘܐ ܓܠܝܐ، ܒܪ ܒܘܚܪܢܐ ܘܕܢܚܘܐ ܐܝܟܢܐ ܡܫܬܡܫܢܐ ܥܒܪ ܓܘ ܡܣܠܩܐ.' },
        ar: { question: 'هل يجب أن يكون النموذج الأولي مكتملاً في التصميم؟', answer: 'لا يجب أن يكون النموذج الأولي مثالياً، لكن يجب أن يكون واضحاً وقابلاً للاختبار ويبين كيف يتحرك المستخدم خلال التدفق.' },
        es: { question: 'La maqueta debe estar completamente diseñada?', answer: 'La maqueta no tiene que ser perfecta, pero sí debe ser clara, comprobable y mostrar cómo se mueve el usuario por el flujo.' },
        fr: { question: 'Le prototype doit-il être entièrement finalisé ?', answer: 'Le prototype n’a pas besoin d’être parfait, mais il doit être clair, testable et montrer comment l’utilisateur se déplace dans le parcours.' },
        de: { question: 'Muss der Prototyp vollständig gestaltet sein?', answer: 'Der Prototyp muss nicht perfekt sein, sollte aber klar, testbar und nachvollziehbar zeigen, wie sich der Nutzer durch den Ablauf bewegt.' },
        it: { question: 'Il prototipo deve essere completamente progettato?', answer: 'Il prototipo non deve essere perfetto, ma deve essere chiaro, testabile e mostrare come l’utente si muove nel flusso.' },
        pt: { question: 'O protótipo precisa estar totalmente finalizado?', answer: 'O protótipo não precisa ser perfeito, mas deve ser claro, testável e mostrar como o usuário percorre o fluxo.' },
        ru: { question: 'Должен ли прототип быть полностью готовым?', answer: 'Прототип не обязан быть идеальным, но он должен быть понятным, проверяемым и показывать путь пользователя по сценарию.' },
        zh: { question: '原型必须完全设计好吗？', answer: '原型不需要完美，但应该清晰、可测试，并展示用户如何在流程中移动。' },
        ja: { question: 'プロトタイプは完全に作り込む必要がありますか？', answer: 'プロトタイプは完璧である必要はありませんが、明確で、テスト可能で、ユーザーがフローをどう進むかを示す必要があります。' },
        ko: { question: '프로토타입은 완전히 디자인되어야 하나요?', answer: '프로토타입이 완벽할 필요는 없지만, 명확하고 테스트 가능해야 하며 사용자가 흐름을 어떻게 이동하는지 보여 주어야 합니다.' }
      }
    },
    {
      id: 'figma-link',
      locales: {
        sv: { question: 'Var hittar jag Figma-länken?', answer: 'I Figma klickar du på Share uppe till höger. Kontrollera att länken är inställd så att läraren kan öppna och granska filen.' },
        en: { question: 'Where do I find the Figma link?', answer: 'In Figma, click Share in the top-right corner. Make sure the link settings allow the teacher to open and review the file.' },
        syc: { question: 'ܐܝܟܐ ܬܫܟܚ ܐܢܐ ܠܩܘܫܝܐ ܕ Figma؟', answer: 'ܓܘ Figma ܙܕܩ ܕܬܢܩܘܫ ܥܠ Share ܒܥܠ ܝܡܝܢܐ. ܒܕܘܩ ܕܩܘܫܝܐ ܡܬܬܩܢ ܗܟܢܐ ܕܡܠܦܢܐ ܢܨܐ ܕܢܦܬܚ ܘܢܒܚܢ ܠܦܝܠܐ.' },
        ar: { question: 'أين أجد رابط Figma؟', answer: 'في Figma اضغط على Share في أعلى اليمين. تأكد من إعداد الرابط بحيث يستطيع المعلم فتح الملف ومراجعته.' },
        es: { question: 'Dónde encuentro el enlace de Figma?', answer: 'En Figma, haz clic en Share en la esquina superior derecha. Asegúrate de que la configuración permita al profesor abrir y revisar el archivo.' },
        fr: { question: 'Où trouver le lien Figma ?', answer: 'Dans Figma, cliquez sur Share en haut à droite. Vérifiez que les paramètres du lien permettent à l’enseignant d’ouvrir et de consulter le fichier.' },
        de: { question: 'Wo finde ich den Figma-Link?', answer: 'Klicken Sie in Figma oben rechts auf Share. Stellen Sie sicher, dass die Linkfreigabe so eingestellt ist, dass die Lehrkraft die Datei öffnen und prüfen kann.' },
        it: { question: 'Dove trovo il link di Figma?', answer: 'In Figma clicca su Share in alto a destra. Verifica che il link permetta al docente di aprire e controllare il file.' },
        pt: { question: 'Onde encontro o link do Figma?', answer: 'No Figma, clique em Share no canto superior direito. Verifique se o link permite que o professor abra e revise o arquivo.' },
        ru: { question: 'Где найти ссылку Figma?', answer: 'В Figma нажмите Share в правом верхнем углу. Убедитесь, что настройки ссылки позволяют преподавателю открыть и проверить файл.' },
        zh: { question: '我在哪里可以找到 Figma 链接？', answer: '在 Figma 中点击右上角的 Share。请确认链接权限允许老师打开并查看该文件。' },
        ja: { question: 'Figma のリンクはどこにありますか？', answer: 'Figma の右上にある Share をクリックします。教員がファイルを開いて確認できる設定になっていることを確認してください。' },
        ko: { question: 'Figma 링크는 어디에서 찾나요?', answer: 'Figma 오른쪽 위의 Share를 클릭하세요. 교사가 파일을 열고 검토할 수 있도록 링크 설정을 확인하세요.' }
      }
    },
    {
      id: 'figma-link-not-working',
      locales: {
        sv: { question: 'Vad gör jag om Figma-länken inte fungerar?', answer: 'Kontrollera delningsinställningarna i Figma. Testa gärna länken i ett privat webbläsarfönster innan du lämnar in.' },
        en: { question: 'What do I do if the Figma link does not work?', answer: 'Check the sharing settings in Figma. It is a good idea to test the link in a private browser window before you submit.' },
        syc: { question: 'ܡܢܐ ܥܒܕ ܐܢ ܩܘܫܝܐ ܕ Figma ܠܐ ܦܠܚ؟', answer: 'ܒܕܘܩ ܬܘܪ̈ܨܐ ܕܫܘܬܦܘܬܐ ܓܘ Figma. ܛܒ ܐܝܬ ܕܬܢܣܐ ܠܩܘܫܝܐ ܓܘ ܟܘܬܐ ܦܪܝܫܬܐ ܕܒܪܘܙܪܐ ܩܕܡ ܕܡܫܬܕܪ.' },
        ar: { question: 'ماذا أفعل إذا لم يعمل رابط Figma؟', answer: 'تحقق من إعدادات المشاركة في Figma. من الجيد اختبار الرابط في نافذة تصفح خاصة قبل التسليم.' },
        es: { question: 'Qué hago si el enlace de Figma no funciona?', answer: 'Revisa la configuración de uso compartido en Figma. Es buena idea probar el enlace en una ventana privada antes de entregar.' },
        fr: { question: 'Que faire si le lien Figma ne fonctionne pas ?', answer: 'Vérifiez les paramètres de partage dans Figma. Il est conseillé de tester le lien dans une fenêtre privée avant de rendre.' },
        de: { question: 'Was mache ich, wenn der Figma-Link nicht funktioniert?', answer: 'Prüfen Sie die Freigabeeinstellungen in Figma. Testen Sie den Link am besten in einem privaten Browserfenster, bevor Sie abgeben.' },
        it: { question: 'Cosa faccio se il link di Figma non funziona?', answer: 'Controlla le impostazioni di condivisione in Figma. È consigliabile testare il link in una finestra privata prima della consegna.' },
        pt: { question: 'O que faço se o link do Figma não funcionar?', answer: 'Verifique as configurações de compartilhamento no Figma. É uma boa ideia testar o link em uma janela privada antes de enviar.' },
        ru: { question: 'Что делать, если ссылка Figma не работает?', answer: 'Проверьте настройки доступа в Figma. Перед отправкой лучше протестировать ссылку в приватном окне браузера.' },
        zh: { question: '如果 Figma 链接无法使用怎么办？', answer: '请检查 Figma 中的共享设置。提交前最好在隐私浏览窗口中测试一下链接。' },
        ja: { question: 'Figma のリンクが機能しない場合はどうすればよいですか？', answer: 'Figma の共有設定を確認してください。提出前にシークレットウィンドウでリンクを試すのがおすすめです。' },
        ko: { question: 'Figma 링크가 작동하지 않으면 어떻게 하나요?', answer: 'Figma의 공유 설정을 확인하세요. 제출 전에 시크릿 브라우저 창에서 링크를 테스트해 보는 것이 좋습니다.' }
      }
    },
    {
      id: 'contact-teacher',
      locales: {
        sv: { question: 'Hur kontaktar jag läraren?', answer: 'Du kontaktar läraren via meddelandefunktionen i lärplattformen eller via e-postadressen i kursinformationen.' },
        en: { question: 'How do I contact the teacher?', answer: 'You can contact the teacher through the messaging function in the learning platform or through the email address in the course information.' },
        syc: { question: 'ܐܝܟܢܐ ܩܪܝ ܐܢܐ ܠܡܠܦܢܐ؟', answer: 'ܡܨܐ ܐܢܬ ܕܬܩܪܐ ܠܡܠܦܢܐ ܒܝܕ ܦܘܢܩܫܝܐ ܕܐܓܪ̈ܬܐ ܓܘ ܦܠܛܦܘܪܡܐ ܕܝܘܠܦܢܐ ܐܘ ܒܝܕ ܐܕܪܣܐ ܕܐܝܡܝܠ ܕܓܘ ܡܝܕܥܐ ܕܟܘܪܣܐ.' },
        ar: { question: 'كيف أتواصل مع المعلم؟', answer: 'يمكنك التواصل مع المعلم عبر خاصية الرسائل في منصة التعلم أو عبر عنوان البريد الإلكتروني الموجود في معلومات المقرر.' },
        es: { question: 'Cómo contacto al profesor?', answer: 'Puedes contactar al profesor mediante la función de mensajes de la plataforma o mediante la dirección de correo del curso.' },
        fr: { question: 'Comment contacter l’enseignant ?', answer: 'Vous pouvez contacter l’enseignant via la messagerie de la plateforme pédagogique ou via l’adresse e-mail indiquée dans les informations du cours.' },
        de: { question: 'Wie kontaktiere ich die Lehrkraft?', answer: 'Sie können die Lehrkraft über die Nachrichtenfunktion der Lernplattform oder über die E-Mail-Adresse in den Kursinformationen kontaktieren.' },
        it: { question: 'Come contatto il docente?', answer: 'Puoi contattare il docente tramite la funzione messaggi della piattaforma oppure tramite l’indirizzo e-mail nelle informazioni del corso.' },
        pt: { question: 'Como entro em contato com o professor?', answer: 'Você pode entrar em contato com o professor pela função de mensagens da plataforma ou pelo endereço de e-mail nas informações do curso.' },
        ru: { question: 'Как связаться с преподавателем?', answer: 'Вы можете связаться с преподавателем через функцию сообщений на платформе или по адресу электронной почты в информации о курсе.' },
        zh: { question: '我如何联系老师？', answer: '你可以通过学习平台中的消息功能联系老师，或者使用课程信息中提供的电子邮件地址。' },
        ja: { question: '教員にはどう連絡すればよいですか？', answer: '学習プラットフォームのメッセージ機能、またはコース情報に記載されたメールアドレスから連絡できます。' },
        ko: { question: '교사에게 어떻게 연락하나요?', answer: '학습 플랫폼의 메시지 기능이나 과정 정보에 있는 이메일 주소를 통해 교사에게 연락할 수 있습니다.' }
      }
    },
    {
      id: 'sick',
      locales: {
        sv: { question: 'Vad gör jag om jag är sjuk?', answer: 'Meddela frånvaro enligt skolans rutiner. Läs sedan igenom materialet från lektionen och kontakta läraren om du behöver stöd.' },
        en: { question: 'What should I do if I am sick?', answer: 'Report your absence according to the school procedures. Then review the lesson material and contact the teacher if you need support.' },
        syc: { question: 'ܡܢܐ ܥܒܕ ܐܢ ܐܢܐ ܟܪܝܗܐ؟', answer: 'ܚܘܐ ܥܠ ܥܕܪܐ ܕܠܐ ܐܬܝܬ ܐܝܟ ܛܟܣ̈ܐ ܕܒܝܬ ܣܦܪܐ. ܒܬܪ ܗܢܐ ܩܪܝ ܡܛܪܝܠܐ ܕܠܩܛܝܢܐ ܘܩܪܝ ܠܡܠܦܢܐ ܐܢ ܣܢܝܩ ܐܢܬ ܠܥܘܕܪܢܐ.' },
        ar: { question: 'ماذا أفعل إذا كنت مريضاً؟', answer: 'أبلغ عن الغياب وفقاً لإجراءات المدرسة. ثم راجع مواد الدرس وتواصل مع المعلم إذا كنت بحاجة إلى دعم.' },
        es: { question: 'Qué hago si estoy enfermo?', answer: 'Comunica tu ausencia según las rutinas de la escuela. Luego revisa el material de la clase y contacta al profesor si necesitas apoyo.' },
        fr: { question: 'Que faire si je suis malade ?', answer: 'Signalez votre absence selon les procédures de l’école. Ensuite, relisez le matériel du cours et contactez l’enseignant si vous avez besoin d’aide.' },
        de: { question: 'Was soll ich tun, wenn ich krank bin?', answer: 'Melden Sie Ihre Abwesenheit gemäß den Schulregeln. Lesen Sie anschließend das Unterrichtsmaterial durch und kontaktieren Sie die Lehrkraft, wenn Sie Unterstützung brauchen.' },
        it: { question: 'Cosa devo fare se sono malato?', answer: 'Comunica l’assenza secondo le procedure della scuola. Poi rivedi il materiale della lezione e contatta il docente se hai bisogno di supporto.' },
        pt: { question: 'O que devo fazer se estiver doente?', answer: 'Informe sua ausência de acordo com os procedimentos da escola. Depois reveja o material da aula e entre em contato com o professor se precisar de apoio.' },
        ru: { question: 'Что делать, если я заболел?', answer: 'Сообщите об отсутствии в соответствии с правилами школы. Затем ознакомьтесь с материалами занятия и свяжитесь с преподавателем, если нужна помощь.' },
        zh: { question: '如果我生病了怎么办？', answer: '请按照学校流程报告缺席。然后查看课程材料，如需支持请联系老师。' },
        ja: { question: '病気のときはどうすればよいですか？', answer: '学校の手順に従って欠席連絡をしてください。その後、授業資料を確認し、必要であれば教員に連絡してください。' },
        ko: { question: '아프면 어떻게 해야 하나요?', answer: '학교 절차에 따라 결석을 알리세요. 그런 다음 수업 자료를 확인하고 도움이 필요하면 교사에게 연락하세요.' }
      }
    },
    {
      id: 'complete-assignment',
      locales: {
        sv: { question: 'Kan jag komplettera en uppgift?', answer: 'Ja, om uppgiften inte når kraven kan du få möjlighet att komplettera. Läraren ger då feedback på vad som behöver förbättras.' },
        en: { question: 'Can I resubmit or complete an assignment?', answer: 'Yes. If the assignment does not meet the requirements, you may get an opportunity to complete it. The teacher will explain what needs to be improved.' },
        syc: { question: 'ܡܨܐ ܐܢܐ ܕܐܫܡܠܐ ܠܡܘܬܒܐ؟', answer: 'ܐܝܢ. ܐܢ ܡܘܬܒܐ ܠܐ ܡܛܐ ܠܫܪ̈ܛܐ، ܡܨܐ ܕܬܩܒܠ ܦܘܪܣܐ ܕܬܫܡܠܐ ܠܗ. ܡܠܦܢܐ ܒܗܝ ܫܥܬܐ ܡܦܫܩ ܡܢܐ ܙܕܩ ܕܢܫܬܦܪ.' },
        ar: { question: 'هل يمكنني استكمال الواجب؟', answer: 'نعم، إذا لم يستوف الواجب المتطلبات فقد تحصل على فرصة للاستكمال. وسيشرح المعلم ما الذي يحتاج إلى تحسين.' },
        es: { question: 'Puedo complementar una tarea?', answer: 'Sí. Si la tarea no cumple los requisitos, puedes tener la oportunidad de completarla. El profesor indicará qué debe mejorarse.' },
        fr: { question: 'Puis-je compléter un devoir ?', answer: 'Oui. Si le devoir ne répond pas aux exigences, vous pouvez avoir la possibilité de le compléter. L’enseignant indiquera ce qui doit être amélioré.' },
        de: { question: 'Kann ich eine Aufgabe ergänzen?', answer: 'Ja. Wenn die Aufgabe die Anforderungen nicht erfüllt, können Sie die Möglichkeit zur Ergänzung erhalten. Die Lehrkraft erklärt dann, was verbessert werden muss.' },
        it: { question: 'Posso integrare un compito?', answer: 'Sì. Se il compito non soddisfa i requisiti, potresti avere la possibilità di integrarlo. Il docente indicherà cosa va migliorato.' },
        pt: { question: 'Posso complementar uma tarefa?', answer: 'Sim. Se a tarefa não cumprir os requisitos, você poderá ter a oportunidade de complementá-la. O professor explicará o que precisa ser melhorado.' },
        ru: { question: 'Можно ли доработать задание?', answer: 'Да. Если задание не соответствует требованиям, вам могут дать возможность доработать его. Преподаватель укажет, что нужно улучшить.' },
        zh: { question: '我可以补交或补做作业吗？', answer: '可以。如果作业未达到要求，你可能有机会补做。老师会说明需要改进的内容。' },
        ja: { question: '課題を補完できますか？', answer: 'はい。課題が要件を満たしていない場合、補完の機会が与えられることがあります。教員が改善点を伝えます。' },
        ko: { question: '과제를 보완 제출할 수 있나요?', answer: '네. 과제가 요구 사항을 충족하지 못하면 보완 기회가 주어질 수 있습니다. 교사가 무엇을 개선해야 하는지 알려 줄 것입니다.' }
      }
    },
    {
      id: 'feedback',
      locales: {
        sv: { question: 'Var ser jag min feedback?', answer: 'Feedback finns vanligtvis i lärplattformen under den inlämnade uppgiften. Ibland kan läraren också ge muntlig feedback på lektionen.' },
        en: { question: 'Where can I see my feedback?', answer: 'Feedback is usually available in the learning platform under the submitted assignment. Sometimes the teacher may also give oral feedback during class.' },
        syc: { question: 'ܐܝܟܐ ܚܙܐ ܐܢܐ ܦܝܕܒܟܝ؟', answer: 'ܦܝܕܒܟ ܒܥܝܕܐ ܐܝܬ ܓܘ ܦܠܛܦܘܪܡܐ ܕܝܘܠܦܢܐ ܬܚܝܬ ܡܘܬܒܐ ܕܐܫܬܕܪ. ܚܕܓܗ ܡܠܦܢܐ ܐܦ ܡܨܐ ܕܢܬܠ ܦܝܕܒܟ ܒܦܘܡܐ ܓܘ ܠܩܛܝܢܐ.' },
        ar: { question: 'أين أرى ملاحظاتي؟', answer: 'توجد الملاحظات عادة في منصة التعلم تحت الواجب المُسلَّم. وأحياناً قد يعطي المعلم ملاحظات شفهية أثناء الدرس.' },
        es: { question: 'Dónde veo mi feedback?', answer: 'La retroalimentación suele estar en la plataforma de aprendizaje debajo de la tarea entregada. A veces el profesor también puede dar feedback oral en clase.' },
        fr: { question: 'Où puis-je voir mon retour ?', answer: 'Le retour se trouve généralement dans la plateforme pédagogique sous le devoir remis. Parfois, l’enseignant peut aussi donner un retour oral pendant le cours.' },
        de: { question: 'Wo sehe ich mein Feedback?', answer: 'Feedback finden Sie normalerweise in der Lernplattform unter der eingereichten Aufgabe. Manchmal gibt die Lehrkraft auch mündliches Feedback im Unterricht.' },
        it: { question: 'Dove posso vedere il mio feedback?', answer: 'Il feedback si trova di solito nella piattaforma sotto il compito consegnato. A volte il docente può anche dare un feedback orale durante la lezione.' },
        pt: { question: 'Onde vejo meu feedback?', answer: 'O feedback geralmente fica na plataforma de aprendizagem, na tarefa enviada. Às vezes o professor também pode dar feedback oral durante a aula.' },
        ru: { question: 'Где посмотреть обратную связь?', answer: 'Обычно обратная связь доступна на учебной платформе под отправленным заданием. Иногда преподаватель также дает устную обратную связь на занятии.' },
        zh: { question: '我在哪里可以看到反馈？', answer: '反馈通常会显示在学习平台中已提交作业的下方。有时老师也会在课堂上口头给出反馈。' },
        ja: { question: 'フィードバックはどこで確認できますか？', answer: 'フィードバックは通常、学習プラットフォームの提出済み課題の下にあります。授業中に口頭でフィードバックが行われる場合もあります。' },
        ko: { question: '피드백은 어디에서 볼 수 있나요?', answer: '피드백은 보통 학습 플랫폼의 제출한 과제 아래에서 확인할 수 있습니다. 때로는 수업 중에 구두 피드백이 제공되기도 합니다.' }
      }
    }
  ]
})