const translations = {
  ar: {
    navServices: "مركز الخدمات",
    navFeatures: "الميزات",
    navCommunity: "تيليجرام والمكافآت",
    navCompare: "مجاني vs Pro",
    navPricing: "الأسعار",
    navFaq: "الأسئلة",
    navDownload: "تحميل البرنامج",

    heroPill: "♛ الإصدار v2026.12.28 • ويندوز 10 و 11 (64-بت و 32-بت) • نسخة محمولة • 5 لغات",
    heroTitle: "تحسين • تجهيز • أداء<br /><span>حقيبتك المتكاملة لويندوز وهندسة البيوس</span>",
    heroSub: "ثبّت أكثر من 204 برنامجاً بصمت، واستخدم 6 خدمات هندسية وصيانة مدمجة داخل البرنامج (Infodoc BIOS Toolkit Pro وFixyfier وPi-hole DNS وCleanly وLeech وVROOOM)، واصنع نسخ ISO مخصصة مع التثبيت التلقائي $OEM$، واستمتع بالواجهة الملكية الكاملة Royal Cyber.",
    btnDownloadX64: "⬇ تحميل نسخة 64-بت (Windows x64)",
    btnDownloadX86: "⬇ تحميل نسخة 32-بت (Windows x86)",
    btnGetPro: "♛ الترقية إلى نسخة Pro",
    trustAutoUpd: "✓ تحديث تلقائي فوري عند التشغيل",
    trustSha: "✓ فحص بصمة الأمان SHA-256",
    trustBios: "✓ الدخول إلى BIOS/UEFI بضغطة زر",
    trustOffline: "✓ تفعيل أوفلاين 100% بتشفير RSA-2048",

    rwTagline: "تحسين • تجهيز • أداء",
    rwTabHome: "🏠 الواجهة الملكية Royal",
    rwTabServices: "🧰 مركز الخدمات (6 في 1)",
    rwTabApps: "⬇ +204 برنامج صامت",
    rwTabBios: "🔬 مختبر BIOS Toolkit Pro",
    rwTabIso: "💿 صانع ويندوز $OEM$",
    rwEmblemSub: "واجهة Pro الكاملة الجديدة",
    rwBannerSub: "حقيبتك المتكاملة لصيانة وتجهيز ويندوز — تصميم Royal Cyber الكامل",
    rwC1Title: "تثبيت البرامج",
    rwC1Sub: "ثبّت برامجك المفضلة بصمت",
    rwC2Title: "تثبيت التعريفات",
    rwC2Sub: "اجعل عتاد جهازك بأفضل جاهزية",
    rwC3Title: "معلومات الجهاز",
    rwC3Sub: "حرارة حية ودخول سريع للبيوس",
    rwC4Title: "تحسينات ويندوز",
    rwC4Sub: "تخصيص النظام وتسريع الأداء",
    rwSysTitle: "💻 معلومات النظام",
    rwStartOpt: "⊞<br />ابدأ التحسين الشامل",
    rwQtTitle: "⚡ أدوات سريعة",
    rwQt1: "تنظيف الملفات المؤقتة والكاش",
    rwQt2: "تحسين وتسريع الأداء",
    rwQt3: "إصلاحات Fixyfier الموجهة",
    rwQt4: "تحديث جميع برامج الكمبيوتر",
    rwSafe: "آمن وموثوق",

    rwSv1: "تحليل شرائح SPI/IFD، إزالة ترويسة .CAP، نقل السيريال ومفتاح ويندوز الأصلي MSDM وMAC، حقن Clean Intel ME، وتقسيم/دمج شريحتين.",
    rwSv2: "تشخيص PC Detective الذكي، و21 أداة إصلاح شفافة تعرض أوامر النظام قبل التنفيذ مع نقطة استعادة تلقائية و8 مستكشفات أخطاء.",
    rwSv3: "حجب الإعلانات والتتبع والمواقع الضارة على مستوى النظام بالكامل مع قائمة بيضاء/سوداء وتشغيل خادم Pi-hole للشبكة عبر Docker.",
    rwSv4: "تنظيف كاش المتصفحات والتطبيقات مع حماية المتصفحات المفتوحة، وكشف التنزيلات القديمة (+30 يوماً) والملفات المكررة ببصمة SHA-256.",
    rwSv5: "حذف مجلدات البناء الضخمة للمبرمجين (node_modules وtarget وbin/obj و.venv) بأمان، وفحص مستودعات Git وضغطها عبر git gc.",
    rwSv6: "فحص تعريفات Khronos Vulkan 1.4، وإعادة ضبط كاش المظللات (NVIDIA/AMD/Intel/DirectX) لإنهاء تقطيع الألعاب، وبناء محرك google/vrooom.",

    rwAp1Title: "🚀 أكثر من 204 برنامجاً في 22 فئة منظمة",
    rwAp1Desc: "المتصفحات، البرمجة، المحاكيات (RPCS3 وPCSX2 وDolphin وRetroArch)، الألعاب، الخصوصية (Proton VPN وBitwarden)، وحزم التشغيل.",
    rwAp2Title: "🔄 تحديث شامل لكل برامج الجهاز",
    rwAp2Desc: "يفحص ويحدّث جميع البرامج المثبتة في الكمبيوتر — حتى غير الموجودة في الكتالوج — مع شريط تقدم حي وسجل مفصل.",
    rwAp3Title: "⚡ زر الأساسيات بضغطة واحدة",
    rwAp3Desc: "يحدد تلقائياً الحزمة الأساسية بعد الفورمات (المتصفح، 7-Zip، VLC، Everything، Notepad++، وSumatraPDF).",
    rwAp4Title: "🛡️ ذكاء التثبيت ومنع التعارض",
    rwAp4Desc: "يعالج مثبتات صلاحية المستخدم مثل Spotify تلقائياً، ويمنع اختيار أكثر من مضاد فيروسات لتفادي تعارض النظام.",

    rwBi1Title: "1–2. تحليل SPI / IFD وإزالة ترويسة .CAP",
    rwBi1Desc: "قراءة مناطق FLREG0..4 لملفات البيوس وتحويل تحديثات .CAP الرسمية إلى ملفات BIN جاهزة للمبرمجة مباشرة.",
    rwBi2Title: "3. نقل السيريال ومفتاح ويندوز MSDM وMAC",
    rwBi2Desc: "نقل بيانات الزبون الأصلية ومفتاح تنشيط ويندوز المخزن في البيوس وعنوان الشبكة GbE MAC إلى ملف بيوس مانح نظيف.",
    rwBi3Title: "4–6. حقن Clean Intel ME وتصفير $VSS NVRAM",
    rwBi3Desc: "استخراج مناطق الفلاش وحقن منطقة ME نظيفة لحل تأخر الإقلاع، وتصفير متغيرات وإقفالات $VSS NVRAM.",
    rwBi4Title: "7–8. تقسيم/دمج شريحتين ومقارنة ثنائية ونسخ احتياطي",
    rwBi4Desc: "تقسيم أو دمج شرائح 8MB+4MB ↔ 12MB، ومقارنة ملفين بايت ببايت، وحفظ نسخة احتياطية من بيوس ومفتاح الجهاز الحالي.",

    rwWc1Title: "🤖 تثبيت تلقائي كامل بعد الفورمات ($OEM$)",
    rwWc1Desc: "يدمج KingSetup Pro مع ملف إعداداتك داخل نسخة ISO لتُثبَّت جميع برامجك وتحسيناتك تلقائياً فور أول إقلاع لويندوز.",
    rwWc2Title: "⚙️ محرك UnattendedWinstall الكامل",
    rwWc2Desc: "تجاوز شروط TPM وSecure Boot والحساب المحلي الإجباري، وضبط اللغة والمنطقة والنسخة وسياسات الخصوصية والأمان.",
    rwWc3Title: "📦 تعديل install.wim ودمج تحديثات .MSU",
    rwWc3Desc: "حذف التطبيقات المدمجة غير المرغوبة من install.wim مباشرة، ودمج التحديثات وتعريفات جهازك وإعادة حزم ملف ISO قابل للإقلاع.",
    rwWc4Title: "🔥 حرق فلاش USB آمن وتجربة Hyper-V",
    rwWc4Desc: "تأكيد كتابي لرقم القرص لمنع المسح الخاطئ، وفحص بصمة ISO، وتجربة النسخة المعدلة في جهاز وهمي Hyper-V بضغطة واحدة.",

    rwStatusReady: "● جاهز للعمل! • التحديث التلقائي مفعّل • التصغير بجانب الساعة مفعّل",
    rwStatusCopy: "جميع الحقوق محفوظة لـ Bekhiti_Info • kingsetup.cv",

    statApps: "برنامج تثبيت صامت",
    statCats: "فئة منظمة",
    statServices: "خدمات هندسية مدمجة",
    statArch: "نسختا 64-بت و 32-بت",
    statLangs: "لغات (دعم عربي كامل)",
    statOffline: "تفعيل أوفلاين RSA",

    srvEyebrow: "جديد في الإصدار v2026.12.28 — مركز الخدمات المدمج",
    srvTitle: "6 خدمات تخصصية مدمجة بالكامل داخل KingSetup Pro",
    srvSub: "ليست برامج خارجية للتثبيت — بل وحدات برمجية أصلية مدمجة داخل البرنامج لورش الصيانة والمبرمجين واللاعبين ومستخدمي ويندوز.",
    badgeProTech: "★ حصري لنسخة PRO",
    badgeFree: "مجاني داخل البرنامج",

    s1Title: "Infodoc BIOS Toolkit Pro (مختبر هندسة البيوس 8 في 1)",
    s1Desc: "محطة عمل متكاملة لفنيي اللوحات الأم: تحليل واصف الفلاش SPI/IFD (FLREG0..4)، إزالة ترويسة .CAP، نقل السيريال ومفتاح ويندوز MSDM وعنوان MAC إلى ملف مانح، حقن Clean Intel ME، تقسيم ودمج شريحتي Dual-SPI (8MB+4MB ↔ 12MB)، تصفير $VSS NVRAM، المقارنة الثنائية، والنسخ الاحتياطي لبيوس الجهاز الحي.",
    s2Title: "Fixyfier — التشخيص الذكي PC Detective والإصلاح الموجه",
    s2Desc: "فحص ذكي شامل لصحة النظام والشبكة ومتجر التحديثات والأقراص، مع 21 أداة إصلاح شفافة تعرض الأمر البرمجي الدقيق قبل تنفيذه، وإنشاء نقطة استعادة تلقائية للحماية، و8 مستكشفات أخطاء رسمية لويندوز.",
    s3Title: "Pi-hole DNS — حجب الإعلانات والتتبع والمواقع الضارة",
    s3Desc: "حماية شاملة على مستوى النظام بالكامل باستخدام قوائم StevenBlack وAdAway وURLHaus، مع إدارة القوائم البيضاء والسوداء وفحص النطاقات مباشرة، أو إطلاق خادم Pi-hole لكامل الشبكة المحلية عبر Docker بضغطة واحدة.",
    s4Title: "Cleanly — التنظيف الذكي وكشف التكرار ببصمة SHA-256",
    s4Desc: "استرجع عشرات الجيجابايت بأمان: يفحص كاش المتصفحات والتطبيقات المتعددة مع حماية البرامج المفتوحة من التلف، ويكشف التنزيلات المنسية (+30 يوماً)، ويجد الملفات المكررة المتطابقة تماماً عبر فحص ثنائي المراحل SHA-256.",
    s5Title: "Leech — مستكشف مخلفات البرمجة ومستودعات Git",
    s5Desc: "مصمم للمطورين: يتحقق من ملفات المشاريع قبل تنظيف مجلدات البناء الضخمة (node_modules وtarget وbin/obj و.next و.venv و.gradle)، ويفحص حالة مستودعات وفروع Git مع ضغطها عبر git gc، ويعرض خريطة استهلاك المساحة.",
    s6Title: "VROOOM — فاحص Vulkan 1.4 ومدير كاش المظللات الرسومية",
    s6Desc: "فحص تعريفات Khronos Vulkan ICD المسجلة، وإصلاح التقطيع في الألعاب عبر إعادة ضبط كاش المظللات التالف لبطاقات NVIDIA وAMD وIntel وDirectX، وفتح لوحة WARP، أو بناء محرك Google VROOOM عبر WSL2.",

    featEyebrow: "دورة حياة ويندوز الكاملة",
    featTitle: "كل ما يحتاجه المستخدم والفني قبل الفورمات وأثناءه وبعده",
    featSub: "مترجم بالكامل للعربية (واجهة RTL متكاملة) والإنجليزية والفرنسية والإسبانية والألمانية — يعمل على أنظمة 64-بت و32-بت.",

    f1Title: "+204 برنامج صامت ومحدّث شامل للجهاز",
    f1Desc: "22 فئة منظمة تشمل المحاكيات، البرمجة، المتصفحات، الخصوصية، وحزم VC++ القديمة — مع فحص وتحديث كل برامج الكمبيوتر بشريط تقدم حي.",
    f2Title: "واجهة Royal Cyber الملكية الكاملة",
    f2Desc: "تغيّر هيكل وتصميم البرنامج بالكامل كما في اللوحة الملكية — تاج ذهبي، 4 بطاقات تفاعلية مضيئة، زر التحسين الدائري المزدوج، ومظاهر متعددة.",
    f3Title: "عتاد CPU-Z وحرارة حية والدخول إلى BIOS",
    f3Desc: "مخططات حية للمعالج والرام والحرارة، وصحة أقراص S.M.A.R.T، وتقرير البطارية، واستخراج مفتاح ويندوز من البيوس، وزر إعادة التشغيل مباشرة إلى BIOS/UEFI.",
    f4Title: "فحص الأمان وتحسينات مع معاينة وتراجع",
    f4Desc: "يفحص Defender وSMB1 وRDP وUAC وBitLocker وSecure Boot والمنافذ المفتوحة — مع 44 تحسيناً مصنفاً حسب الخطورة ووضع المعاينة وزر التراجع الفوري.",
    f5Title: "صانع ويندوز Win Creator + $OEM$ وحرق USB",
    f5Desc: "تخصيص نسخ Windows 11/10 ISO، تجاوز TPM، تعديل install.wim، ودمج البرنامج عبر $OEM$ للتثبيت التلقائي بعد الفورمات، وحرق الفلاش بأمان.",
    f6Title: "فاحص التعريفات والنسخ الاحتياطي وDDU",
    f6Desc: "يكتشف التعريفات الناقصة فور فتح التبويب، ويفحص تحديثات التعريفات، ويطابق حزم INF أوفلاين، وينسخ تعريفات الجهاز مع أدوات DDU وNVCleanstall.",
    f7Title: "نقل بيانات المستخدم بتشفير AES-256",
    f7Desc: "تصدير سطح المكتب والمستندات والصور ومفضلة المتصفحات وشبكات Wi-Fi المحفوظة في ملف مشفر بكلمة مرور قبل الفورمات واستعادتها بضغطة زر.",
    f8Title: "تقارير فني احترافية بشعار الورشة (HTML/PDF)",
    f8Desc: "سلّم زبونك تقريراً أنيقاً بشعار محلك يتضمن مواصفات الجهاز، ودرجة الصحة والأمان، وسجل العمليات المنفذة.",
    f9Title: "تحديث تلقائي ذكي بدون أي تدخل",
    f9Desc: "يتحقق تلقائياً عند تشغيل البرنامج من التحديثات الرسمية وبصمة SHA-256، ويحدّث قائمة البرامج والملف التنفيذي (x64 أو x86) بسلاسة.",

    tgEyebrow: "منظومة تيليجرام الرسمية",
    tgTitle: "مساعد ذكاء اصطناعي، دفع خاص، ومكافآت دعوة مجانية",
    tgSub: "يعمل بوت تيليجرام الرسمي على Cloudflare مع ضمان السرية التامة 100% لجميع المحادثات في الرسائل الخاصة.",
    tgP1Title: "مساعد ذكي فوري للإجابة عن البرنامج (/ask)",
    tgP1Desc: "اسأل بالعربية أو الإنجليزية عن أي ميزة في KingSetup Pro أو Win Creator أو BIOS Toolkit Pro — مع توجيهك للإدارة عند الحاجة.",
    tgP2Title: "خصوصية تامة وإمكانية تعديل بصمة الجهاز (/device)",
    tgP2Desc: "أخطأت في كتابة Device ID؟ عدّله بضغطة زر داخل البوت، وأرسل إيصال الدفع في الخاص ليصلك مفتاح التفعيل الموقع رقمياً فوراً.",
    btnOpenBot: "✈ افتح البوت الرسمي (@kingsetup_Pro_bot)",
    btnJoinGroup: "💬 انضم لمجموعة تيليجرام (@kingsetuppro)",
    tgGiftTitle: "ادعُ 3 أصدقاء = احصل على Pro لمدة 30 يوماً مجاناً!",
    tgGiftDesc: "افتح البوت الرسمي واحصل على رابط الدعوة الخاص بك؛ بمجرد انضمام 3 أصدقاء عبر رابطك يولّد لك البوت تلقائياً مفتاح Pro لمدة 30 يوماً لجهازك.",
    btnClaimRef: "احصل على رابط الدعوة الخاص بك ✈",

    cmpEyebrow: "مقارنة الإصدارات",
    cmpTitle: "مقارنة شاملة بين النسخة المجانية ونسخة Pro",
    cmpColFeat: "الميزة",
    r1: "تثبيت +204 برنامج صامت، تحديث كل برامج الجهاز، والتحديث التلقائي (x64 و x86)",
    r2: "مركز الخدمات المجاني: Pi-hole DNS وCleanly وLeech للمطورين وVROOOM Vulkan",
    r3: "معلومات العتاد والحرارة، الدخول إلى BIOS/UEFI، التعريفات، المنظف، والتحسينات",
    r4: "فحص الأمان، معاينة التغييرات، التراجع، وصانع ويندوز الأساسي (ISO + حرق USB)",
    r5: "جدولة مهام الصيانة التلقائية",
    r5Free: "3 مهام",
    r5Pro: "غير محدودة",
    r6: "مختبر Infodoc BIOS Toolkit Pro (تحليل SPI/IFD، إزالة .CAP، نقل DMI+MSDM+MAC، حقن Clean ME، وتصفير NVRAM)",
    r7: "مركز إصلاح Fixyfier الموجه (تشخيص PC Detective + 21 إصلاحاً شفافاً + حماية نقطة الاستعادة)",
    r8: "الواجهة الملكية الكاملة Royal Cyber Pro + مظاهر Obsidian Gold وNordic الحصرية",
    r9: "التثبيت التلقائي بعد الفورمات ($OEM$) وتعديل install.wim ودمج تحديثات .MSU",
    r10: "تقارير الفني بشعار الورشة (HTML / PDF) وتشفير بيانات المستخدم AES-256",
    r11: "التشغيل الصامت عبر سطر الأوامر (--apply profile.json --silent) وقوالب الورش الجاهزة",
    r12: "حقوق الاستخدام والدعم الفني",
    rPersonal: "شخصي",
    rCommercial: "تجاري للورش + أولوية الدعم",

    priceEyebrow: "أسعار واضحة • بدون اشتراكات إجبارية",
    priceTitle: "اختر باقة KingSetup Pro المناسبة لك",
    priceSub: "مفاتيح أوفلاين موقعة رقمياً بتشفير RSA-SHA256 ومرتبطة ببصمة جهازك Device ID — تعمل للأبد حتى بدون اتصال بالإنترنت.",
    pFreeTitle: "النسخة المجانية (Free)",
    pFreeSub: "للاستخدام الشخصي والمنزلي مجاناً للأبد",
    pf1: "✓ +204 برنامج صامت وتحديث برامج الجهاز",
    pf2: "✓ خدمات Pi-hole وCleanly وLeech وVROOOM",
    pf3: "✓ التعريفات والمنظف والتحسينات والدخول للبيوس",
    pf4: "✓ صانع ويندوز الأساسي و3 مهام مجدولة",
    btnDl64Short: "⬇ تحميل نسخة 64-بت (x64)",
    btnDl32Short: "⬇ تحميل نسخة 32-بت (x86)",

    pYearTitle: "نسخة Pro — سنة واحدة",
    perYr: "/ سنوياً",
    pYearSub: "جهاز واحد • مقفول ببصمة الجهاز • يعمل أوفلاين",
    py1: "✓ مختبر Infodoc BIOS Toolkit Pro بجميع أدواته الـ 8",
    py2: "✓ مركز إصلاح Fixyfier وتشخيص PC Detective",
    py3: "✓ الواجهة الملكية الكاملة Royal Cyber Pro",
    py4: "✓ تثبيت $OEM$ وتعديل install.wim وتقارير HTML/PDF",
    btnBuyYear: "شراء ترخيص سنة ($10)",

    bestValue: "♛ الأكثر طلباً",
    pLifeTitle: "نسخة Pro — مدى الحياة",
    perOnce: "دفعة واحدة",
    pLifeSub: "جهاز واحد • ترخيص دائم مدى الحياة بدون تجديد",
    pl1: "✓ جميع ميزات وخدمات Pro مفتوحة للأبد",
    pl2: "✓ BIOS Toolkit Pro + Fixyfier + واجهة Royal Cyber",
    pl3: "✓ جدولة غير محدودة و$OEM$ وقوالب جاهزة للورش",
    pl4: "✓ ترخيص تجاري لمحلات الصيانة وأولوية في الدعم",
    btnBuyLife: "♛ شراء ترخيص مدى الحياة ($50)",

    faqEyebrow: "الدعم والتراخيص",
    faqTitle: "الأسئلة الشائعة",
    q1: "أين أجد رمز الجهاز (Device ID)، وماذا لو أخطأت في كتابته؟",
    a1: "افتح KingSetup Pro ← اضغط على شارة FREE (أو الإعدادات ⚙ ← الترخيص) ← اضغط نسخ رمز الجهاز (بصيغة XXXX-XXXX-XXXX-XXXX). وإذا أخطأت في إدخاله أثناء الطلب يمكنك تعديله فوراً من داخل البوت بالضغط على ✏️ Change Device ID أو إرسال /device قبل اعتماد المفتاح.",
    q2: "كيف يتم الدفع واستلام مفتاح التفعيل؟",
    a2: "اضغط على شراء الباقة المطلوبة، وأدخل رمز جهازك Device ID ثم تابع إلى بوت تيليجرام الرسمي (@kingsetup_Pro_bot). جميع المحادثات مع البوت خاصة 100% ولا يراها أحد؛ وبمجرد تأكيد إيصال الدفع يولّد البوت مفتاح KSPRO1 الموقع رقمياً لجهازك ويرسله لك في الخاص.",
    q3: "هل يعمل تفعيل Pro بدون إنترنت بعد فورمات الويندوز؟",
    a3: "نعم بالتأكيد! التحقق يتم محلياً 100% عبر المفتاح العام RSA-2048 المدمج داخل البرنامج. وبما أن Device ID يشتق من عتاد اللوحة الأم والمعالج، سيعمل مفتاحك مباشرة بعد الفورمات على نفس الجهاز دون حاجة للإنترنت.",
    q4: "أيهما أحمّل: نسخة 64-بت (x64) أم 32-بت (x86)؟",
    a4: "اختر نسخة 64-بت (KingSetupPro.exe) لجميع أجهزة ويندوز 10 وويندوز 11 الحديثة، واختر نسخة 32-بت (KingSetupPro-x86.exe) للأجهزة القديمة التي تعمل بنظام 32-بت. كما يكتشف المحدّث التلقائي معمارية جهازك تلقائياً.",
    q5: "هل خدمات BIOS Toolkit Pro وFixyfier وPi-hole وCleanly وLeech وVROOOM برامج منفصلة؟",
    a5: "لا! جميع هذه الخدمات الست مدمجة برمجياً بالكامل داخل KingSetup Pro ضمن تبويب (مركز الخدمات / Services Hub) دون تثبيت أي برامج إضافية.",

    footerCopyright: "جميع الحقوق محفوظة لـ Bekhiti_Info © 2026",
    footerPrivacy: "سياسة الخصوصية",

    modalNote: "سيتم ربط مفتاح الترخيص رقمياً ببصمة الجهاز (Device ID) أدناه وإرساله لك في محادثة خاصة عبر بوت تيليجرام الرسمي بعد الدفع.",
    lblName: "الاسم الكامل / اسم ورشة الصيانة (اختياري)",
    lblEmail: "البريد الإلكتروني (اختياري)",
    lblDevice: "رمز الجهاز Device ID * (من داخل KingSetup Pro ← الترخيص)",
    btnProceedPay: "المتابعة للدفع الخاص عبر بوت تيليجرام ✈"
  }
};

// Snapshot original English innerHTML for seamless bidirectional switching
const originalEn = {};
document.querySelectorAll("[data-i18n]").forEach(el => {
  originalEn[el.dataset.i18n] = el.innerHTML;
});

let currentLang = "en";
const langBtn = document.getElementById("langToggle");

function applyLanguage(lang) {
  currentLang = lang === "ar" ? "ar" : "en";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  langBtn.textContent = currentLang === "en" ? "العربية" : "English";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    el.innerHTML = currentLang === "ar" ? (translations.ar[key] || originalEn[key]) : originalEn[key];
  });

  try {
    localStorage.setItem("ks_site_lang", currentLang);
  } catch (_) {}
}

langBtn.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "ar" : "en");
});

// Restore saved language preference (or Arabic browser preference on first visit)
try {
  const savedLang = localStorage.getItem("ks_site_lang");
  if (savedLang === "ar" || (!savedLang && navigator.language && navigator.language.toLowerCase().startsWith("ar"))) {
    applyLanguage("ar");
  }
} catch (_) {}

// Interactive Royal Cyber Preview Tabs
document.querySelectorAll(".rw-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".rw-tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".rw-pane").forEach(p => p.classList.remove("active"));
    tab.classList.add("active");
    const targetPane = document.getElementById(`pane-${tab.dataset.preview}`);
    if (targetPane) targetPane.classList.add("active");
  });
});

// Checkout Modal & Device ID live formatting / validation
const modal = document.getElementById("checkoutModal");
const modalTitle = document.getElementById("modalPlanTitle");
const deviceInput = document.getElementById("custDeviceId");
const deviceHint = document.getElementById("deviceIdHint");
const resultBox = document.getElementById("checkoutResult");
let selectedPlan = "pro-lifetime";
let tgUserId = "";
let refCode = "";
// Official Telegram bot username (without @)
const TELEGRAM_BOT_USERNAME = "kingsetup_Pro_bot";
// Optional direct webhook server (leave empty to route through official Telegram Bot checkout)
const PAYMENT_API_BASE = "";

// Pre-fill plan, Device ID, Telegram user, and referral code from URL (?plan=pro-year&device=...&tg=...&ref=...)
const params = new URLSearchParams(window.location.search);
if (params.get("tg")) tgUserId = params.get("tg");
if (params.get("ref")) refCode = params.get("ref");
if (params.get("device")) {
  deviceInput.value = params.get("device").toUpperCase();
}
if (params.get("plan")) {
  const targetPlan = params.get("plan");
  const matchBtn = document.querySelector(`.buy-btn[data-plan="${targetPlan}"]`);
  if (matchBtn) {
    selectedPlan = targetPlan;
    modalTitle.textContent = matchBtn.dataset.label;
    modal.classList.remove("hidden");
  }
}

document.querySelectorAll(".buy-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedPlan = btn.dataset.plan;
    modalTitle.textContent = btn.dataset.label;
    resultBox.classList.add("hidden");
    modal.classList.remove("hidden");
  });
});

document.getElementById("closeModal").addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", e => {
  if (e.target === modal) modal.classList.add("hidden");
});

const hwidRegex = /^[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/;
deviceInput.addEventListener("input", () => {
  const hex = deviceInput.value.toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 16);
  const parts = hex.match(/.{1,4}/g) || [];
  deviceInput.value = parts.join("-");
  if (hwidRegex.test(deviceInput.value)) {
    deviceHint.textContent = currentLang === "ar" ? "✓ صيغة رمز الجهاز صحيحة" : "✓ Valid Device ID format";
    deviceHint.className = "hint ok";
  } else {
    deviceHint.textContent = "Format: XXXX-XXXX-XXXX-XXXX";
    deviceHint.className = "hint err";
  }
});

document.getElementById("checkoutForm").addEventListener("submit", async e => {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const email = document.getElementById("custEmail").value.trim();
  const deviceId = deviceInput.value.trim().toUpperCase();

  if (!hwidRegex.test(deviceId)) {
    deviceHint.textContent = currentLang === "ar"
      ? "يرجى إدخال رمز جهاز صحيح بالصيغة (XXXX-XXXX-XXXX-XXXX)."
      : "Please enter a valid Device ID (XXXX-XXXX-XXXX-XXXX).";
    deviceHint.className = "hint err";
    return;
  }

  if (PAYMENT_API_BASE) {
    try {
      const resp = await fetch(`${PAYMENT_API_BASE}/api/create-checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, plan: selectedPlan, deviceId, tgUserId, refCode })
      });
      const data = await resp.json();
      if (resp.ok && data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      resultBox.classList.remove("hidden");
      resultBox.innerHTML = `<strong>Checkout error:</strong> ${data.error || "Unable to start payment."}`;
      return;
    } catch (err) {
      resultBox.classList.remove("hidden");
      resultBox.innerHTML = `<strong>Network error:</strong> ${err.message}`;
      return;
    }
  }

  // Primary checkout flow: open official Telegram Bot with plan + Device ID pre-filled!
  const planCode = selectedPlan === "pro-year" ? "year" : "life";
  const devHex = deviceId.replace(/-/g, "");
  const botStartParam = `buy_${planCode}_${devHex}`;
  const botUrl = `https://t.me/${encodeURIComponent(TELEGRAM_BOT_USERNAME)}?start=${botStartParam}`;
  const planText = selectedPlan === "pro-year" ? "Pro — 1 Year ($10)" : "Pro — Lifetime ($50)";
  const isAr = currentLang === "ar";

  resultBox.classList.remove("hidden");
  resultBox.innerHTML = isAr
    ? `<strong>✅ تم تجهيز طلبك بنجاح!</strong><br>` +
      `الخطة: <b>${planText}</b><br>` +
      `بصمة الجهاز: <code>${deviceId}</code><br><br>` +
      `<a href="${botUrl}" target="_blank" rel="noopener" class="btn btn-gold btn-block" style="margin-top:6px;">✈ افتح بوت تيليجرام لإكمال الدفع</a>` +
      `<small class="muted" style="display:block;margin-top:8px;">سيتم فتح طلبك في محادثة خاصة وسرية داخل البوت مع إمكانية تعديل Device ID في أي وقت.</small>`
    : `<strong>✅ Your order is ready!</strong><br>` +
      `Plan: <b>${planText}</b><br>` +
      `Device ID: <code>${deviceId}</code><br><br>` +
      `<a href="${botUrl}" target="_blank" rel="noopener" class="btn btn-gold btn-block" style="margin-top:6px;">✈ Open Telegram Bot &amp; Complete Payment</a>` +
      `<small class="muted" style="display:block;margin-top:8px;">Your plan and Device ID will be pre-filled privately inside the bot chat.</small>`;

  window.open(botUrl, "_blank", "noopener");
});
