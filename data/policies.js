window.BOLOUP_POLICY_DATA = {
  defaultLanguage: "en",
  languages: [
    { code: "en", label: "English", dir: "ltr" },
    { code: "id", label: "Bahasa Indonesia", dir: "ltr" },
    { code: "ar", label: "العربية", dir: "rtl" },
    { code: "ne", label: "नेपाली", dir: "ltr" },
    { code: "hi", label: "हिन्दी", dir: "ltr" },
    { code: "es", label: "Español", dir: "ltr" },
    { code: "ru", label: "Русский", dir: "ltr" },
    { code: "fr", label: "Français", dir: "ltr" }
  ],
  categories: [
    {
      id: "agency",
      icon: "AG",
      title: { en: "Agency", id: "Agency", ar: "الوكالة", ne: "एजेन्सी" },
      summary: {
        en: "Commission, max share explanation, sub-agency income, extra rewards, and settlement logic for agencies.",
        id: "Komisi, penjelasan max share, income sub-agency, reward tambahan, dan logika settlement untuk agency.",
        ar: "العمولة وشرح الحد الأقصى للمشاركة ودخل الوكالات الفرعية والمكافآت الإضافية ومنطق التسوية للوكالات.",
        ne: "एजेन्सीका लागि कमिसन, अधिकतम शेयर व्याख्या, सब-एजेन्सी आम्दानी, अतिरिक्त पुरस्कार र सेटलमेन्ट तर्क।"
      },
      sections: ["agency-overview", "agency-calculator", "agency-commission", "agency-subagency", "agency-extra-reward"]
    },
    {
      id: "host",
      icon: "HO",
      title: { en: "Host", id: "Host", ar: "المضيف", ne: "होस्ट" },
      summary: {
        en: "General host benefits and base salary rules that apply before Talent Host or Star Host special policies.",
        id: "Benefit host umum dan aturan gaji dasar sebelum kebijakan khusus Talent Host atau Star Host.",
        ar: "مزايا المضيف العامة وقواعد الراتب الأساسية قبل سياسات Talent Host أو Star Host الخاصة.",
        ne: "Talent Host वा Star Host विशेष नीति अघि लागू हुने सामान्य होस्ट सुविधा र आधारभूत तलब नियम।"
      },
      sections: ["host-general", "host-talent", "host-star"]
    },
    {
      id: "coinseller",
      icon: "CS",
      title: { en: "Coinseller", id: "Coinseller", ar: "بائع العملات", ne: "क्वाइनसेलर" },
      summary: {
        en: "Coin seller price rules, exchange rules, recharge rates, and level upgrade requirements.",
        id: "Aturan harga coinseller, exchange, rate recharge, dan persyaratan upgrade level.",
        ar: "قواعد سعر بائع العملات والتبديل ومعدلات الشحن ومتطلبات ترقية المستوى.",
        ne: "क्वाइनसेलर मूल्य नियम, एक्सचेन्ज नियम, रिचार्ज दर र स्तर अपग्रेड आवश्यकता।"
      },
      sections: ["coinseller-overview", "coinseller-levels"]
    },
    {
      id: "bd",
      icon: "BD",
      title: { en: "BD", id: "BD", ar: "تطوير الأعمال", ne: "BD" },
      summary: {
        en: "BD salary policy for effective agency invitations, new agency income, old agency income, and key payout notes.",
        id: "Kebijakan salary BD untuk undangan agency efektif, income agency baru, income agency lama, dan catatan payout penting.",
        ar: "سياسة راتب تطوير الأعمال للوكالات الفعالة ودخل الوكالات الجديدة والقديمة وملاحظات الدفع المهمة.",
        ne: "प्रभावकारी एजेन्सी निमन्त्रणा, नयाँ/पुराना एजेन्सी आम्दानी र महत्वपूर्ण भुक्तानी नोटका लागि BD तलब नीति।"
      },
      sections: ["bd-overview", "bd-new-agency", "bd-old-agency", "bd-notes"]
    }
  ],
  sections: {
    "agency-overview": {
      category: "agency",
      title: { en: "Agency Policy Overview", id: "Ringkasan Kebijakan Agency", ar: "نظرة عامة على سياسة الوكالة", ne: "एजेन्सी नीति परिचय" },
      badge: { en: "Max combined share 93%", id: "Max combined share 93%", ar: "الحد الأقصى المشترك 93%", ne: "अधिकतम संयुक्त शेयर 93%" },
      body: {
        en: [
          "BoloUp offers agency commission up to 20%, plus an extra 15% gift reward for normal gifts.",
          "Under the maximum rate, the combined host + agency share can reach 93%: host share 65%, agency gift reward 15%, and agency commission 13%.",
          "The agency commission is calculated from host income, not directly from total gift coins. At the max rate, agency commission equals 65% host income x 20% commission = 13% of gift value.",
          "The agency's own max income can reach 28%: 15% gift reward + 13% agency commission."
        ],
        id: [
          "BoloUp memberikan komisi agency hingga 20%, ditambah reward gift ekstra 15% untuk normal gift.",
          "Pada rate maksimum, gabungan share host + agency dapat mencapai 93%: host share 65%, reward gift agency 15%, dan komisi agency 13%.",
          "Komisi agency dihitung dari income host, bukan langsung dari total coin gift. Pada rate maksimum, komisi agency = 65% income host x 20% komisi = 13% dari nilai gift.",
          "Income maksimum agency sendiri dapat mencapai 28%: reward gift 15% + komisi agency 13%."
        ],
        ar: [
          "تقدم BoloUp عمولة وكالة تصل إلى 20%، بالإضافة إلى مكافأة هدايا إضافية 15% للهدايا العادية.",
          "عند الحد الأقصى، يمكن أن تصل الحصة المشتركة للمضيف + الوكالة إلى 93%: حصة المضيف 65%، مكافأة هدايا الوكالة 15%، وعمولة الوكالة 13%.",
          "يتم احتساب عمولة الوكالة من دخل المضيف، وليس مباشرة من إجمالي عملات الهدية. عند الحد الأقصى: 65% دخل المضيف × 20% عمولة = 13% من قيمة الهدية.",
          "يمكن أن يصل دخل الوكالة نفسها إلى 28%: مكافأة هدايا 15% + عمولة وكالة 13%."
        ],
        ne: [
          "BoloUp ले एजेन्सीलाई 20% सम्म कमिसन र सामान्य gift मा थप 15% gift reward दिन्छ।",
          "अधिकतम दरमा host + agency को संयुक्त share 93% पुग्न सक्छ: host share 65%, agency gift reward 15%, र agency commission 13%।",
          "Agency commission कुल gift coins बाट सीधै होइन, host income बाट गणना हुन्छ। अधिकतम दरमा commission = 65% host income x 20% = gift value को 13%।",
          "Agency को आफ्नै अधिकतम income 28% पुग्न सक्छ: 15% gift reward + 13% agency commission।"
        ]
      },
      meta: { version: "Source 2026-05-29", updated: "2026-05-29" }
    },
    "agency-calculator": {
      category: "agency",
      title: { en: "Agency Revenue Calculator", id: "Kalkulator Income Agency", ar: "حاسبة دخل الوكالة", ne: "एजेन्सी आम्दानी क्यालकुलेटर" },
      badge: { en: "Max 93%", id: "Max 93%", ar: "الحد الأقصى 93%", ne: "अधिकतम 93%" },
      calculator: true,
      body: {
        en: [
          "Use this calculator to estimate the maximum diamond distribution when a host receives gift coins.",
          "Default rates use the maximum case: host share 65%, agency gift reward 15%, and agency commission 20% of host income."
        ],
        id: [
          "Gunakan kalkulator ini untuk menghitung estimasi distribusi diamond maksimum saat host menerima gift coin.",
          "Rate default memakai kondisi maksimum: host share 65%, reward gift agency 15%, dan komisi agency 20% dari income host."
        ],
        ar: [
          "استخدم هذه الحاسبة لتقدير توزيع الألماس الأقصى عندما يتلقى المضيف عملات هدايا.",
          "تستخدم النسب الافتراضية الحالة القصوى: حصة المضيف 65%، مكافأة هدايا الوكالة 15%، وعمولة الوكالة 20% من دخل المضيف."
        ],
        ne: [
          "Host ले gift coins पाएपछि अधिकतम diamond वितरण अनुमान गर्न यो क्यालकुलेटर प्रयोग गर्नुहोस्।",
          "Default दर अधिकतम केस हो: host share 65%, agency gift reward 15%, र agency commission host income को 20%।"
        ]
      },
      meta: { version: "Max rate model", updated: "2026-05-29" }
    },
    "agency-commission": {
      category: "agency",
      title: { en: "Commission Rules", id: "Aturan Komisi", ar: "قواعد العمولة", ne: "कमिसन नियम" },
      badge: { en: "Up to 20% + 15%", id: "Hingga 20% + 15%", ar: "حتى 20% + 15%", ne: "20% + 15% सम्म" },
      body: {
        en: [
          "Today's agency commission rate is determined by gift diamonds earned by all hosts in the last 30 days, excluding today.",
          "Basic commission = host basic income x commission rate. Host basic income includes host gift income and host call income.",
          "Valid income includes all host basic income and all agency self income. It counts hosts under your agency and hosts under agencies invited through your link.",
          "Sub-agency commission = sub-agency host basic income x (your commission rate - sub-agency commission rate)."
        ],
        id: [
          "Rate komisi agency hari ini ditentukan oleh gift diamond semua host dalam 30 hari terakhir, tidak termasuk hari ini.",
          "Komisi dasar = income dasar host x rate komisi. Income dasar host mencakup income gift dan income call host.",
          "Valid income mencakup semua income dasar host dan semua self income agency. Ini termasuk host di agency Anda dan host di agency yang diundang melalui link Anda.",
          "Komisi sub-agency = income dasar host sub-agency x (rate komisi Anda - rate komisi sub-agency)."
        ],
        ar: [
          "يتم تحديد معدل عمولة الوكالة اليوم حسب ألماس الهدايا الذي كسبه جميع المضيفين خلال آخر 30 يوماً، باستثناء اليوم.",
          "العمولة الأساسية = الدخل الأساسي للمضيف × معدل العمولة. يشمل الدخل الأساسي دخل الهدايا ودخل المكالمات.",
          "يشمل الدخل الصالح كل دخل المضيفين الأساسي وكل دخل الوكالة الذاتي، بما في ذلك المضيفون تحت وكالتك والوكالات المدعوة عبر رابطك.",
          "عمولة الوكالة الفرعية = الدخل الأساسي لمضيفي الوكالة الفرعية × (معدل عمولتك - معدل عمولة الوكالة الفرعية)."
        ],
        ne: [
          "आजको agency commission rate पछिल्लो 30 दिनमा सबै host ले कमाएको gift diamonds बाट निर्धारण हुन्छ, आजको दिन बाहेक।",
          "Basic commission = host basic income x commission rate। Host basic income मा gift income र call income पर्छ।",
          "Valid income मा सबै host basic income र agency self income पर्छ। यसले तपाईंको agency र तपाईंको link बाट invited agency का host समेट्छ।",
          "Sub-agency commission = sub-agency host basic income x (your commission rate - sub-agency commission rate)।"
        ]
      },
      tables: [
        {
          title: { en: "Agency Commission Level", id: "Level Komisi Agency", ar: "مستوى عمولة الوكالة", ne: "एजेन्सी कमिसन स्तर" },
          headers: [
            { en: "Level", id: "Level", ar: "المستوى", ne: "स्तर" },
            { en: "Earning, past 30 days diamonds", id: "Penghasilan 30 hari terakhir, diamond", ar: "الأرباح خلال آخر 30 يوماً بالألماس", ne: "पछिल्लो 30 दिनको earning, diamonds" },
            { en: "Earning, past 30 days USD", id: "Penghasilan 30 hari terakhir, USD", ar: "الأرباح خلال آخر 30 يوماً بالدولار", ne: "पछिल्लो 30 दिनको earning, USD" },
            { en: "Commission rate", id: "Rate komisi", ar: "معدل العمولة", ne: "कमिसन दर" }
          ],
          rows: [
            ["D", "0 - 1,999,999", "0 - 199", "4%"],
            ["C", "2,000,000 - 9,999,999", "200 - 999", "8%"],
            ["B", "10,000,000 - 49,999,999", "1,000 - 4,999", "12%"],
            ["A", "50,000,000 - 149,999,999", "5,000 - 14,999", "16%"],
            ["S", "150,000,000+", "15,000+", "20%"]
          ]
        }
      ],
      meta: { version: "Source 2026-05-29", updated: "2026-05-29" }
    },
    "agency-subagency": {
      category: "agency",
      title: { en: "Sub-agency Commission", id: "Komisi Sub-agency", ar: "عمولة الوكالة الفرعية", ne: "Sub-agency commission" },
      badge: { en: "Rate difference", id: "Selisih rate", ar: "فرق المعدل", ne: "Rate difference" },
      body: {
        en: [
          "Commission from an invited agency is calculated by the difference between your commission rate and the invited agency's commission rate.",
          "Formula: sub-agency commission = sub-agency host basic income x (your commission rate - sub-agency commission rate).",
          "Example from the source policy: Agency A invited B and C, and B invited D. A's valid income is 50M + 30M + 60M = 140M, so A's commission rate is 16%. B's valid income is 30M + 5M = 35M, so B's commission rate is 12%."
        ],
        id: [
          "Komisi dari agency yang diundang dihitung dari selisih antara rate komisi Anda dan rate komisi agency yang diundang.",
          "Formula: komisi sub-agency = income dasar host sub-agency x (rate komisi Anda - rate komisi sub-agency).",
          "Contoh dari sumber: Agency A mengundang B dan C, lalu B mengundang D. Valid income A adalah 50M + 30M + 60M = 140M, sehingga rate komisi A adalah 16%. Valid income B adalah 30M + 5M = 35M, sehingga rate komisi B adalah 12%."
        ],
        ar: [
          "يتم احتساب عمولة الوكالة المدعوة من الفرق بين معدل عمولتك ومعدل عمولة الوكالة المدعوة.",
          "المعادلة: عمولة الوكالة الفرعية = الدخل الأساسي لمضيفي الوكالة الفرعية × (معدل عمولتك - معدل عمولة الوكالة الفرعية).",
          "مثال من المصدر: الوكالة A دعت B و C، و B دعت D. الدخل الصالح لـ A هو 50M + 30M + 60M = 140M، لذلك معدل A هو 16%. الدخل الصالح لـ B هو 30M + 5M = 35M، لذلك معدل B هو 12%."
        ],
        ne: [
          "Invited agency बाट commission तपाईंको commission rate र invited agency को commission rate बीचको difference बाट calculate हुन्छ।",
          "Formula: sub-agency commission = sub-agency host basic income x (your commission rate - sub-agency commission rate)।",
          "Source example: Agency A ले B र C invite गर्‍यो, B ले D invite गर्‍यो। A को valid income 50M + 30M + 60M = 140M, त्यसैले A commission rate 16%। B को valid income 30M + 5M = 35M, त्यसैले B commission rate 12%।"
        ]
      },
      tables: [
        {
          title: { en: "Sub-agency Example", id: "Contoh Sub-agency", ar: "مثال الوكالة الفرعية", ne: "Sub-agency example" },
          headers: [
            { en: "Agency", id: "Agency", ar: "الوكالة", ne: "एजेन्सी" },
            { en: "Valid income", id: "Valid income", ar: "الدخل الصالح", ne: "Valid income" },
            { en: "Commission rate", id: "Rate komisi", ar: "معدل العمولة", ne: "कमिसन दर" },
            { en: "Commission example", id: "Contoh komisi", ar: "مثال العمولة", ne: "Commission example" }
          ],
          rows: [
            ["A", "50M + 30M + 60M = 140M", "16%", "Self commission: 50M x 16% = 8M"],
            ["B", "30M + 5M = 35M", "12%", "Sub-agency commission to A: 30M x (16% - 12%) = 1.2M"],
            ["C", "60M", "16%", "No extra rate difference in the provided example"],
            ["A total", "-", "-", "8M + 1.2M = 9.2M"]
          ]
        }
      ],
      meta: { version: "Source 2026-05-29", updated: "2026-05-29" }
    },
    "agency-extra-reward": {
      category: "agency",
      title: { en: "Agency Extra Rewards", id: "Reward Tambahan Agency", ar: "مكافآت الوكالة الإضافية", ne: "एजेन्सी अतिरिक्त पुरस्कार" },
      badge: { en: "Activity rewards", id: "Reward aktivitas", ar: "مكافآت الأنشطة", ne: "गतिविधि पुरस्कार" },
      body: {
        en: [],
        id: [],
        ar: [],
        ne: []
      },
      activities: [
        {
          title: { en: "Agency Level Activity", id: "Agency Level Activity", ar: "نشاط مستوى الوكالة", ne: "Agency Level Activity" },
          image: "assets/policy-images/agency/image6.png",
          description: { en: "Upgrade your agency to earn upgrade rewards and weekly leaderboard rewards. The source policy highlights agency level rewards up to $20,000.", id: "Upgrade agency untuk mendapatkan reward upgrade dan leaderboard mingguan. Sumber policy menampilkan agency level reward hingga $20,000.", ar: "قم بترقية وكالتك لكسب مكافآت الترقية ولوحة الصدارة الأسبوعية. يبرز المصدر مكافآت مستوى الوكالة حتى 20,000 دولار.", ne: "Upgrade rewards र weekly leaderboard rewards कमाउन agency upgrade गर्नुहोस्। Source policy मा agency level rewards $20,000 सम्म देखाइएको छ." }
        },
        {
          title: { en: "Invite New Users Activity", id: "Invite New Users Activity", ar: "نشاط دعوة مستخدمين جدد", ne: "Invite New Users Activity" },
          image: "assets/policy-images/agency/image3.png",
          description: { en: "Invite new users. When invited users recharge and bet in games, you can earn points and weekly rewards up to $5,500.", id: "Undang user baru. Saat user undangan recharge dan bet di game, Anda bisa mendapat poin dan reward mingguan hingga $5,500.", ar: "ادعُ مستخدمين جدداً. عندما يشحن المستخدمون المدعوون ويراهنون في الألعاب، يمكنك كسب نقاط ومكافآت أسبوعية حتى 5,500 دولار.", ne: "नयाँ users invite गर्नुहोस्। Invited users ले recharge र game bet गर्दा तपाईंले points र weekly rewards $5,500 सम्म पाउन सक्नुहुन्छ." }
        },
        {
          title: { en: "Daily Room Game Profits", id: "Daily Room Game Profits", ar: "أرباح ألعاب الغرفة اليومية", ne: "Daily Room Game Profits" },
          image: "assets/policy-images/agency/image1.png",
          description: { en: "The more users bet on games in your room, the higher your room profit sharing reward can become.", id: "Semakin banyak user bet game di room Anda, semakin tinggi reward profit sharing room yang bisa didapat.", ar: "كلما زاد رهان المستخدمين في ألعاب غرفتك، زادت مكافأة مشاركة أرباح الغرفة.", ne: "तपाईंको room मा users ले game bet धेरै गरेमा room profit sharing reward अझ बढ्न सक्छ." }
        },
        {
          title: { en: "Game Loss Rebate Activity", id: "Game Loss Rebate Activity", ar: "نشاط استرداد خسائر الألعاب", ne: "Game Loss Rebate Activity" },
          image: "assets/policy-images/agency/image7.png",
          description: { en: "BoloUp may cover part of game losses and return rewards through the game loss rebate activity.", id: "BoloUp dapat menanggung sebagian loss game dan mengembalikan reward melalui aktivitas game loss rebate.", ar: "قد تغطي BoloUp جزءاً من خسائر الألعاب وتعيد المكافآت من خلال نشاط استرداد خسائر الألعاب.", ne: "BoloUp ले game loss को केही भाग cover गरी game loss rebate activity मार्फत rewards return गर्न सक्छ." }
        },
        {
          title: { en: "Host Invite Reward", id: "Host Invite Reward", ar: "مكافأة دعوة المضيف", ne: "Host Invite Reward" },
          image: "assets/policy-images/agency/image2.png",
          description: { en: "Invite each host for a chance to spin and win up to $20.", id: "Undang setiap host untuk mendapat kesempatan spin dan menang hingga $20.", ar: "ادعُ كل مضيف للحصول على فرصة للدوران والفوز حتى 20 دولاراً.", ne: "प्रत्येक host invite गर्दा spin गर्ने र $20 सम्म जित्ने मौका पाउन सकिन्छ." }
        }
      ],
      meta: { version: "Source 2026-05-29", updated: "2026-05-29" }
    },
    "host-general": {
      category: "host",
      title: { en: "General Host Policy", id: "Kebijakan Host Umum", ar: "سياسة المضيف العامة", ne: "सामान्य होस्ट नीति" },
      badge: { en: "Applies to all hosts", id: "Berlaku untuk semua host", ar: "تنطبق على جميع المضيفين", ne: "सबै होस्टमा लागू" },
      body: {
        en: [
          "Host benefits include up to 65% normal gift share, hourly salary, and task rewards.",
          "Normal gift share is 65%. Lucky gift share is 2%-4%.",
          "New hosts can receive fixed/free target salary of $3.5 for the first week.",
          "Daily withdrawal and self withdrawal are available.",
          "New hosts receive time-limited benefits after onboarding: the first 7 days are free target working bonuses, followed by 21 days of special L-level salary.",
          "Once a host earns 300,000 diamonds, the host is directly upgraded to Level H.",
          "Normal host salary level is decided by earnings within 7 days, including today. 10,000 diamonds = $1. Male charm level must be at least 8.",
          "Salary may be adjusted based on performance. Final details follow the app interface."
        ],
        id: [
          "Benefit host mencakup normal gift share hingga 65%, salary per jam, dan task reward.",
          "Normal gift share adalah 65%. Lucky gift share adalah 2%-4%.",
          "Host baru dapat menerima fixed/free target salary $3,5 untuk minggu pertama.",
          "Daily withdrawal dan self withdrawal tersedia.",
          "Host baru mendapat benefit terbatas setelah onboarding: 7 hari pertama free target working bonus, lalu 21 hari special L-level salary.",
          "Setelah host memperoleh 300.000 diamond, host langsung naik ke Level H.",
          "Level salary host normal ditentukan oleh earning dalam 7 hari, termasuk hari ini. 10.000 diamond = $1. Male charm level minimal 8.",
          "Salary dapat disesuaikan berdasarkan performa. Detail final mengikuti tampilan app."
        ],
        ar: [
          "تشمل مزايا المضيف مشاركة هدايا عادية تصل إلى 65%، وراتباً بالساعة، ومكافآت مهام.",
          "مشاركة الهدايا العادية 65%. مشاركة Lucky Gift هي 2%-4%.",
          "يمكن للمضيفين الجدد الحصول على راتب هدف ثابت/مجاني بقيمة 3.5 دولار للأسبوع الأول.",
          "السحب اليومي والسحب الذاتي متاحان.",
          "يحصل المضيفون الجدد على مزايا محدودة بعد الانضمام: أول 7 أيام مكافآت عمل بدون هدف، تليها 21 يوماً من راتب L-level الخاص.",
          "عند كسب 300,000 ألماس، يتم ترقية المضيف مباشرة إلى Level H.",
          "يتم تحديد مستوى راتب المضيف العادي من الأرباح خلال 7 أيام، بما في ذلك اليوم. 10,000 ألماس = 1 دولار. يجب أن يكون مستوى male charm 8 أو أعلى.",
          "قد يتم تعديل الراتب حسب الأداء. التفاصيل النهائية تعتمد على واجهة التطبيق."
        ],
        ne: [
          "Host benefits मा 65% सम्म normal gift share, hourly salary र task rewards समावेश छन्।",
          "Normal gift share 65% हो। Lucky gift share 2%-4% हो।",
          "नयाँ host ले पहिलो हप्ताका लागि $3.5 fixed/free target salary पाउन सक्छ।",
          "Daily withdrawal र self withdrawal उपलब्ध छन्।",
          "Onboarding पछि नयाँ host लाई time-limited benefits: पहिलो 7 दिन free target working bonuses, त्यसपछि 21 दिन special L-level salary।",
          "Host ले 300,000 diamonds कमाएपछि Level H मा direct upgrade हुन्छ।",
          "Normal host salary level पछिल्लो 7 दिनको earning बाट निर्धारण हुन्छ, आज सहित। 10,000 diamonds = $1। Male charm level कम्तीमा 8 हुनुपर्छ।",
          "Salary performance अनुसार adjust हुन सक्छ। अन्तिम विवरण app interface अनुसार हुनेछ।"
        ]
      },
      tables: [
        {
          title: { en: "New Host First-week Task", id: "Task Minggu Pertama Host Baru", ar: "مهمة الأسبوع الأول للمضيف الجديد", ne: "नयाँ Host पहिलो हप्ता Task" },
          headers: [
            { en: "Task type", id: "Jenis task", ar: "نوع المهمة", ne: "Task type" },
            { en: "Daily limits", id: "Limit harian", ar: "الحد اليومي", ne: "Daily limits" },
            { en: "Working bonus", id: "Bonus kerja", ar: "مكافأة العمل", ne: "Working bonus" }
          ],
          rows: [
            [{ en: "Work Salary", id: "Work Salary", ar: "راتب العمل", ne: "Work Salary" }, "2 hours", "5,000 diamonds/day; 2,500 diamonds/hour"]
          ]
        },
        {
          title: { en: "Special L-level Salary", id: "Salary Khusus Level L", ar: "راتب L-level الخاص", ne: "Special L-level Salary" },
          headers: [
            { en: "Host level", id: "Level host", ar: "مستوى المضيف", ne: "Host level" },
            { en: "Incomes, recent 7 days including today", id: "Income 7 hari terakhir termasuk hari ini", ar: "الدخل خلال آخر 7 أيام بما في ذلك اليوم", ne: "आज सहित पछिल्लो 7 दिनको income" },
            { en: "Salary per hour", id: "Salary per jam", ar: "الراتب لكل ساعة", ne: "प्रति घण्टा salary" },
            { en: "Reward duration", id: "Durasi reward", ar: "مدة المكافأة", ne: "Reward duration" }
          ],
          rows: [
            ["L", "0 diamonds", "500 diamonds/hour", "1 hour/day"]
          ]
        },
        {
          title: { en: "Normal Host Salary Sheet", id: "Sheet Salary Host Normal", ar: "جدول راتب المضيف العادي", ne: "Normal Host Salary Sheet" },
          headers: [
            { en: "Host level", id: "Level host", ar: "مستوى المضيف", ne: "Host level" },
            { en: "Incomes, recent 7 days including today", id: "Income 7 hari terakhir termasuk hari ini", ar: "الدخل خلال آخر 7 أيام بما في ذلك اليوم", ne: "आज सहित पछिल्लो 7 दिनको income" },
            { en: "Salary per hour", id: "Salary per jam", ar: "الراتب لكل ساعة", ne: "प्रति घण्टा salary" },
            { en: "Reward duration", id: "Durasi reward", ar: "مدة المكافأة", ne: "Reward duration" }
          ],
          rows: [
            ["S", "50,000,000 diamonds", "120,000 diamonds/hour", "4 hours/day"],
            ["A", "22,000,000 diamonds", "80,000 diamonds/hour", "3 hours/day"],
            ["B", "10,000,000 diamonds", "50,000 diamonds/hour", "3 hours/day"],
            ["C", "7,000,000 diamonds", "32,000 diamonds/hour", "3 hours/day"],
            ["D", "4,000,000 diamonds", "22,000 diamonds/hour", "3 hours/day"],
            ["E", "2,000,000 diamonds", "12,000 diamonds/hour", "3 hours/day"],
            ["F", "1,200,000 diamonds", "8,000 diamonds/hour", "3 hours/day"],
            ["G", "900,000 diamonds", "6,000 diamonds/hour", "3 hours/day"],
            ["H", "300,000 diamonds", "3,500 diamonds/hour", "2 hours/day"],
            ["I", "150,000 diamonds", "2,200 diamonds/hour", "2 hours/day"],
            ["J", "80,000 diamonds", "1,800 diamonds/hour", "1 hour/day"],
            ["K", "30,000 diamonds", "1,500 diamonds/hour", "1 hour/day"],
            ["L", "0 diamonds", "500 diamonds/hour", "1 hour/day"]
          ]
        }
      ],
      meta: { version: "Source 2026-05-29", updated: "2026-05-29" }
    },
    "host-talent": {
      category: "host",
      title: { en: "Talent Host Policy", id: "Kebijakan Talent Host", ar: "سياسة Talent Host", ne: "Talent Host नीति" },
      badge: { en: "Special host policy", id: "Kebijakan host khusus", ar: "سياسة مضيف خاصة", ne: "विशेष होस्ट नीति" },
      body: {
        en: [
          "The Talent Host Program gives high-quality hosts more exposure and better earning opportunities.",
          "Benefits include weekly salary up to $20, exclusive profile tag, exclusive live room badge with traffic boost, and chance to become Star Host with weekly salary up to $60.",
          "Eligibility: at least 30 minutes of independent live streaming, more than 100 diamonds received during live stream, and available program slots.",
          "Application video must have no special effects or heavy filters, clear quality, proper distance from camera, at least 30 seconds, and clearly show the host's talent.",
          "After approval, the original host salary upgrades to Talent Host salary from 00:00 UTC+8 on the following Monday.",
          "Only up to 3 live-streaming hours per day count toward salary tasks. Extra streaming can continue but does not count for that day's salary task progress.",
          "Retention requires meeting the Lucky Gift earnings or gifting user threshold shown on the salary page. Requirements may change based on the salary page.",
          "If weekly requirements are not met, Talent Host status can be removed the following week, benefits are revoked, and salary returns to the basic Live salary plan. Once eliminated, future application is not allowed.",
          "All Star Hosts and S-idol must now be promoted from Talent Hosts. Direct Star Host applications are no longer accepted.",
          "Talent Host salary is calculated by task completion. See the salary table below."
        ],
        id: [
          "Talent Host Program memberi host berkualitas lebih banyak exposure dan peluang income yang lebih baik.",
          "Benefit mencakup weekly salary hingga $20, exclusive profile tag, exclusive live room badge dengan traffic boost, dan kesempatan menjadi Star Host dengan weekly salary hingga $60.",
          "Eligibility: minimal 30 menit live streaming mandiri, menerima lebih dari 100 diamond saat live, dan slot program tersedia.",
          "Video aplikasi tidak boleh memakai efek khusus atau filter berat, kualitas harus jelas, jarak kamera sesuai, minimal 30 detik, dan menampilkan talent host dengan jelas.",
          "Setelah disetujui, salary host lama akan upgrade menjadi Talent Host salary mulai Senin berikutnya pukul 00:00 UTC+8.",
          "Maksimal 3 jam live per hari dihitung untuk task salary. Streaming tambahan boleh lanjut tetapi tidak dihitung untuk progress salary hari itu.",
          "Retention mensyaratkan Lucky Gift earnings atau jumlah gifting user sesuai threshold di salary page. Requirement dapat berubah mengikuti salary page.",
          "Jika requirement mingguan tidak tercapai, status Talent Host dapat dicabut minggu berikutnya, benefit dicabut, dan salary kembali ke basic Live salary plan. Setelah dieliminasi, tidak bisa apply lagi.",
          "Semua Star Host dan S-idol sekarang harus dipromosikan dari Talent Host. Direct application untuk Star Host tidak lagi diterima.",
          "Talent Host salary dihitung berdasarkan penyelesaian task. Lihat tabel salary di bawah."
        ],
        ar: [
          "يمنح برنامج Talent Host المضيفين عالي الجودة تعرضاً أكبر وفرص دخل أفضل.",
          "تشمل المزايا راتباً أسبوعياً حتى 20 دولاراً، ووسماً حصرياً في الملف الشخصي، وشارة غرفة حصرية مع تعزيز الزيارات، وفرصة للترقية إلى Star Host براتب أسبوعي يصل إلى 60 دولاراً.",
          "الأهلية: بث مستقل لمدة 30 دقيقة على الأقل، واستلام أكثر من 100 ألماس أثناء البث، وتوفر مقاعد في البرنامج.",
          "يجب أن يكون فيديو التقديم بدون مؤثرات خاصة أو فلاتر قوية، بجودة واضحة، ومسافة مناسبة من الكاميرا، لمدة 30 ثانية على الأقل، وأن يظهر موهبة المضيف بوضوح.",
          "بعد الموافقة، تتم ترقية راتب المضيف إلى راتب Talent Host بدءاً من 00:00 UTC+8 يوم الاثنين التالي.",
          "يتم احتساب 3 ساعات بث كحد أقصى يومياً لمهام الراتب. يمكن مواصلة البث بعد ذلك لكنه لا يحتسب لتقدم مهام الراتب لذلك اليوم.",
          "للاحتفاظ بالحالة يجب تحقيق حد Lucky Gift أو عدد المستخدمين المرسلين للهدايا كما هو ظاهر في صفحة الراتب. قد تتغير المتطلبات حسب صفحة الراتب.",
          "إذا لم تتحقق المتطلبات الأسبوعية، قد تتم إزالة حالة Talent Host في الأسبوع التالي، وإلغاء المزايا، والعودة إلى خطة راتب Live الأساسية. بعد الإزالة، لا يسمح بالتقديم مرة أخرى.",
          "يجب الآن ترقية جميع Star Hosts و S-idol من Talent Hosts. لم تعد الطلبات المباشرة لـ Star Host مقبولة.",
          "يتم احتساب راتب Talent Host حسب إكمال المهام. راجع جدول الراتب أدناه."
        ],
        ne: [
          "Talent Host Program ले उच्च गुणस्तरका host लाई थप exposure र राम्रो earning opportunity दिन्छ।",
          "Benefits: weekly salary $20 सम्म, exclusive profile tag, traffic boost सहित exclusive live room badge, र Star Host बन्ने मौका जसमा weekly salary $60 सम्म।",
          "Eligibility: कम्तीमा 30 minutes independent live streaming, live stream मा 100 diamonds भन्दा बढी प्राप्त, र program slots उपलब्ध।",
          "Application video मा special effects वा heavy filters हुनु हुँदैन, quality clear हुनुपर्छ, camera distance उचित, कम्तीमा 30 seconds, र host talent स्पष्ट देखिनुपर्छ।",
          "Approval पछि original host salary Talent Host salary मा following Monday 00:00 UTC+8 बाट upgrade हुन्छ।",
          "प्रति दिन अधिकतम 3 live-streaming hours मात्र salary task मा count हुन्छ। Extra streaming गर्न सकिन्छ तर त्यो दिनको salary task progress मा count हुँदैन।",
          "Retention का लागि salary page मा देखाइएको Lucky Gift earnings वा gifting user threshold पूरा गर्नुपर्छ। Requirements salary page अनुसार change हुन सक्छ।",
          "Weekly requirements पूरा नभए Talent Host status अर्को हप्ता हट्न सक्छ, benefits revoke हुन्छन्, salary basic Live salary plan मा फर्किन्छ। Eliminated भएपछि future application अनुमति छैन।",
          "अब सबै Star Hosts र S-idol Talent Hosts बाट promote हुनुपर्छ। Direct Star Host applications स्वीकारिँदैन।",
          "Talent Host salary task completion अनुसार calculate हुन्छ। तल salary table हेर्नुहोस्।"
        ]
      },
      tables: [
        {
          title: { en: "Talent Host Salary Tasks", id: "Task Salary Talent Host", ar: "مهام راتب Talent Host", ne: "Talent Host Salary Tasks" },
          headers: [
            { en: "Requirement", id: "Requirement", ar: "المتطلب", ne: "Requirement" },
            { en: "Salary", id: "Salary", ar: "الراتب", ne: "Salary" }
          ],
          rows: [
            ["Reach 240 minutes live time", "20,000 diamonds"],
            ["Reach 480 minutes live time", "30,000 diamonds"],
            ["Reach 840 minutes live time", "50,000 diamonds"],
            ["Reach 15,000 lucky gift or reach 400 gifting users", "50,000 diamonds"],
            ["Reach 50,000 lucky gift", "50,000 diamonds"]
          ]
        }
      ],
      meta: { version: "Source 2026-05-29", updated: "2026-05-29" }
    },
    "host-star": {
      category: "host",
      title: { en: "Star Host Policy", id: "Kebijakan Star Host", ar: "سياسة Star Host", ne: "Star Host नीति" },
      badge: { en: "Max weekly salary $110", id: "Max weekly salary $110", ar: "راتب أسبوعي أقصى 110 دولار", ne: "अधिकतम weekly salary $110" },
      body: {
        en: [
          "When a host becomes a Star Host, hourly tasks are removed. Daily counted live time is max 4 hours.",
          "Maximum weekly Star Host salary is $110.",
          "Application requirements include participating in at least one livehouse event or 20-minute solo live audition, and joining specific live events according to platform requirements.",
          "All star hosts must first become talent hosts. We select outstanding hosts from the high-performing talent hosts each week to become star hosts.",
          "Live requirements include qualified cover, avatar and nickname, clean appearance, proper distance from camera, live support and fill light, background music, and active interaction with players.",
          "Fraud or rule violations terminate the fixed salary policy immediately and may lead to penalties. Star Hosts with negative performance may be warned; three warnings within one month may cancel Star Host status."
        ],
        id: [
          "Saat host menjadi Star Host, hourly task akan dihapus. Live time yang dihitung maksimal 4 jam per hari.",
          "Maksimum weekly Star Host salary adalah $110.",
          "Requirement aplikasi mencakup ikut minimal satu livehouse event atau solo live audition 20 menit, serta mengikuti event live tertentu sesuai requirement platform.",
          "Semua Star Host harus menjadi Talent Host terlebih dahulu. Setiap minggu, kami memilih host outstanding dari high-performing Talent Host untuk menjadi Star Host.",
          "Requirement live mencakup cover, avatar, nickname yang qualified, penampilan bersih, jarak kamera sesuai, live support dan fill light, background music, serta interaksi aktif dengan player.",
          "Fraud atau pelanggaran aturan akan langsung menghentikan fixed salary policy dan dapat dikenai penalti. Star Host dengan performa negatif dapat diberi warning; tiga warning dalam satu bulan dapat membatalkan status Star Host."
        ],
        ar: [
          "عندما يصبح المضيف Star Host، تتم إزالة المهام بالساعة. الحد الأقصى لمدة البث المحتسبة يومياً هو 4 ساعات.",
          "الحد الأقصى لراتب Star Host الأسبوعي هو 110 دولار.",
          "تشمل متطلبات التقديم المشاركة في حدث livehouse واحد على الأقل أو اختبار بث منفرد لمدة 20 دقيقة، والمشاركة في أحداث بث محددة حسب متطلبات المنصة.",
          "يجب أن يصبح جميع Star Hosts أولاً Talent Hosts. كل أسبوع نختار المضيفين المميزين من Talent Hosts ذوي الأداء العالي ليصبحوا Star Hosts.",
          "تشمل متطلبات البث غلافاً وصورة ولقباً مؤهلين، مظهراً نظيفاً، مسافة مناسبة من الكاميرا، دعم البث والإضاءة، موسيقى خلفية، وتفاعلاً نشطاً مع اللاعبين.",
          "الاحتيال أو مخالفة القواعد ينهي سياسة الراتب الثابت فوراً وقد يؤدي إلى عقوبات. قد يتم تحذير Star Hosts ذوي الأداء السلبي؛ ثلاثة تحذيرات خلال شهر قد تلغي الحالة."
        ],
        ne: [
          "Host Star Host बनेपछि hourly tasks हटाइन्छ। Daily counted live time अधिकतम 4 hours हो।",
          "Maximum weekly Star Host salary $110 हो।",
          "Application requirements मा कम्तीमा एउटा livehouse event वा 20-minute solo live audition, र platform requirements अनुसार specific live events मा भाग लिनु पर्छ।",
          "सबै Star Hosts पहिले Talent Hosts हुनुपर्छ। हामी प्रत्येक हप्ता high-performing Talent Hosts बाट outstanding hosts छानेर Star Hosts बनाउँछौं.",
          "Live requirements: qualified cover, avatar and nickname, clean appearance, proper camera distance, live support and fill light, background music, र players सँग active interaction।",
          "Fraud वा rule violations ले fixed salary policy तुरुन्त terminate गर्छ र penalties हुन सक्छ। Negative performance भएका Star Hosts लाई warning हुन सक्छ; एक महिनामा तीन warning भए Star Host status cancel हुन सक्छ।"
        ]
      },
      tables: [
        {
          title: { en: "Star Host Salary Tasks", id: "Task Salary Star Host", ar: "مهام راتب Star Host", ne: "Star Host Salary Tasks" },
          headers: [
            { en: "Requirement", id: "Requirement", ar: "المتطلب", ne: "Requirement" },
            { en: "Salary", id: "Salary", ar: "الراتب", ne: "Salary" }
          ],
          rows: [
            ["Weekly live time 8 hours", "$5"],
            ["Weekly live time 10 hours", "$10"],
            ["Weekly live time 20 hours", "$10"],
            ["Lucky Gift income 20k diamonds", "$5"],
            ["Lucky Gift income 30k diamonds", "$5"],
            ["Weekly live time 24 hours", "$5"],
            ["Lucky Gift income 50k diamonds", "$5"],
            ["Lucky Gift income 200k diamonds", "$15"],
            ["Lucky Gift income 400k diamonds", "$15"],
            ["Lucky Gift income 650k diamonds", "$20"],
            ["Luxurious Gift income 1M diamonds", "$15"]
          ]
        },
        {
          title: { en: "Star Host Policy Details", id: "Detail Kebijakan Star Host", ar: "تفاصيل سياسة Star Host", ne: "Star Host Policy Details" },
          headers: [
            { en: "Item", id: "Item", ar: "البند", ne: "Item" },
            { en: "Details", id: "Detail", ar: "التفاصيل", ne: "Details" }
          ],
          rows: [
            [{ en: "Requirement", id: "Requirement", ar: "المتطلب", ne: "Requirement" }, { en: "Participated in at least one livehouse event or 20-minute solo live audition. The host must participate in specific live events according to platform requirements.", id: "Ikut minimal satu livehouse event atau solo live audition 20 menit. Host harus mengikuti event live tertentu sesuai requirement platform.", ar: "المشاركة في حدث livehouse واحد على الأقل أو اختبار بث منفرد لمدة 20 دقيقة. يجب أن يشارك المضيف في أحداث بث محددة حسب متطلبات المنصة.", ne: "कम्तीमा एउटा livehouse event वा 20-minute solo live audition मा भाग लिएको। Host ले platform requirements अनुसार specific live events मा भाग लिनुपर्छ।" }],
            [{ en: "Selection rule", id: "Aturan seleksi", ar: "قاعدة الاختيار", ne: "Selection rule" }, { en: "All star hosts must first become talent hosts. We select outstanding hosts from the high-performing talent hosts each week to become star hosts.", id: "Semua Star Host harus menjadi Talent Host terlebih dahulu. Setiap minggu, kami memilih host outstanding dari high-performing Talent Host untuk menjadi Star Host.", ar: "يجب أن يصبح جميع Star Hosts أولاً Talent Hosts. كل أسبوع نختار المضيفين المميزين من Talent Hosts ذوي الأداء العالي ليصبحوا Star Hosts.", ne: "सबै Star Hosts पहिले Talent Hosts हुनुपर्छ। हामी प्रत्येक हप्ता high-performing Talent Hosts बाट outstanding hosts छानेर Star Hosts बनाउँछौं." }],
            [{ en: "Live streaming requirement", id: "Requirement live streaming", ar: "متطلبات البث", ne: "Live streaming requirement" }, { en: "Qualified cover, avatar, nickname, clean appearance, proper camera distance, live support, fill light, background music, and active room interaction.", id: "Cover, avatar, nickname yang qualified, penampilan bersih, jarak kamera sesuai, live support, fill light, background music, dan interaksi aktif di room.", ar: "غلاف وصورة ولقب مؤهلون، مظهر نظيف، مسافة مناسبة من الكاميرا، دعم البث، إضاءة، موسيقى خلفية، وتفاعل نشط في الغرفة.", ne: "Qualified cover, avatar, nickname, clean appearance, proper camera distance, live support, fill light, background music, र active room interaction।" }],
            [{ en: "Payment and cancellation", id: "Payment dan cancellation", ar: "الدفع والإلغاء", ne: "Payment and cancellation" }, { en: "Live duration counts from 00:00 UTC+8 on the first day of each week. Tasks refresh weekly. Fraud or rule violations terminate this salary policy immediately. Three warnings within one month may cancel Star Host status.", id: "Durasi live dihitung dari 00:00 UTC+8 pada hari pertama setiap minggu. Task refresh mingguan. Fraud atau pelanggaran aturan langsung menghentikan salary policy ini. Tiga warning dalam satu bulan dapat membatalkan status Star Host.", ar: "تُحسب مدة البث من 00:00 UTC+8 في اليوم الأول من كل أسبوع. يتم تحديث المهام أسبوعياً. الاحتيال أو مخالفة القواعد ينهي سياسة الراتب فوراً. ثلاثة تحذيرات خلال شهر قد تلغي حالة Star Host.", ne: "Live duration हरेक हप्ताको पहिलो दिन 00:00 UTC+8 बाट count हुन्छ। Tasks weekly refresh हुन्छन्। Fraud वा rule violations ले salary policy तुरुन्त terminate गर्छ। एक महिनामा तीन warning भए Star Host status cancel हुन सक्छ।" }]
          ]
        }
      ],
      meta: { version: "Source 2026-05-29", updated: "2026-05-29" }
    },
    "coinseller-overview": {
      category: "coinseller",
      title: { en: "Coinseller Overview", id: "Ringkasan Coinseller", ar: "نظرة عامة على بائع العملات", ne: "क्वाइनसेलर परिचय" },
      badge: { en: "Max 1 USD = 10,000 coins", id: "Max 1 USD = 10.000 coins", ar: "الحد الأقصى 1 دولار = 10,000 عملة", ne: "Max 1 USD = 10,000 coins" },
      body: {
        en: [
          "The highest coin seller price is 1 USD = 10,000 coins. In-app purchase reference rate is 1 USD = 7,300 coins.",
          "Coin sellers may trade directly with users and receive diamonds from trading users in the form of gifts.",
          "Diamonds can be exchanged for coins in the Trade Account. 10,000 diamonds can exchange for 10,000 coins."
        ],
        id: [
          "Harga tertinggi coinseller adalah 1 USD = 10.000 coins. Referensi in-app purchase adalah 1 USD = 7.300 coins.",
          "Coinseller dapat trade langsung dengan user dan menerima diamond dari user trading dalam bentuk gift.",
          "Diamond dapat ditukar menjadi coins di Trade Account. 10.000 diamond dapat ditukar menjadi 10.000 coins."
        ],
        ar: [
          "أعلى سعر لبائع العملات هو 1 دولار = 10,000 عملة. السعر المرجعي للشراء داخل التطبيق هو 1 دولار = 7,300 عملة.",
          "يمكن لبائعي العملات التداول مباشرة مع المستخدمين واستلام الألماس من المستخدمين على شكل هدايا.",
          "يمكن تبديل الألماس إلى عملات في حساب Trade Account. كل 10,000 ألماس يمكن تبديلها إلى 10,000 عملة."
        ],
        ne: [
          "Coinseller को highest price 1 USD = 10,000 coins हो। In-app purchase reference rate 1 USD = 7,300 coins हो।",
          "Coinseller ले users सँग direct trade गर्न र trading users बाट gift को रूपमा diamonds प्राप्त गर्न सक्छ।",
          "Diamonds Trade Account मा coins मा exchange गर्न सकिन्छ। 10,000 diamonds = 10,000 coins।"
        ]
      },
      meta: { version: "Source 2026-05-29", updated: "2026-05-29" }
    },
    "coinseller-levels": {
      category: "coinseller",
      title: { en: "Coinseller Levels", id: "Level Coinseller", ar: "مستويات بائع العملات", ne: "क्वाइनसेलर स्तर" },
      badge: { en: "Past 30 days", id: "30 hari terakhir", ar: "آخر 30 يوماً", ne: "पछिल्लो 30 दिन" },
      body: {
        en: [
          "Upgrade requirement is based on Exchange + Recharge coins amount in the past 30 days, excluding today.",
          "All levels exchange 10,000 diamonds to 10,000 coins."
        ],
        id: [
          "Requirement upgrade berdasarkan jumlah Exchange + Recharge coins dalam 30 hari terakhir, tidak termasuk hari ini.",
          "Semua level exchange 10.000 diamond menjadi 10.000 coins."
        ],
        ar: [
          "تعتمد متطلبات الترقية على مبلغ عملات Exchange + Recharge خلال آخر 30 يوماً، باستثناء اليوم.",
          "كل المستويات تبدل 10,000 ألماس إلى 10,000 عملة."
        ],
        ne: [
          "Upgrade requirement पछिल्लो 30 दिनको Exchange + Recharge coins amount मा आधारित हुन्छ, आज बाहेक।",
          "सबै levels मा 10,000 diamonds = 10,000 coins exchange हुन्छ।"
        ]
      },
      tables: [
        {
          title: { en: "Coinseller Level Sheet", id: "Sheet Level Coinseller", ar: "جدول مستويات بائع العملات", ne: "Coinseller Level Sheet" },
          headers: [
            { en: "Seller level", id: "Level seller", ar: "مستوى البائع", ne: "Seller level" },
            { en: "Upgrade require", id: "Requirement upgrade", ar: "متطلبات الترقية", ne: "Upgrade require" },
            { en: "Exchange", id: "Exchange", ar: "التبديل", ne: "Exchange" },
            { en: "Recharge", id: "Recharge", ar: "الشحن", ne: "Recharge" }
          ],
          rows: [
            ["D", "-", "10,000 diamonds -> 10,000 coins", "1 USD = 9,500 coins"],
            ["C", "10,000,000", "10,000 diamonds -> 10,000 coins", "1 USD = 9,600 coins"],
            ["B", "30,000,000", "10,000 diamonds -> 10,000 coins", "1 USD = 9,700 coins"],
            ["A", "80,000,000", "10,000 diamonds -> 10,000 coins", "1 USD = 9,800 coins"],
            ["S", "150,000,000", "10,000 diamonds -> 10,000 coins", "1 USD = 9,900 coins"],
            ["SS", "300,000,000", "10,000 diamonds -> 10,000 coins", "1 USD = 10,000 coins"]
          ]
        }
      ],
      meta: { version: "Source 2026-05-29", updated: "2026-05-29" }
    },
    "bd-overview": {
      category: "bd",
      title: { en: "BD Salary Policy Overview", id: "Ringkasan BD Salary Policy", ar: "نظرة عامة على راتب تطوير الأعمال", ne: "BD तलब नीति परिचय" },
      badge: { en: "Feb. 2026", id: "Feb. 2026", ar: "فبراير 2026", ne: "Feb. 2026" },
      body: {
        en: [
          "BD salary is built from three reward engines: basic invite salary, new agency income bonus, and old agency income bonus.",
          "An effective agency must have at least 10 registered hosts and at least 300,000 diamonds monthly income.",
          "Basic invite salary: 3 effective agencies = 100k diamonds; 6 effective agencies = 200k diamonds; 15 effective agencies = 400k diamonds.",
          "BD salary is calculated only from sub-agents or agencies invited after the person officially becomes a BD."
        ],
        id: [
          "BD salary terdiri dari tiga reward engine: basic invite salary, new agency income bonus, dan old agency income bonus.",
          "Effective agency harus memiliki minimal 10 registered host dan minimal 300.000 diamond monthly income.",
          "Basic invite salary: 3 effective agency = 100k diamond; 6 effective agency = 200k diamond; 15 effective agency = 400k diamond.",
          "BD salary hanya dihitung dari sub-agent atau agency yang diundang setelah seseorang resmi menjadi BD."
        ],
        ar: [
          "يتكون راتب تطوير الأعمال من ثلاثة محركات مكافأة: راتب الدعوة الأساسي، ومكافأة دخل الوكالة الجديدة، ومكافأة دخل الوكالة القديمة.",
          "يجب أن تضم الوكالة الفعالة 10 مضيفين مسجلين على الأقل ودخلاً شهرياً لا يقل عن 300,000 ألماس.",
          "راتب الدعوة الأساسي: 3 وكالات فعالة = 100k ألماس؛ 6 وكالات = 200k؛ 15 وكالة = 400k.",
          "يتم احتساب راتب BD فقط من الوكلاء الفرعيين أو الوكالات المدعوة بعد أن يصبح الشخص BD رسمياً."
        ],
        ne: [
          "BD salary तीन reward engines बाट बन्छ: basic invite salary, new agency income bonus, र old agency income bonus।",
          "Effective agency मा कम्तीमा 10 registered hosts र कम्तीमा 300,000 diamonds monthly income हुनुपर्छ।",
          "Basic invite salary: 3 effective agencies = 100k diamonds; 6 = 200k; 15 = 400k।",
          "BD salary व्यक्ति officially BD बनेपछि invited sub-agents वा agencies बाट मात्र calculate हुन्छ।"
        ]
      },
      meta: { version: "Feb. 2026 source", updated: "2026-05-29" }
    },
    "bd-new-agency": {
      category: "bd",
      title: { en: "New Agency Income Bonus", id: "Bonus Income Agency Baru", ar: "مكافأة دخل الوكالة الجديدة", ne: "नयाँ एजेन्सी आम्दानी बोनस" },
      badge: { en: "First 3 months", id: "3 bulan pertama", ar: "أول 3 أشهر", ne: "पहिलो 3 महिना" },
      body: {
        en: [
          "An agency is new during its first three months. Each new agency is checked separately by its own monthly income.",
          "First-month bonus tiers: 300k income = 15k diamonds; 1M = 60k; 3M = 210k; 10M = 900k; 30M = 3M.",
          "Second and third month bonus tiers: 1M income = 30k diamonds; 3M = 100k; 10M = 400k; 30M = 1.5M. The 300k later-month tier was not listed in the source policy.",
          "If the owner or associated accounts previously joined another BoloUp agency, the qualified new agency bonus may pay 50%."
        ],
        id: [
          "Agency dianggap baru selama tiga bulan pertama. Setiap new agency dicek secara terpisah berdasarkan monthly income masing-masing.",
          "Tier bonus bulan pertama: income 300k = 15k diamond; 1M = 60k; 3M = 210k; 10M = 900k; 30M = 3M.",
          "Tier bonus bulan kedua dan ketiga: income 1M = 30k diamond; 3M = 100k; 10M = 400k; 30M = 1,5M. Tier 300k untuk bulan berikutnya tidak tercantum di sumber.",
          "Jika owner atau akun terkait pernah bergabung dengan agency BoloUp lain, bonus new agency yang qualified dapat dibayar 50%."
        ],
        ar: [
          "تعتبر الوكالة جديدة خلال أول ثلاثة أشهر. يتم فحص كل وكالة جديدة بشكل منفصل حسب دخلها الشهري.",
          "مستويات مكافأة الشهر الأول: دخل 300k = 15k ألماس؛ 1M = 60k؛ 3M = 210k؛ 10M = 900k؛ 30M = 3M.",
          "مستويات الشهر الثاني والثالث: دخل 1M = 30k ألماس؛ 3M = 100k؛ 10M = 400k؛ 30M = 1.5M. مستوى 300k للأشهر اللاحقة غير مذكور في المصدر.",
          "إذا كان المالك أو الحسابات المرتبطة قد انضموا سابقاً إلى وكالة BoloUp أخرى، فقد يتم دفع 50% من مكافأة الوكالة الجديدة المؤهلة."
        ],
        ne: [
          "Agency पहिलो तीन महिना new agency मानिन्छ। प्रत्येक new agency लाई आफ्नै monthly income अनुसार separately check गरिन्छ।",
          "First-month bonus tiers: 300k income = 15k diamonds; 1M = 60k; 3M = 210k; 10M = 900k; 30M = 3M।",
          "Second/third month bonus tiers: 1M income = 30k diamonds; 3M = 100k; 10M = 400k; 30M = 1.5M। 300k later-month tier source मा listed छैन।",
          "Owner वा associated accounts पहिले अर्को BoloUp agency मा joined भए qualified new agency bonus 50% pay हुन सक्छ।"
        ]
      },
      meta: { version: "Feb. 2026 source", updated: "2026-05-29" }
    },
    "bd-old-agency": {
      category: "bd",
      title: { en: "Old Agency Income Bonus", id: "Bonus Income Agency Lama", ar: "مكافأة دخل الوكالة القديمة", ne: "पुरानो एजेन्सी आम्दानी बोनस" },
      badge: { en: "Combined pool", id: "Gabungan pool", ar: "مجموع مشترك", ne: "संयुक्त पूल" },
      body: {
        en: [
          "After the first three months, an agency enters the old-agency pool.",
          "Old agency income is not checked one by one. Add all old agencies' monthly income together, then match the combined total to one tier.",
          "Old agency bonus tiers: 1M total income = 20k diamonds; 3M = 80k; 10M = 300k; 30M = 1M; 50M = 2M; 100M = 4M; 200M = 10M.",
          "Example: if three old agencies earn 2M, 4M, and 5M diamonds, the combined total is 11M, so the BD receives the 10M tier bonus of 300k diamonds."
        ],
        id: [
          "Setelah tiga bulan pertama, agency masuk ke old-agency pool.",
          "Income old agency tidak dicek satu per satu. Jumlahkan monthly income semua old agency, lalu cocokkan total gabungan ke satu tier.",
          "Tier bonus old agency: total income 1M = 20k diamond; 3M = 80k; 10M = 300k; 30M = 1M; 50M = 2M; 100M = 4M; 200M = 10M.",
          "Contoh: jika tiga old agency menghasilkan 2M, 4M, dan 5M diamond, total gabungan 11M, jadi BD menerima bonus tier 10M yaitu 300k diamond."
        ],
        ar: [
          "بعد أول ثلاثة أشهر، تدخل الوكالة في مجموعة الوكالات القديمة.",
          "لا يتم فحص دخل الوكالات القديمة واحدة تلو الأخرى. يتم جمع الدخل الشهري لكل الوكالات القديمة ثم مطابقة الإجمالي مع مستوى واحد.",
          "مستويات مكافأة الوكالات القديمة: إجمالي 1M = 20k ألماس؛ 3M = 80k؛ 10M = 300k؛ 30M = 1M؛ 50M = 2M؛ 100M = 4M؛ 200M = 10M.",
          "مثال: إذا حققت ثلاث وكالات قديمة 2M و4M و5M ألماس، فالإجمالي 11M، لذلك يحصل BD على مكافأة مستوى 10M وهي 300k ألماس."
        ],
        ne: [
          "पहिलो तीन महिना पछि agency old-agency pool मा जान्छ।",
          "Old agency income एक-एक गरी check हुँदैन। सबै old agencies को monthly income जोडेर combined total लाई tier मा match गरिन्छ।",
          "Old agency bonus tiers: 1M total income = 20k diamonds; 3M = 80k; 10M = 300k; 30M = 1M; 50M = 2M; 100M = 4M; 200M = 10M।",
          "Example: तीन old agencies ले 2M, 4M, र 5M diamonds कमाए, combined total 11M हुन्छ, त्यसैले BD ले 10M tier bonus 300k diamonds पाउँछ।"
        ]
      },
      meta: { version: "Feb. 2026 source", updated: "2026-05-29" }
    },
    "bd-notes": {
      category: "bd",
      title: { en: "Important BD Notes", id: "Catatan Penting BD", ar: "ملاحظات مهمة لتطوير الأعمال", ne: "महत्वपूर्ण BD नोटहरू" },
      badge: { en: "Payout rules", id: "Aturan payout", ar: "قواعد الدفع", ne: "भुक्तानी नियम" },
      body: {
        en: [
          "No bonus is paid for malicious activity. If hosts are induced to set up agencies, or an agency is officially considered a bonus-grabbing entity, the BD is not entitled to the bonus.",
          "Salary is usually paid in diamonds on the 1st of each month. If the date falls on a holiday, notice will be given and payment may be delayed.",
          "BD status may be revoked if there are fewer than 3 new effective agencies for two consecutive months and salary income is below $100.",
          "In addition to base salary, a BD can still receive commissions from sub-agents.",
          "If you invite another BD, you receive an extra 10% of their salary. For highly capable sub-agents, contact the admin for special offers."
        ],
        id: [
          "Tidak ada bonus untuk aktivitas malicious. Jika host diarahkan untuk membuat agency, atau agency dianggap sebagai bonus-grabbing entity, BD tidak berhak menerima bonus.",
          "Salary biasanya dibayar dalam diamond pada tanggal 1 setiap bulan. Jika jatuh pada hari libur, notice akan diberikan dan payment dapat tertunda.",
          "Status BD dapat dicabut jika kurang dari 3 new effective agency selama dua bulan berturut-turut dan salary income di bawah $100.",
          "Selain base salary, BD tetap dapat menerima komisi dari sub-agent.",
          "Jika Anda mengundang BD lain, Anda menerima ekstra 10% dari salary mereka. Untuk sub-agent yang sangat capable, hubungi admin untuk special offer."
        ],
        ar: [
          "لا يتم دفع مكافأة للنشاط الخبيث. إذا تم تحفيز المضيفين لإنشاء وكالات، أو اعتبرت الوكالة رسمياً كياناً يستهدف المكافآت، فلا يحق لـ BD الحصول على المكافأة.",
          "عادة يتم دفع الراتب بالألماس في اليوم الأول من كل شهر. إذا صادف عطلة، سيتم إرسال إشعار وقد يتأخر الدفع.",
          "قد يتم إلغاء حالة BD إذا كان عدد الوكالات الفعالة الجديدة أقل من 3 لشهرين متتاليين وكان دخل الراتب أقل من 100 دولار.",
          "بالإضافة إلى الراتب الأساسي، يمكن لـ BD الاستمرار في تلقي عمولات من الوكلاء الفرعيين.",
          "إذا دعوت BD آخر، تحصل على 10% إضافية من راتبه. للوكلاء الفرعيين ذوي القدرة العالية، تواصل مع المدير للحصول على عروض خاصة."
        ],
        ne: [
          "Malicious activity का लागि bonus paid हुँदैन। Host लाई agencies बनाउन induce गरिएमा वा agency bonus-grabbing entity मानिएमा BD bonus entitled हुँदैन।",
          "Salary सामान्यतया प्रत्येक महिनाको 1 तारिखमा diamonds मा paid हुन्छ। Holiday परे notice दिइन्छ र payment delay हुन सक्छ।",
          "लगातार दुई महिना 3 भन्दा कम new effective agencies भए र salary income $100 भन्दा कम भए BD status revoke हुन सक्छ।",
          "Base salary बाहेक BD ले sub-agents बाट commissions प्राप्त गर्न सक्छ।",
          "तपाईंले अर्को BD invite गर्नुभयो भने उनीहरूको salary को थप 10% प्राप्त गर्नुहुन्छ। Highly capable sub-agents का लागि admin लाई special offers को लागि सम्पर्क गर्नुहोस्।"
        ]
      },
      meta: { version: "Feb. 2026 source", updated: "2026-05-29" }
    }
  }
};
