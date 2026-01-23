// Configuration des projets avec leurs captures d'écran et démos
const projectsData = {
    'doctor-appointment': {
        title: {
            fr: "Système de Gestion de Rendez-vous Médecin",
            en: "Doctor Appointment Management System",
            ar: "نظام إدارة مواعيد الأطباء"
        },
        demoUrl: 'https://drive.google.com/file/d/1HAqkH5l01MAPXjS_x0_MwB7JTkRCADkT/preview',
        demoType: 'video',
        logoPath: 'https://drive.google.com/thumbnail?id=1TQjrgOug_vByKrYCsWiD7ActQBM8oGM8&sz=w500',
        details: {
            fr: "Plateforme web interactive pour la gestion des rendez-vous entre patients et médecins. Développée avec Angular pour le frontend, Spring Boot pour le backend, et MySQL pour la base de données. Intègre Bootstrap pour un design responsive et moderne.",
            en: "Interactive web platform for managing appointments between patients and doctors. Developed with Angular for the frontend, Spring Boot for the backend, and MySQL for the database. Integrates Bootstrap for a responsive and modern design.",
            ar: "منصة ويب تفاعلية لإدارة المواعيد بين المرضى والأطباء. تم تطويرها باستخدام Angular للواجهة الأمامية، Spring Boot للواجهة الخلفية، و MySQL لقاعدة البيانات. تتضمن Bootstrap لتصميم سريع الاستجابة وحديث."
        },
        features: {
            fr: [
                "Page d'accueil avec slogan 'Your Health is Our Priority'",
                "Système d'inscription et de connexion avec différents rôles (patient/médecin)",
                "Tableau de bord personnalisé pour patients et médecins",
                "Recherche de médecins par spécialité et localisation",
                "Système de réservation de rendez-vous en ligne",
                "Consultation vidéo intégrée",
                "Système de messagerie entre patients et médecins",
                "Notifications en temps réel",
                "Gestion de profil utilisateur"
            ],
            en: [
                "Homepage with 'Your Health is Our Priority' slogan",
                "Registration and login system with different roles (patient/doctor)",
                "Personalized dashboard for patients and doctors",
                "Search for doctors by specialty and location",
                "Online appointment booking system",
                "Integrated video consultation",
                "Messaging system between patients and doctors",
                "Real-time notifications",
                "User profile management"
            ],
            ar: [
                "صفحة رئيسية بشعار 'صحتك أولويتنا'",
                "نظام تسجيل دخول وتسجيل بأدوار مختلفة (مريض/طبيب)",
                "لوحة متابعة مخصصة للمرضى والأطباء",
                "البحث عن الأطباء حسب التخصص والموقع",
                "نظام حجز المواعيد عبر الإنترنت",
                "استشارة فيديو مدمجة",
                "نظام رسائل بين المرضى والأطباء",
                "إشعارات فورية",
                "إدارة ملف تعريف المستخدم"
            ]
        },
        technologies: {
            fr: [
                "Angular pour le développement frontend",
                "Spring Boot pour le backend",
                "MySQL comme base de données",
                "Bootstrap pour le design responsive",
                "WebRTC pour les consultations vidéo",
                "JWT pour l'authentification"
            ],
            en: [
                "Angular for frontend development",
                "Spring Boot for backend",
                "MySQL as database",
                "Bootstrap for responsive design",
                "WebRTC for video consultations",
                "JWT for authentication"
            ],
            ar: [
                "Angular للتطوير الأمامي",
                "Spring Boot للواجهة الخلفية",
                "MySQL كقاعدة بيانات",
                "Bootstrap للتصميم سريع الاستجابة",
                "WebRTC للاستشارات عبر الفيديو",
                "JWT للمصادقة"
            ]
        },
        challenges: {
            fr: "Principaux défis : Implémenter un système de réservation sécurisé, gérer les différents rôles utilisateurs, intégrer des consultations vidéo en temps réel, et créer une expérience utilisateur fluide et intuitive.",
            en: "Key challenges: Implementing a secure booking system, managing different user roles, integrating real-time video consultations, and creating a smooth and intuitive user experience.",
            ar: "التحديات الرئيسية: تنفيذ نظام حجز آمن، وإدارة أدوار المستخدمين المختلفة، ودمج استشارات الفيديو في الوقت الفعلي، وإنشاء تجربة مستخدم سلسة وبديهية."
        },
        screenshots: [
            "https://drive.google.com/thumbnail?id=18MN185GG_mmzy0bA2ryRsBAstj7wA7vd&sz=w1920",
            "https://drive.google.com/thumbnail?id=1XWDKMRqvMqYOE6xkJbJmk_jDUudtydD4&sz=w1920",
            "https://drive.google.com/thumbnail?id=1jwBerbfykDs4d8kwP14a4Xq0A3YjnAEg&sz=w1920",
            "https://drive.google.com/thumbnail?id=1rPAdo_Z6T3z3sVDgZmhQSdQJd1Eebae-&sz=w1920",
            "https://drive.google.com/thumbnail?id=1QTuq6rv07OBt2C3ZepwIxdlEkpRiY3tK&sz=w1920",
            "https://drive.google.com/thumbnail?id=1kmCOonM7uURdwyiyz93jqdTVBnFiHQjW&sz=w1920",
            "https://drive.google.com/thumbnail?id=1AZzZZik7OSPpuazxTxWjKhVqxJ8uFpq3&sz=w1920",
            "https://drive.google.com/thumbnail?id=1LuUW9q2aCl14PBb3LAP-ziAYyQGPLRvA&sz=w1920",
            "https://drive.google.com/thumbnail?id=1UgpXi8JnbgYtYbPIq9j8A8gHy_jy3Ezm&sz=w1920",
            "https://drive.google.com/thumbnail?id=1S2hLVhQvv7SNokHbvSRKhggmpq-YTSpc&sz=w1920"
        ]
    },
    'client-management': {
        title: {
            fr: "Gestion des Clients",
            en: "Client Management",
            ar: "إدارة العملاء"
        },
        demoUrl: 'https://drive.google.com/file/d/1FbHxcy9iQIg_uh9Vr_kMn8uOqO66osTV/preview',
        demoType: 'video',
        logoPath: 'https://drive.google.com/thumbnail?id=1MmMeufcK9q6uMraAhSKMYPA-DvCEKKA0&sz=w500',
        details: {
            fr: "Système de gestion client avec fonctionnalités CRUD (Créer, Lire, Mettre à jour, Supprimer) et tests automatisés. Développé avec Spring Boot et Thymeleaf pour une intégration web fluide, utilisant MySQL pour la persistance des données et Postman pour les tests API.",
            en: "Client management system with CRUD (Create, Read, Update, Delete) functionalities and automated tests. Developed with Spring Boot and Thymeleaf for seamless web integration, using MySQL for data persistence and Postman for API testing.",
            ar: "نظام إدارة العملاء بوظائف CRUD (إنشاء، قراءة، تحديث، حذف) واختبارات آلية. تم تطويره باستخدام Spring Boot و Thymeleaf لتكامل ويب سلس، باستخدام MySQL لتخزين البيانات و Postman لاختبارات API."
        },
        features: {
            fr: [
                "Interface utilisateur intuitive pour la gestion des clients",
                "Fonctionnalités CRUD (Create, Read, Update, Delete) pour les opérations de base",
                "Système de recherche et de filtrage des clients",
                "Gestion des informations de contact et des adresses"
            ],
            en: [
                "Intuitive user interface for client management",
                "CRUD (Create, Read, Update, Delete) functionalities for basic operations",
                "Search and filtering system for clients",
                "Management of contact information and addresses"
            ],
            ar: [
                "واجهة مستخدم مبسطة لإدارة العملاء",
                "وظائف CRUD (إنشاء، قراءة، تحديث، حذف) للعمليات الأساسية",
                "نظام البحث والتصفية على العملاء",
                "إدارة إعلام الاتصالات والعناوين"
            ]
        },
        technologies: {
            fr: [
                "Spring Boot pour le backend",
                "Thymeleaf pour le templating",
                "MySQL pour la persistance",
                "Postman pour les tests API",
                "Bootstrap pour le design",
                "JWT pour l'authentification",
                "JUnit pour les tests unitaires"
            ],
            en: [
                "Spring Boot for backend",
                "Thymeleaf for templating",
                "MySQL for persistence",
                "Postman for API testing",
                "Bootstrap for design",
                "JWT for authentication",
                "JUnit for unit tests"
            ],
            ar: [
                "Spring Boot للواجهة الخلفية",
                "Thymeleaf للقالب",
                "MySQL للتخزين",
                "Postman لاختبارات API",
                "Bootstrap للتصميم",
                "JWT للمصادقة",
                "JUnit لاختبارات الوحدة"
            ]
        },
        challenges: {
            fr: "Défis : Gérer les erreurs de réseau, optimiser les performances de la base de données, et assurer la scalabilité du système.",
            en: "Challenges: Manage network errors, optimize database performance, and ensure system scalability.",
            ar: "التحديات: إدارة أخطاء الشبكة، تحسين أداء قاعدة البيانات، وضمان قابلية توسع النظام."
        },
        screenshots: [
            "https://drive.google.com/thumbnail?id=14jdyE0HF3-f38iVFuCD_THmpjcOWqtuL&sz=w1920",
            "https://drive.google.com/thumbnail?id=1QUPRSHa3gnGD67vFaU9FIEiM3oK49Dtn&sz=w1920",
            "https://drive.google.com/thumbnail?id=1hf0yguijXtcMiYETfBoB0HkqZnbqEeAT&sz=w1920"
        ]
    },
    'sales-management': {
        title: {
            fr: "Gestion des Ventes",
            en: "Sales Management",
            ar: "إدارة المبيعات"
        },
        demoUrl: 'https://drive.google.com/file/d/1N4HN7kaEllE46yzWVZMm8K_34BegQzGl/preview',
        demoType: 'video',
        logoPath: 'https://drive.google.com/thumbnail?id=1DMvfAvKv9uZtY9j8OCnpL-ctm3s-0Jvt&sz=w500',
        details: {
            fr: "Boutique de beauté en ligne offrant une large gamme de produits de maquillage de haute qualité. Développé avec PHP, HTML, CSS et JavaScript pour une expérience utilisateur complète et interactive.",
            en: "Online beauty store offering a wide range of high-quality makeup products. Developed with PHP, HTML, CSS, and JavaScript for a complete and interactive user experience.",
            ar: "متجر تجميل عبر الإنترنت يقدم مجموعة واسعة من منتجات المكياج عالية الجودة. تم تطويره باستخدام PHP و HTML و CSS و JavaScript لتجربة مستخدم كاملة وتفاعلية."
        },
        features: {
            fr: [
                "Interface de boutique en ligne attrayante",
                "Catalogue de produits varié et personnalisé",
                "Fonctionnalités de panier et de paiement sécurisées",
                "Suivi des commandes et des livraisons",
                "Gestion des stocks et des réapprovisionnements",
                "Impression de factures et gestion des codes promo"
            ],
            en: [
                "Attractive online boutique interface",
                "Varied and personalized product catalog",
                "Secure shopping cart and payment functionalities",
                "Order and delivery tracking",
                "Stock and re-stock management",
                "Invoice printing and promo code management"
            ],
            ar: [
                "واجهة بيع عبر الإنترنت مثيرة للاهتمام",
                "كتالوج منتجات متنوع وشخصي",
                "وظائف سلة التسوق والدفع الآمنة",
                "تتبع الطلبات والتوصيل",
                "إدارة المخزون وإعادة التوريد",
                "طباعة الفواتير وإدارة رموز الترويج"
            ]
        },
        technologies: {
            fr: [
                "PHP pour le backend",
                "HTML, CSS, JavaScript pour le frontend",
                "MySQL pour la persistance",
                "Bootstrap pour le design",
                "JWT pour l'authentification",
                "EmailJS pour la newsletter"
            ],
            en: [
                "PHP for backend",
                "HTML, CSS, JavaScript for frontend",
                "MySQL for persistence",
                "Bootstrap for design",
                "JWT for authentication",
                "EmailJS for newsletter"
            ],
            ar: [
                "PHP للواجهة الخلفية",
                "HTML، CSS، JavaScript للواجهة الأمامية",
                "MySQL للتخزين",
                "Bootstrap للتصميم",
                "JWT للمصادقة",
                "EmailJS للنشرة الإخبارية"
            ]
        },
        challenges: {
            fr: "Défis : Gérer les variations de prix, gérer les stocks, optimiser les performances de la base de données, et implémenter la newsletter avec EmailJS.",
            en: "Challenges: Manage price variations, manage stock, optimize database performance, and implement newsletter with EmailJS.",
            ar: "التحديات: إدارة التباينات في الأسعار، إدارة المخزون، تحسين أداء قاعدة البيانات، وتنفيذ النشرة الإخبارية باستخدام EmailJS."
        },
        screenshots: [
            "https://drive.google.com/thumbnail?id=1qbEUQ3cml6ISh9i6pbz3fWKsAOm9Te28&sz=w1920",
            "https://drive.google.com/thumbnail?id=1AtxCxsK5JQUZNqiUxWJKv3VB-jcxPFcj&sz=w1920",
            "https://drive.google.com/thumbnail?id=1LoKhEHn3Z_NtqK-sGFM-4ageDlj8szTF&sz=w1920",
            "https://drive.google.com/thumbnail?id=15IKzH3XZGi51GHeXCApxvLEHUUibBtw-&sz=w1920",
            "https://drive.google.com/thumbnail?id=1DhaGjku1-zVhm38heMEl8gTTbBI7CsIS&sz=w1920",
            "https://drive.google.com/thumbnail?id=1qR4iTXUB-PXhKc-6ERN7fpsKxy8J3voI&sz=w1920"
        ]
    },
    'unity-game': {
        title: {
            fr: "Jeu de Plateforme 2D",
            en: "2D Platform Game",
            ar: "لعبة منصات ثنائية الأبعاد"
        },
        demoUrl: 'https://drive.google.com/file/d/1G5HXVDWWL_y8hcr6zBmK_GAQ4DlBtk4S/preview',
        demoType: 'video',
        details: {
            fr: "Jeu de plateforme 2D immersif développé de A à Z avec Unity, utilisant des assets du Unity Asset Store. Il offre une exploration de niveaux captivante, des énigmes stimulantes et un gameplay dynamique. Développé en C#, il propose une expérience de jeu riche et engageante avec 3 niveaux, une gestion des pièces, de la musique, un système de pause et des options de navigation.",
            en: "Immersive 2D platformer game developed from scratch with Unity, utilizing assets from the Unity Asset Store. It offers captivating level exploration, challenging puzzles, and dynamic gameplay. Developed in C#, it provides a rich and engaging gaming experience with 3 levels, coin management, music, a pause system, and navigation options.",
            ar: "لعبة منصات ثنائية الأبعاد غامرة تم تطويرها من الصفر باستخدام Unity، بالاستفادة من أصول من متجر Unity Asset Store. توفر استكشافًا آسرًا للمستويات، وألغازًا محفزة، وأسلوب لعب ديناميكيًا. تم تطويرها بلغة C#، وتقدم تجربة لعب غنية وجذابة تتضمن 3 مستويات، إدارة العملات، الموسيقى، نظام الإيقاف المؤقت، وخيارات التنقل."
        },
        features: {
            fr: [
                "3 niveaux de jeu uniques",
                "Collecte de pièces (coin count)",
                "Musique de fond immersive et effets sonores",
                "Système de pause",
                "Boutons de navigation (Accueil, Rejouer, Options, Quitter)",
                "Message de félicitations pour le gagnant après avoir terminé les 3 niveaux",
                "Exploration immersive de niveaux captivante",
                "Énigmes stimulantes et résolues par le joueur",
                "Gameplay dynamique et réactif",
                "Système de checkpoint pour sauvegarder le jeu",
                "Interface utilisateur intuitive et fluide",
                "Animations et effets visuels réalistes",
                "Système de score et de leaderboard"
            ],
            en: [
                "3 unique game levels",
                "Coin collection (coin count)",
                "Immersive background music and sound effects",
                "Pause system",
                "Navigation buttons (Home, Replay, Options, Quit)",
                "Congratulatory message for the winner after completing all 3 levels",
                "Captivating level exploration",
                "Challenging puzzles and solved by the player",
                "Dynamic and reactive gameplay",
                "Checkpoint system to save the game",
                "Intuitive and fluid user interface",
                "Realistic animations and visual effects",
                "Score and leaderboard system"
            ],
            ar: [
                "3 مستويات لعبة فريدة",
                "جمع العملات (عد العملات)",
                "موسيقى خلفية غامرة ومؤثرات صوتية",
                "نظام الإيقاف المؤقت",
                "أزرار التنقل (الرئيسية، إعادة اللعب، الخيارات، الخروج)",
                "رسالة تهنئة للفائز بعد إكمال المستويات الثلاثة",
                "استكشاف آسر للمستويات مثير",
                "ألغاز محفزة وتحل بواسطة اللاعب",
                "لعبة ديناميكية ومتفاعلة",
                "نظام النقطة المرجعية لحفظ اللعبة",
                "واجهة مستخدم بسيطة وسلسة",
                "حركات وتأثيرات بصرية حقيقية",
                "نظام النقاط والجدول الرتب"
            ]
        },
        technologies: {
            fr: [
                "Unity Engine (incluant l'utilisation d'assets du store)",
                "C# pour le scripting"
            ],
            en: [
                "Unity Engine (including asset store usage)",
                "C# for scripting"
            ],
            ar: [
                "محرك Unity (بما في ذلك استخدام أصول المتجر)",
                "C# للبرمجة"
            ]
        },
        challenges: {
            fr: "Défis : Optimiser les performances de Blender, gérer les textures complexes, créer des rendus photoréalistes, et assurer la stabilité du code.",
            en: "Challenges: Optimize Blender performance, manage complex textures, create photorealistic renderings, and ensure code stability.",
            ar: "التحديات: تحسين أداء Blender، إدارة النماذج المعقدة، إنشاء عروض فوتورية، وضمان استقرار الكود."
        },
        screenshots: [
            "https://drive.google.com/thumbnail?id=1XI-zCsBq4RvtQnY76uVqBUrbzWpxgyah&sz=w1920",
            "https://drive.google.com/thumbnail?id=1omZWWMsedDQ8ql5w2dvWfT3utvuAAF9X&sz=w1920",
            "https://drive.google.com/thumbnail?id=1dRdH5mQOPLZa-IN4QfTbVw2Cfxgl06b0&sz=w1920",
            "https://drive.google.com/thumbnail?id=1SkBWVbLLvvzbff9kB3jRAGS_BVSV_63m&sz=w1920",
            "https://drive.google.com/thumbnail?id=1S3aEScQlNeTVRlNmqk9FBcVtKanU3gn9&sz=w1920",
            "https://drive.google.com/thumbnail?id=1vI1DEXpYcr4WIFUzATKC6fnVTmSaZY--&sz=w1920",
            "https://drive.google.com/thumbnail?id=18C1v8OzcUXxi1H0sg3IFCbVmKQH8NwDm&sz=w1920",
            "https://drive.google.com/thumbnail?id=1LWLchp14nDIhwdkdTdOV4muBXD5f-KO2&sz=w1920",
            "https://drive.google.com/thumbnail?id=1l0DPAnEzlnPThhXEfSrfIgpx7tvIeEIK&sz=w1920",
            "https://drive.google.com/thumbnail?id=1itAGRtmDbZFneHY1LWZMPbZGz69i48WV&sz=w1920",
            "https://drive.google.com/thumbnail?id=1wPrMpUkjZLv4LYAqNzli_0mhb0BUukQ6&sz=w1920",
            "https://drive.google.com/thumbnail?id=1Q6mJ_s_koqPMazMeuolWZbUw2j7hKfPP&sz=w1920",
            "https://drive.google.com/thumbnail?id=1RXYA6Tp12vxnG4S2RnAX8N4kOO0tGTtY&sz=w1920",
            "https://drive.google.com/thumbnail?id=15CcE5wl85VX3O8HuOiAapXSHOb38DISp&sz=w1920"
        ]
    },
    'fitness-app': {
        title: {
            fr: "Application de Fitness",
            en: "Fitness App",
            ar: "تطبيق لياقة بدنية"
        },
        demoUrl: 'https://drive.google.com/thumbnail?id=1Sairjw1mDrOQkdjPX_R3RjnIdDLvrPBq&sz=w1920', // No video demo, using logo as placeholder
        demoType: 'image',
        logoPath: 'https://drive.google.com/thumbnail?id=1Sairjw1mDrOQkdjPX_R3RjnIdDLvrPBq&sz=w500',
        details: {
            fr: "Application desktop Java pour le suivi alimentaire et des activités physiques, conçue avec Java Swing pour l'interface utilisateur et SQLite pour la gestion locale des données. Permet aux utilisateurs de suivre leur progression fitness de manière intuitive.",
            en: "Java desktop application for tracking diet and physical activities, designed with Java Swing for the user interface and SQLite for local data management. Allows users to intuitively track their fitness progress.",
            ar: "تطبيق سطح مكتب Java لتتبع النظام الغذائي والأنشطة البدنية، مصمم باستخدام Java Swing للواجهة الأمامية و SQLite لإدارة البيانات المحلية. يتيح للمستخدمين تتبع تقدم لياقتهم البدنية بشكل بديهي."
        },
        features: {
            fr: [
                "Suivi alimentaire intuitif et personnalisé",
                "Enregistrement des activités physiques et des calories",
                "Gestion des objectifs de fitness",
                "Analyse de la progression et des tendances",
                "Calcul de l'IMC (Indice de Masse Corporelle) pour déterminer la catégorie de poids (maigre, normal, obèse, etc.)",
                "Calcul des calories consommées et brûlées",
                "Interface utilisateur intuitive et fluide"
            ],
            en: [
                "Intuitive and personalized diet tracking",
                "Recording of physical activities and calories",
                "Goal management",
                "Progression analysis and trends",
                "BMI (Body Mass Index) calculation to determine weight category (underweight, normal, obese, etc.)",
                "Calorie intake and expenditure calculation",
                "Intuitive and fluid user interface"
            ],
            ar: [
                "تتبع النظام الغذائي بسيط وشخصي",
                "تسجيل الأنشطة البدنية والسعرات الحرارية",
                "إدارة الأهداف",
                "تحليل التقدم والاتجاهات",
                "حساب مؤشر كتلة الجسم (BMI) لتحديد فئة الوزن (نحيل، طبيعي، بدين، إلخ.)",
                "حساب السعرات الحرارية المستهلكة والمحروقة",
                "واجهة مستخدم بسيطة وسلسة"
            ]
        },
        technologies: {
            fr: [
                "Java Swing pour l'interface utilisateur",
                "SQLite pour la gestion locale",
                "JFreeChart pour la visualisation graphique",
                "java.awt pour les éléments graphiques",
                "javax.swing pour les composants GUI"
            ],
            en: [
                "Java Swing for user interface",
                "SQLite for local management",
                "JFreeChart for graphical visualization",
                "java.awt for graphical elements",
                "javax.swing for GUI components"
            ],
            ar: [
                "Java Swing للواجهة الأمامية",
                "SQLite لإدارة محلية",
                "JFreeChart للتصور الرسومي",
                "java.awt للعناصر الرسومية",
                "javax.swing لمكونات الواجهة الرسومية"
            ]
        },
        challenges: {
            fr: "Défis : Intégrer des API externes pour obtenir des données météorologiques, gérer les erreurs de réseau, optimiser les performances de la base de données, et assurer la stabilité du code.",
            en: "Challenges: Integrate external APIs for weather data, manage network errors, optimize database performance, and ensure code stability.",
            ar: "التحديات: دمج API خارجية للحصول على بيانات الطقس، إدارة أخطاء الشبكة، تحسين أداء قاعدة البيانات، وضمان استقرار الكود."
        },
        screenshots: [
            "https://drive.google.com/thumbnail?id=127X4Wf3z0yNDxJfuvX_vQy28Le-UXeU9&sz=w1920",
            "https://drive.google.com/thumbnail?id=152WbNNY22fLm35lwnzBYSrAGyFkcTMRv&sz=w1920"
        ]
    },
    'ai-elearning': {
        title: {
            fr: "Plateforme d'Apprentissage Intelligente",
            en: "Intelligent Learning Platform",
            ar: "منصة تعليم ذكية"
        },
        demoUrl: 'https://drive.google.com/file/d/1rgX3RsMiKky-opXraa-HDPOQpiTlUnSm/preview',
        demoType: 'video',
        logoPath: 'https://drive.google.com/thumbnail?id=12EfeHTP5p0SKgRZMomt3EF7xL-RmOmCO&sz=w500',
        details: {
            fr: "Plateforme d'apprentissage intelligente et interactive, 'BrainLearn', avec des recommandations personnalisées et une intégration poussée de l'IA via l'API Google Gemini. Elle vise à optimiser l'expérience éducative pour les Super-Administrateurs, Administrateurs, Enseignants et Étudiants. Les fonctionnalités clés incluent la génération automatique de tests, le matching de profils d'enseignants, un chatbot éducatif intelligent, et un système OCR pour l'analyse des CVs.",
            en: "Intelligent and interactive e-learning platform, 'BrainLearn', with personalized recommendations and advanced AI integration via Google Gemini API. It aims to optimize the educational experience for Super-Administrators, Administrators, Teachers, and Students. Key features include automatic test generation, teacher profile matching, an intelligent educational chatbot, and an OCR system for CV analysis.",
            ar: "منصة تعليم إلكتروني ذكية وتفاعلية، 'BrainLearn'، مع توصيات شخصية وتكامل متقدم للذكاء الاصطناعي عبر واجهة برمجة تطبيقات Google Gemini. تهدف إلى تحسين التجربة التعليمية للمديرين العامين، المسؤولين، المعلمين، والطلاب. تشمل الميزات الرئيسية إنشاء الاختبارات تلقائيًا، مطابقة ملفات تعريف المعلمين، روبوت الدردشة التعليمي الذكي، ونظام OCR لتحليل السير الذاتية."
        },
        features: {
            fr: [
                "Gestion globale du système par le Super-Administrateur (facultés, pool d'enseignants, demandes de matching)",
                "Gestion des comptes enseignants et étudiants par l'Administrateur de faculté",
                "Création et gestion d'espaces pédagogiques (workspaces) par l'Enseignant",
                "Accès aux contenus et participation aux évaluations par l'Étudiant",
                "Génération automatique de tests depuis le contenu des cours (via IA Gemini)",
                "Matching intelligent de profils enseignants selon les critères (via IA Gemini)",
                "Synthèse des échanges enseignant-étudiant pour base de connaissances (via IA Gemini)",
                "Analyse automatique des CVs pour extraction de compétences (via OCR)",
                "Chatbot éducatif intelligent pour réponses personnalisées aux étudiants (via IA)",
                "Consultation de statistiques générales et spécifiques à la faculté",
                "Planification d'événements et gestion des salles",
                "Communication en temps réel (chat et visioconférence)",
                "Gestion des tâches personnelles et académiques"
            ],
            en: [
                "Overall system management by Super-Administrator (faculties, teacher pool, matching requests)",
                "Management of teacher and student accounts by Faculty Administrator",
                "Creation and management of pedagogical workspaces by Teacher",
                "Access to content and participation in evaluations by Student",
                "Automatic test generation from course content (via Gemini AI)",
                "Intelligent teacher profile matching based on criteria (via Gemini AI)",
                "Synthesis of teacher-student exchanges for knowledge base (via Gemini AI)",
                "Automatic CV analysis for skill extraction (via OCR)",
                "Intelligent educational chatbot for personalized student answers (via AI)",
                "Consultation of general and faculty-specific statistics",
                "Event planning and room management",
                "Real-time communication (chat and videoconferencing)",
                "Management of personal and academic tasks"
            ],
            ar: [
                "إدارة النظام الشاملة من قبل المشرف العام (الكليات، مجمع المعلمين، طلبات المطابقة)",
                "إدارة حسابات المعلمين والطلاب من قبل مسؤول الكلية",
                "إنشاء وإدارة مساحات العمل التعليمية من قبل المعلم",
                "الوصول إلى المحتوى والمشاركة في التقييمات من قبل الطالب",
                "إنشاء الاختبارات تلقائيًا من محتوى الدورة (عبر ذكاء اصطناعي Gemini)",
                "مطابقة ذكية لملفات تعريف المعلمين بناءً على المعايير (عبر ذكاء اصطناعي Gemini)",
                "توليف التبادلات بين المعلم والطالب لقاعدة المعرفة (عبر ذكاء اصطناعي Gemini)",
                "تحليل السير الذاتية تلقائيًا لاستخراج المهارات (عبر OCR)",
                "روبوت دردشة تعليمي ذكي للإجابة على أسئلة الطلاب بشكل شخصي (عبر الذكاء الاصطناعي)",
                "الوصول إلى الإحصائيات العامة والمحددة للكلية",
                "تخطيط الأحداث وإدارة الغرف",
                "التواصل في الوقت الفعلي (الدردشة ومؤتمرات الفيديو)",
                "إدارة المهام الشخصية والأكاديمية"
            ]
        },
        technologies: {
            fr: [
                "Backend: Spring Boot, Spring Security, Spring Data JPA, Spring Web",
                "Frontend: Angular, TypeScript, HTML5, SCSS, Bootstrap, Angular Material",
                "Base de données: MySQL",
                "Communication: REST API, WebSockets",
                "IA: Google Gemini API, Système OCR",
                "Outils de développement: IntelliJ IDEA Ultimate, Visual Studio Code, XAMPP, phpMyAdmin, Postman, Swagger, GitHub, Maven"
            ],
            en: [
                "Backend: Spring Boot, Spring Security, Spring Data JPA, Spring Web",
                "Frontend: Angular, TypeScript, HTML5, SCSS, Bootstrap, Angular Material",
                "Database: MySQL",
                "Communication: REST API, WebSockets",
                "AI: Google Gemini API, OCR System",
                "Development Tools: IntelliJ IDEA Ultimate, Visual Studio Code, XAMPP, phpMyAdmin, Postman, Swagger, GitHub, Maven"
            ],
            ar: [
                "الواجهة الخلفية: Spring Boot, Spring Security, Spring Data JPA, Spring Web",
                "الواجهة الأمامية: Angular, TypeScript, HTML5, SCSS, Bootstrap, Angular Material",
                "قاعدة البيانات: MySQL",
                "الاتصال: REST API, WebSockets",
                "الذكاء الاصطناعي: Google Gemini API, نظام OCR",
                "أدوات التطوير: IntelliJ IDEA Ultimate, Visual Studio Code, XAMPP, phpMyAdmin, Postman, Swagger, GitHub, Maven"
            ]
        },
        challenges: {
            fr: "Les principaux défis ont été l'intégration de l'API Google Gemini pour diverses fonctionnalités d'IA (génération de tests, matching de profils, chatbot), le développement d'un système OCR robuste pour l'analyse des CV, la gestion des différents rôles utilisateurs avec des permissions complexes, et l'implémentation d'une communication en temps réel via WebSockets pour une expérience utilisateur fluide.",
            en: "Key challenges included integrating the Google Gemini API for various AI functionalities (test generation, profile matching, chatbot), developing a robust OCR system for CV analysis, managing different user roles with complex permissions, and implementing real-time communication via WebSockets for a smooth user experience.",
            ar: "كانت التحديات الرئيسية تشمل دمج واجهة برمجة تطبيقات Google Gemini لمختلف وظائف الذكاء الاصطناعي (إنشاء الاختبارات، مطابقة الملفات الشخصية، الشات بوت)، وتطوير نظام OCR قوي لتحليل السير الذاتية، وإدارة أدوار المستخدمين المختلفة مع أذونات معقدة، وتطبيق الاتصال في الوقت الفعلي عبر WebSockets لتجربة مستخدم سلسة."
        },
        screenshots: [
            "https://drive.google.com/thumbnail?id=1YKWXXNIvbbHKadBLr5IWKTGW16JP0kRi&sz=w1920",
            "https://drive.google.com/thumbnail?id=1w-WzaHZ8rPw_Pn251LL4CTuVn7ME7b5g&sz=w1920",
            "https://drive.google.com/thumbnail?id=12JQ7-nSu3hEmHlBnwXDWDW2A9vduWN7W&sz=w1920",
            "https://drive.google.com/thumbnail?id=10No2dnWI0wWrBctgu-bzTWff7Zm0OCno&sz=w1920",
            "https://drive.google.com/thumbnail?id=1VQ6zoc0wiOaY17hhJyfVVT4IfOS-80S6&sz=w1920",
            "https://drive.google.com/thumbnail?id=15ZmZt4LqiXm1cuDMz6uUeDpsLNCYBujn&sz=w1920",
            "https://drive.google.com/thumbnail?id=1QRd42za36zdRkebhcfph5e6oBgOB1Nub&sz=w1920",
            "https://drive.google.com/thumbnail?id=1DxWmPU-SBnSUZFIm-V8SoQTsEHPzP8QP&sz=w1920",
            "https://drive.google.com/thumbnail?id=1Dnk5ZfI9z2Cn3I5boIuaToUyXHows2tQ&sz=w1920",
            "https://drive.google.com/thumbnail?id=11rvSS3RikGu-QQaCaE3fM76RbN6kOWQa&sz=w1920",
            "https://drive.google.com/thumbnail?id=1fq2nQoHfE01jBRYjrTwjKIlQdTRg9BEJ&sz=w1920",
            "https://drive.google.com/thumbnail?id=1UAKd1z_ZC7cEJaOPRcc89O2P0NKTOwTm&sz=w1920",
            "https://drive.google.com/thumbnail?id=1zpBjnMotY5iCEQh5wqAW1st7gvM3m8t0&sz=w1920",
            "https://drive.google.com/thumbnail?id=1RVdcH6lLZk19e_vmhLX11PmJsPchwfKQ&sz=w1920",
            "https://drive.google.com/thumbnail?id=1XXW-hHtHIten6zntkobU6GS5VTwY0Rv_&sz=w1920",
            "https://drive.google.com/thumbnail?id=1T_SHE6AfKVUoxW21nuAfowh7hnNcF2ST&sz=w1920",
            "https://drive.google.com/thumbnail?id=1qMg3ajgmNlg76GATUihjK3mGaE_yRbRA&sz=w1920"
        ]
    },
    'menu-pro': {
        title: {
            fr: "Site Vitrine Menu Pro",
            en: "Professional Menu Showcase Site",
            ar: "موقع عرض قائمة طعام احترافية"
        },
        demoUrl: 'https://drive.google.com/file/d/1eDVqiDIvMe4c-SABw8ue1RUhksbM71Qq/preview',
        demoType: 'video',
        logoPath: 'https://drive.google.com/thumbnail?id=1hcwZxXXsghUOmIONt45usftlI2Krfjmb&sz=w500',
        details: {
            fr: "Application innovante pour découvrir des restaurants et leurs menus, avec des outils dédiés aux propriétaires. Réalisée avec HTML, CSS, JavaScript et ReactJS, elle offre une expérience utilisateur fluide et interactive, incluant l'accueil, les services, la galerie, une section à propos et un contact.",
            en: "Innovative application for discovering restaurants and their menus, with dedicated tools for owners. Built with HTML, CSS, JavaScript, and ReactJS, it offers a smooth and interactive user experience, including home, services, gallery, about, and contact sections.",
            ar: "تطبيق مبتكر لاكتشاف المطاعم وقوائم طعامها، مع أدوات مخصصة للمالكين. تم إنشاؤه باستخدام HTML و CSS و JavaScript و ReactJS، ويوفر تجربة مستخدم سلسة وتفاعلية، تشمل الأقسام الرئيسية، الخدمات، المعرض، نبذة عنا، واتصل بنا."
        },
        features: {
            fr: [
                "Interface de découverte de restaurants attrayante",
                "Catalogue de menus varié et personnalisé",
                "Outils dédiés aux propriétaires pour la gestion des menus"
            ],
            en: [
                "Attractive restaurant discovery interface",
                "Varied and personalized menu catalog",
                "Dedicated tools for owners to manage menus"
            ],
            ar: [
                "واجهة تكتشاف المطاعم مثيرة للاهتمام",
                "كتالوج قوائم متنوع وشخصي",
                "أدوات مخصصة للمالكين لإدارة القوائم"
            ]
        },
        technologies: {
            fr: [
                "HTML, CSS, JavaScript pour le frontend",
                "ReactJS pour le frontend",
                "Bootstrap pour le design",
                "EmailJS pour la newsletter"
            ],
            en: [
                "HTML, CSS, JavaScript for frontend",
                "ReactJS for frontend",
                "Bootstrap for design",
                "EmailJS for newsletter"
            ],
            ar: [
                "HTML، CSS، JavaScript للواجهة الأمامية",
                "ReactJS للواجهة الأمامية",
                "Bootstrap للتصميم",
                "EmailJS للنشرة البريدية"
            ]
        },
        challenges: {
            fr: "Défis : Intégrer des systèmes de paiement, gérer les erreurs de réseau, optimiser les performances de la base de données, et assurer la scalabilité du système.",
            en: "Challenges: Integrate payment systems, manage network errors, optimize database performance, and ensure system scalability.",
            ar: "التحديات: دمج أنظمة دفع، إدارة أخطاء الشبكة، تحسين أداء قاعدة البيانات، وضمان توسعة النظام."
        },
        screenshots: [
            "https://drive.google.com/thumbnail?id=1OY5IZqB6YrP06Or39bnFn2KbzYyVNShL&sz=w1920",
            "https://drive.google.com/thumbnail?id=1pMAI1IEskM1XkCPVwIa4fTawVPgcMtL-&sz=w1920",
            "https://drive.google.com/thumbnail?id=1_7JyYpvazbaxs_HWRJo2rgIVevJ1dNjq&sz=w1920",
            "https://drive.google.com/thumbnail?id=1TOE_u1U3pNclGzCYxyOdDPK8uZTEuH7j&sz=w1920",
            "https://drive.google.com/thumbnail?id=1_zDLKppMLSLAS0Kno6xWNEQ6woMPUTq_&sz=w1920",
            "https://drive.google.com/thumbnail?id=1a8RIcnkpPhTvcoPsF2xdLbbIclNd0RX_&sz=w1920",
            "https://drive.google.com/thumbnail?id=1kUhx5rIyGz1a2dTm1LMDEWB79-Syb2w9&sz=w1920",
            "https://drive.google.com/thumbnail?id=1hjfi3iEyGD2faiDrshrozWwyuIcj6n4-&sz=w1920",
            "https://drive.google.com/thumbnail?id=1febH8SJVldJyY7I1iS3xU8XpjWAgt6fy&sz=w1920",
            "https://drive.google.com/thumbnail?id=1JuTXPnP46gqHocBFR6mvJKemp1TOn4xg&sz=w1920",
            "https://drive.google.com/thumbnail?id=1-2XjF36AHjsy0zxLO5OE66Ahj56rYTAX&sz=w1920",
            "https://drive.google.com/thumbnail?id=1Syjdisuss8pGenvDwagaKYLUZcH2pOjQ&sz=w1920"
        ]
    },
    'valentino-blender': {
        title: {
            fr: "Modélisation 3D de Parfum Valentino",
            en: "Valentino Perfume Bottle 3D Modeling",
            ar: "نمذجة ثلاثية الأبعاد لزجاجة عطر فالنتينو"
        },
        demoUrl: 'https://drive.google.com/file/d/1y11MzijVpWC7RiBVkl0T9G3SncMqp0TE/preview',
        demoType: 'video',
        logoPath: 'https://drive.google.com/thumbnail?id=1XfiVgMBNJEu857YqiE5GmQo-KizHs7z8&sz=w500',
        details: {
            fr: "Modélisation 3D détaillée d'un flacon de parfum Valentino avec Blender, mettant en valeur des compétences en modélisation 3D et visualisation de produits. Ce projet illustre la capacité à créer des rendus réalistes pour des objets complexes.",
            en: "Detailed 3D modeling of a Valentino perfume bottle with Blender, showcasing skills in 3D modeling and product visualization. This project demonstrates the ability to create realistic renderings for complex objects.",
            ar: "نمذجة ثلاثية الأبعاد مفصلة لزجاجة عطر فالنتينو باستخدام Blender، مع إبراز المهارات في النمذجة ثلاثية الأبعاد وتصور المنتج. يوضح هذا المشروع القدرة على إنشاء عروض واقعية للكائنات المعقدة."
        },
        features: {
            fr: [
                "Modélisation 3D détaillée de la bouteille",
                "Utilisation de Blender pour la modélisation",
                "Personnalisation des matériaux et des textures",
                "Rendus réalistes et photoréalistes",
                "Visualisation détaillée des détails",
                "Intégration avec des outils de rendu",
                "Sauvegarde des modèles",
                "Intégration avec des outils de rendu"
            ],
            en: [
                "Detailed 3D modeling of the bottle",
                "Using Blender for modeling",
                "Personalization of materials and textures",
                "Realistic and photorealistic renderings",
                "Detailed visualization of details",
                "Integration with rendering tools",
                "Model saving",
                "Integration with rendering tools"
            ],
            ar: [
                "نمذجة ثلاثية الأبعاد مفصلة للزجاجة",
                "استخدام Blender للنمذجة",
                "التخصيص في المواد والنماذج",
                "عروض واقعية وفوتورية",
                "تصور مفصل للتفاصيل",
                "دمج مع أدوات التقديم",
                "حفظ النماذج",
                "دمج مع أدوات التقديم"
            ]
        },
        technologies: {
            fr: [
                "Blender pour la modélisation 3D"
            ],
            en: [
                "Blender for 3D modeling"
            ],
            ar: [
                "Blender للنمذجة ثلاثية الأبعاد"
            ]
        },
        challenges: {
            fr: "Défis : Optimiser les performances de Blender, gérer les textures complexes, créer des rendus photoréalistes, et assurer la stabilité du code.",
            en: "Challenges: Optimize Blender performance, manage complex textures, create photorealistic renderings, and ensure code stability.",
            ar: "التحديات: تحسين أداء Blender، إدارة النماذج المعقدة، إنشاء عروض فوتورية، وضمان استقرار الكود."
        },
        screenshots: [
        ]
    },
    'mexicano-food-branding': {
        title: {
            fr: "Identité Visuelle de Cuisine Mexicaine",
            en: "Mexican Food Branding Identity",
            ar: "هوية بصرية للمأكولات المكسيكية"
        },
        demoUrl: 'https://drive.google.com/thumbnail?id=1NLsZ8yFk30QpdEdzgEe_IsKUGH7pKOoW&sz=w1920',
        demoType: 'image',
        logoPath: 'https://drive.google.com/thumbnail?id=1NLsZ8yFk30QpdEdzgEe_IsKUGH7pKOoW&sz=w500',
        details: {
            fr: "Création complète de l'identité visuelle pour TacoLoco, un restaurant de cuisine mexicaine. Utilisation d'Adobe Illustrator pour le design graphique et le branding, couvrant le logo, le slogan, les couleurs, la typographie, et les supports publicitaires.",
            en: "Complete visual identity creation for a Mexican restaurant.",
            ar: "إنشاء هوية بصرية كاملة لمطعم مكسيكي."
        },
        features: {
            fr: [
                "Création de logo",
                "Design de la charte graphique",
                "Conception des supports de communication",
                "Palette de couleurs personnalisée",
                "Typographie unique",
                "Déclinaisons du logo",
                "Mockups de présentation"
            ],
            en: [
                "Logo creation",
                "Graphic charter design",
                "Communication media design",
                "Custom color palette",
                "Unique typography",
                "Logo variations",
                "Presentation mockups"
            ],
            ar: [
                "إنشاء الشعار",
                "تصميم الميثاق الجرافيكي",
                "تصميم وسائل التواصل",
                "لوحة ألوان مخصصة",
                "طباعة فريدة",
                "تنويعات الشعار",
                "نماذج العرض"
            ]
        },
        technologies: {
            fr: [
                "Adobe Illustrator",
                "Techniques de branding"
            ],
            en: [
                "Adobe Illustrator",
                "Techniques de branding"
            ],
            ar: [
                "Adobe Illustrator",
                "Techniques de branding"
            ]
        },
        challenges: {
            fr: "Créer une identité visuelle unique qui capture l'essence de la cuisine mexicaine tout en restant moderne et attrayant.",
            en: "Create a unique visual identity that captures the essence of Mexican cuisine while remaining modern and appealing.",
            ar: "إنشاء هوية بصرية فريدة تلتقط جوهر المطبخ المكسيكي مع الحفاظ على الحداثة والجاذبية."
        },
        screenshots: [
            "https://drive.google.com/thumbnail?id=1oFaAHeYVyf-xO45RssvXsd69kHzaPiYl&sz=w1920",
            "https://drive.google.com/thumbnail?id=1ygF9Gtga-c0ncE5hAOXwy38Xr3W2Zr9Y&sz=w1920",
            "https://drive.google.com/thumbnail?id=1VH1u4dh09WnOzzozYN-BRjW8AaXMw6d3&sz=w1920",
            "https://drive.google.com/thumbnail?id=1cvWsxcgAvitX1ICe3Z7Vzr0e7Sr0Laag&sz=w1920",
            "https://drive.google.com/thumbnail?id=1nSAgwB-_Z7WifEAOLJi-YAuragVyOrX3&sz=w1920",
            "https://drive.google.com/thumbnail?id=1wSHK-iiJLFXHhDns1Qp9YtMTNcNr9Xg_&sz=w1920"
        ]
    }
};

// experienceData is now defined in js/experience.js and merged globally.
// This file only needs to define projectsData

// Ensure allProjects is defined globally (e.g., in script.js or before this file) then populate it.
// For now, assume it's available or define it if not.
if (typeof allProjects === 'undefined') {
    var allProjects = {};
}
Object.assign(allProjects, projectsData);

// Fonction pour ouvrir les captures d'écran
// function openScreenshots(projectId) {
//     const project = allProjects[projectId];
//     if (!project || !project.screenshots || project.screenshots.length === 0) return;

//     // Call the global openImageGallery function from script.js
//     window.openImageGallery(project.screenshots, 0, project.title ? project.title[localStorage.getItem('language') || 'fr'] : "Captures d'écran");
// }

// Fonction pour ouvrir les démos
// function openDemo(projectId, projectObj = null) {
//     const project = projectObj || allProjects[projectId];
//     if (!project || !project.demoUrl) return;

//     const modal = document.getElementById('demoModal');
//     const demoTitle = document.getElementById('demoTitle');
//     const demoContainer = document.getElementById('demoContainer');
//     const currentLang = localStorage.getItem('language') || 'fr';

//     demoTitle.textContent = project.title ? project.title[currentLang] : "Démo Live";
//     demoContainer.innerHTML = ''; // Clear previous content
//     
//     // Configurer le contenu de la démo selon le type
//     if (project.demoType === 'iframe' && project.demoUrl) {
//         demoContainer.innerHTML = `
//             <iframe src="${project.demoUrl}" 
//                     title="${project.title ? project.title[currentLang] : "Démo Live"}" 
//                     allowfullscreen>
//             </iframe>
//         `;
//     } else if (project.demoType === 'external' && project.demoUrl) {
//         demoContainer.innerHTML = `
//             <div class="demo-placeholder">
//                 <i class="fas fa-external-link-alt"></i>
//                 <h3><span data-fr="Démo Externe" data-en="External Demo" data-ar="عرض خارجي">Démo Externe</span></h3>
//                 <p><span data-fr="Ce projet nécessite une ouverture dans un nouvel onglet." data-en="This project requires opening in a new tab." data-ar="يتطلب هذا المشروع الفتح في علامة تبويب جديدة.">Ce projet nécessite une ouverture dans un nouvel onglet.</span></p>
//                 <button class="btn btn-primary" onclick="window.open('${project.demoUrl}', '_blank')">
//                     <i class="fas fa-external-link-alt"></i> <span data-fr="Ouvrir la Démo" data-en="Open Demo" data-ar="افتح العرض">Ouvrir la Démo</span>
//                 </button>
//             </div>
//         `;
//     } else if (project.demoType === 'video' && project.demoUrl) {
//         demoContainer.innerHTML = `
//             <div class="video-player-container">
//                 <video controls autoplay loop muted playsinline>
//                     <source src="${project.demoUrl}" type="video/mp4">
//                     <span data-fr="Votre navigateur ne supporte pas la balise vidéo." data-en="Your browser does not support the video tag." data-ar="متصفحك لا يدعم علامة الفيديو.">Your browser does not support the video tag.</span>
//                 </video>
//             </div>
//         `;
//     } else if (project.demoType === 'image' && project.screenshots && project.screenshots.length > 0) {
//         // For 'image' type, open the image gallery modal
//         window.openImageGallery(project.screenshots, 0, project.title ? project.title[currentLang] : "Captures d'écran");
//         return; // Prevent showing the general demo modal
//     }
//     else {
//         demoContainer.innerHTML = `
//             <div class="demo-placeholder">
//                 <i class="fas fa-tools"></i>
//                 <h3><span data-fr="Démo en Préparation" data-en="Demo in Preparation" data-ar="العرض قيد الإعداد">Démo en Préparation</span></h3>
//                 <p><span data-fr="La démo live de ce projet sera bientôt disponible." data-en="The live demo of this project will be available soon." data-ar="سيكون العرض المباشر لهذا المشروع متاحًا قريبًا.">La démo live de ce projet sera bientôt disponible.</span></p>
//                 <div style="margin-top: 2rem;">
//                     <i class="fas fa-clock" style="font-size: 2rem; color: var(--primary-color);"></i>
//                     <p><span data-fr="Démo en cours de développement..." data-en="Demo under development..." data-ar="العرض قيد التطوير...">Démo en cours de développement...</span></p>
//                 </div>
//             </div>
//         `;
//     }
//     
//     // Afficher le modal
//     modal.classList.add('active');
//     
//     // Empêcher le défilement de la page
//     document.body.style.overflow = 'hidden';
// }

// Fonction pour fermer les modals (modifié pour gérer toutes les modals)
// function closeModal(modalId) {
//     const modal = document.getElementById(modalId);
//     if (modal) {
//         modal.classList.remove('active');
//     }
//     
//     const activeModals = document.querySelectorAll('.modal.active');
//     if (activeModals.length === 0) {
//         document.body.style.overflow = '';
//     }

//     // Clear specific modal content
//     if (modalId === 'imageGalleryModal') {
//         const galleryImage = document.getElementById('galleryImage');
//         if (galleryImage) galleryImage.src = '';
//     } else if (modalId === 'demoModal') {
//         const demoContainer = document.getElementById('demoContainer');
//         if (demoContainer) demoContainer.innerHTML = '';
//         const videoPlayer = demoContainer.querySelector('video');
//         if (videoPlayer) {
//             videoPlayer.pause();
//             videoPlayer.src = '';
//         }
//     } else if (modalId === 'projectDetailsModal') {
//         const projectDetailsTitle = document.getElementById('projectDetailsTitle');
//         const projectDetailsDescription = document.getElementById('projectDetailsDescription');
//         if (projectDetailsTitle) projectDetailsTitle.textContent = '';
//         if (projectDetailsDescription) projectDetailsDescription.textContent = '';
//     }
// }

// Navigation au clavier pour les modals
// document.addEventListener('keydown', function(event) {
//     const imageGalleryModal = document.getElementById('imageGalleryModal');
//     const demoModal = document.getElementById('demoModal');
//     const projectDetailsModal = document.getElementById('projectDetailsModal');

//     if (imageGalleryModal && imageGalleryModal.classList.contains('active')) {
//         if (event.key === 'ArrowLeft') {
//             // Call global changeGalleryImage
//             if (window.changeGalleryImage) window.changeGalleryImage(-1);
//         } else if (event.key === 'ArrowRight') {
//             // Call global changeGalleryImage
//             if (window.changeGalleryImage) window.changeGalleryImage(1);
//         } else if (event.key === 'Escape') {
//             closeModal('imageGalleryModal');
//         }
//     } else if (demoModal && demoModal.classList.contains('active')) {
//         if (event.key === 'Escape') {
//             closeModal('demoModal');
//         }
//     } else if (projectDetailsModal && projectDetailsModal.classList.contains('active')) {
//         if (event.key === 'Escape') {
//             closeModal('projectDetailsModal');
//         }
//     }
// });

// Fermer les modals en cliquant à l'extérieur
// window.addEventListener('click', function(event) {
//     const imageGalleryModal = document.getElementById('imageGalleryModal');
//     const demoModal = document.getElementById('demoModal');
//     const projectDetailsModal = document.getElementById('projectDetailsModal');
//     
//     if (imageGalleryModal && event.target === imageGalleryModal) {
//         closeModal('imageGalleryModal');
//     } else if (demoModal && event.target === demoModal) {
//         closeModal('demoModal');
//     } else if (projectDetailsModal && event.target === projectDetailsModal) {
//         closeModal('projectDetailsModal');
//     }
// });

// Initialisation quand le DOM est chargé
// document.addEventListener('DOMContentLoaded', function() {
//     const closeButtons = document.querySelectorAll('.close');
//     closeButtons.forEach(button => {
//         button.addEventListener('click', function() {
//             const modal = this.closest('.modal');
//             if (modal) {
//                 closeModal(modal.id);
//             }
//         });
//     });

//     // Add click listeners for navigation arrows (already handled in script.js)
//     // These are no longer needed here as script.js handles it globally.
// });

// Fonction pour précharger les images des captures d'écran (can remain as it is)
// function preloadScreenshots() {
//     Object.values(allProjects).forEach(project => {
//         if (project.screenshots) {
//             project.screenshots.forEach(screenshotPath => {
//                 const img = new Image();
//                 img.src = screenshotPath;
//             });
//         }
//     });
// }

// Précharger les images au chargement de la page
// window.addEventListener('load', preloadScreenshots);

// Fonction pour ouvrir les détails du projet
// function openProjectDetails(projectId) {
//     const project = allProjects[projectId];
//     if (!project || !project.details) return;

//     const modal = document.getElementById('projectDetailsModal');
//     const projectDetailsTitle = document.getElementById('projectDetailsTitle');
//     const projectDetailsDescription = document.getElementById('projectDetailsDescription');
//     const currentLang = document.documentElement.lang || 'fr'; // Get current language

//     projectDetailsTitle.textContent = project.title ? project.title[currentLang] : project.details[currentLang];
//     projectDetailsDescription.textContent = project.details[currentLang];

//     modal.classList.add('active');
//     document.body.style.overflow = 'hidden';
// } 
