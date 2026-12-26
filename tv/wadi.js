window.STR = {
  ar: {
    dir: "rtl",
    name: "وَادِي",
    tag: "حيوانات: معلومات ومسابقات · 100 حيوان بصورهم وأصواتهم",
    start: "اِضْغَطْ فِي أَيِّ مَكَانٍ لِلْبَدْءِ",
    loading: "نُجَهِّزُ الْحَيَوَانَاتِ…",
    ready: "كُلُّ شَيْءٍ جَاهِزٌ!",
    acctT: "حساب Google",
    gIn: "الدخول بحساب Google",
    gWhy: (d) => `ادخل بحساب Google لتلعب مع كل الحيوانات. التجربة مجانية لمدة ${d} أيام، بلا أي دفع.`,
    guestLim: (n) => `دخول كزائر (${n} حيوانًا فقط)`,
    checking: "جارٍ التحقق من الحساب…",
    offline: "(بلا إنترنت)",
    signErr: "تعذّر الدخول: ",
    expiredT: "انتهت الفترة المجانية",
    expired: (e) => `انتهت الفترة المجانية لحساب ${e}. لتكمل اللعب مع كل الحيوانات اختر اشتراكًا:`,
    blockedT: "الحساب موقوف",
    blocked: (e) => `الحساب ${e} موقوف. راسلنا من زر «راسل مشكاة» لمعرفة السبب.`,
    payAfter: "بعد التحويل اضغط «راسل مشكاة» وأرسل صورة الإيصال، وسنفعّل الحساب في أقرب وقت.",
    recheck: "تحقّق من التفعيل",
    otherAcct: "حساب آخر",
    gOut: "خروج من Google",
    brand: "مشكاة Mishkat Apps",
    brandSub: "برمجيات نافعة للهاتف والحاسب",
    mailTo: "أرسل إلى",
    contact: "تواصل معنا",
    about: "عن اللعبة",
    mkSite: "موقع مشكاة",
    creditsH: "مصادر الصور والأصوات",
    aboutTxt: "لعبة تعليمية للأطفال: حقائق وألعاب عن 100 حيوان بصورهم وأصواتهم، بالعربية والإنجليزية. من إنتاج مشكاة.",
    mailSubj: "اشتراك وادي",
    mailBody: (e, p) => `إيميل الحساب: ${e}
الاشتراك: ${p}
(صورة التحويل مرفقة)`,
    months: (n) => n >= 12 ? "سنة" : n === 1 ? "شهر واحد" : n === 2 ? "شهران" : n <= 10 ? n + " شهور" : n + " شهرًا",
    mCount: "عدد الشهور",
    msgT: "راسل مشكاة",
    msgBtn: "راسل مشكاة وأرسل إيصال الدفع",
    back: "رجوع",
    msgPlan: "الاشتراك",
    msgOther: "رسالة أخرى",
    msgBody: "رسالتك",
    msgPh: "مثال: حوّلت قيمة الاشتراك الشهري عبر InstaPay اليوم.",
    receipt: "صورة إيصال الدفع (اختياري)",
    send: "إرسال",
    sending: "جارٍ الإرسال…",
    sent: "وصلت رسالتك إلى مشكاة ✓ سنرد عليك ونفعّل حسابك في أقرب وقت.",
    sendErr: "تعذّر الإرسال: ",
    msgEmpty: "اكتب رسالة أو أرفق صورة الإيصال.",
    notImage: "اختر صورة فقط.",
    needSign: "لإرسال رسالة أو إيصال ادخل بحساب Google أولًا، حتى نعرف حسابك ونفعّله.",
    myMsgs: "رسائلك السابقة",
    mSeen: "قُرئت",
    mNew: "لم تُقرأ بعد",
    mReply: "رد مشكاة",
    pricesT: "الأسعار وطريقة الدفع",
    subT: "الاشتراك",
    subNow: "اشترك الآن",
    renew: "جدّد الاشتراك",
    ipVia: "التحويل عبر",
    ipAmount: "المبلغ",
    ipPay: "ادفع عبر InstaPay",
    ipCopy: "نسخ العنوان",
    ipCopied: "تم النسخ ✓",
    ipScan: "من جوال آخر: امسح الرمز بكاميرا الهاتف أو من تطبيق InstaPay",
    pMonth: "شهريًا",
    pYear: "سنويًا",
    disc: (p, d) => `خصم ${p}% حتى ${d}`,
    myDisc: (p) => `🎁 خصم خاص لحسابك ${p}%`,
    noPrice: "سيُعلَن السعر قريبًا.",
    trialLeft: (n) => `التجربة المجانية: ${n === 1 ? "باقٍ يوم واحد" : n === 2 ? "باقٍ يومان" : n <= 10 ? `باقٍ ${n} أيام` : `باقٍ ${n} يومًا`}`,
    paidTill: (d) => `مشترك حتى ${d}`,
    guestNote: "تلعب كزائر مع عدد قليل من الحيوانات.",
    openAll: "افتح كل الحيوانات",
    acctAs: "حساب Google:",
    who: "مَنْ يَلْعَبُ؟",
    players: "اللاعبين المسجّلين",
    enter: "دخول",
    newp: "لاعب جديد",
    guest: "دخول كزائر",
    del: "حذف",
    cancel: "إلغاء",
    save: "حفظ",
    pname: "اسم اللاعب",
    pick: "اِخْتَرْ صُورَتَكَ",
    noPlayers: "لَا يُوجَدُ لَاعِبُونَ بَعْدُ. أَنْشِئْ لَاعِبًا جَدِيدًا أَوِ ادْخُلْ زَائِرًا.",
    guestName: "زائر",
    delAsk: (n) => `هَلْ تُرِيدُ حَذْفَ «${n}» وَكُلِّ نَتَائِجِهِ؟ لَا يُمْكِنُ اسْتِرْجَاعُهُ بَعْدَ ذَلِكَ.`,
    facts: "حقائق",
    games: "ألعاب",
    home: "الرئيسية",
    exit: "خروج",
    exitAsk: "هَلْ تُرِيدُ الْخُرُوجَ مِنَ اللُّعْبَةِ؟",
    yes: "نعم",
    no: "لا",
    bye: "شُكْرًا لِأَنَّكَ لَعِبْتَ مَعَنَا! إِلَى اللِّقَاءِ.",
    byeHint: "يُمْكِنُكَ الْآنَ إِغْلَاقُ هَذِهِ الصَّفْحَةِ.",
    backGame: "الرجوع للعبة",
    settings: "الإعدادات",
    stats: "نتايجي",
    switchp: "تغيير اللاعب",
    lang: "English",
    factsT: "حقائق عن الحيوانات",
    gamesT: "ألعاب مع الحيوانات",
    search: "دوّر على حيوان",
    allHab: "كل الأماكن",
    count: (n) => `${n} حيوان`,
    habitat: "يَعِيشُ فِي",
    listen: "اسمع صوته",
    readFact: "اسمع المعلومة",
    video: "شوفه وهو بيطلّع صوته",
    prev: "السابق",
    next: "التالي",
    backCat: "كل الحيوانات",
    noSound: "لَيْسَ لَدَيْنَا تَسْجِيلٌ لِصَوْتِ هَذَا الْحَيَوَانِ",
    silent: "هَذَا الْحَيَوَانُ لَا يُصْدِرُ صَوْتًا نَسْمَعُهُ",
    gChess: "شطرنج الوادي",
    gMatch: "وصّل الصوت بصاحبه",
    gMatchN: "وصّل الاسم بصاحبه",
    gPuzzle: "بازل الحيوانات",
    secSounds: "ألعاب الأصوات",
    secNames: "ألعاب الأسماء والقراءة",
    secThink: "ألعاب الذاكرة والتفكير",
    secAction: "ألعاب الحركة والمهارة",
    roundUp: (i, n) => `برافو! خلّصت ${i} من ${n}`,
    cheers: ["إنت بطل!", "عاش يا بطل!", "ممتاز!", "كمّل كده!", "شاطر جداً!"],
    simonUp: (n) => `المستوى ${n}!`,
    catchFaster: "برافو! هيبقوا أسرع!",
    gSpell: "اكتب اسمي",
    spellIntro: "رتّب الحروف عشان تكتب اسم الحيوان. دوس على الحرف عشان يدخل في المربع.",
    spellAgain: "فيه حروف مش في مكانها، جرّب تاني.",
    spellDone: (n, m) => `كتبت ${n} أسماء${m ? `، وغلطت ${m} مرة` : " من غير ولا غلطة"}`,
    helpSpell: "شوف صورة الحيوان واسمع اسمه، وبعدين دوس على الحروف بالترتيب عشان تكتب اسمه في المربعات. لو غلطت في حرف، دوس على المربع عشان ترجّعه.",
    gReveal: "مين المستخبي؟",
    revealIntro: "الصورة بتنكشف حتة حتة. اعرف الحيوان بدري تاخد نجوم أكتر!",
    revealNo: "مش ده! استنى الصورة تبان أكتر.",
    revealDone: (s, m) => `جمعت ${s} نجمة من ${m}`,
    hearName: "اسمع الاسم",
    helpReveal: "فيه حيوان مستخبي ورا مربعات ملوّنة، وكل شوية مربع بيختفي. لما تعرفه دوس على اسمه. كل ما تعرفه بدري تاخد نجوم أكتر. دوس على السمّاعة جنب الاسم تسمعه.",
    gOdd: "الحيوان الغريب",
    oddIntro: "فيه حيوان واحد مش بيعيش في نفس مكان الباقيين. لاقيه!",
    oddNo: (n, h) => `${n} بيعيش في ${h} زي غيره. دوّر تاني.`,
    oddWhy: (n, h, o) => `صح! ${n} بيعيش في ${h}، والباقيين بيعيشوا في ${o}.`,
    helpOdd: "بُص على الحيوانات كويس: كلهم بيعيشوا في نفس النوع من الأماكن إلا واحد. دوس على الحيوان الغريب.",
    gSimon: "كرّر الأصوات",
    simonStart: "ابدأ",
    simonIntro: "دوس على «ابدأ»، واسمع الحيوانات بالترتيب، وبعدين دوس عليهم بنفس الترتيب.",
    simonListen: "اسمع كويس…",
    simonYour: "دورك! دوس بنفس الترتيب.",
    simonGood: "برافو! هنزوّد صوت كمان.",
    simonOops: "أوبس! اسمع تاني.",
    simonLevel: (n) => `المستوى ${n}`,
    simonDone: (n) => `وصلت للمستوى ${n}`,
    helpSimon: "الحيوانات بتعمل أصوات واحد ورا التاني. افتكر الترتيب ودوس عليهم بنفس الترتيب. كل مرة بيزيد صوت. معاك محاولتين.",
    gCount: "عدّ الحيوانات",
    countQ: (n) => `فيه كام ${n.replace(/^ال/, "")}؟`,
    countIntro: "عِدّ الحيوانات ودوس على الرقم الصح.",
    countNo: "لأ، عِدّ تاني بالراحة.",
    countYes: (k, n) => `صح! فيه ${k} من ${n}.`,
    helpCount: "عِدّ الحيوان اللي في السؤال بس. دوس على كل واحد منهم عشان ياخد رقم ويساعدك تعدّ، وبعدين دوس على الرقم الصح تحت.",
    gTF: "صح ولا غلط",
    tfYes: "صح",
    tfNo: "غلط",
    tfIntro: "اقرا الجملة وقول: صح ولا غلط؟",
    tfRight: "برافو! إجابة صح.",
    tfWasTrue: "الجملة كانت صح.",
    tfWasFalse: "الجملة كانت غلط.",
    tfHome: (n, h) => `${n} بيعيش في ${h}.`,
    tfSound: (n) => `ده صوت ${n}.`,
    tfPic: (n) => `دي صورة ${n}.`,
    tfDone: (k, n) => `جاوبت صح ${k} من ${n}`,
    next: "اللي بعده",
    helpTF: "فيه جملة عن حيوان: فين بيعيش، أو صوته، أو صورته. دوس «صح» لو الجملة صح، و«غلط» لو غلط. وبعد كل سؤال هتعرف معلومة جديدة.",
    gHomes: "بيت كل حيوان",
    gCatch: "اصطاد الحيوان",
    catchWanted: "مطلوب!",
    catchThis: "اصطاد",
    catchBySound: "اسمع الصوت، واصطاد صاحبه أول ما يطلع!",
    catchNo: (n) => `ده ${n}! استنى الحيوان المطلوب.`,
    catchScore: (g, m) => `اصطدت ${g} حيوانات${m ? `، وغلطت ${m} مرة` : " من غير ولا غلطة"}`,
    helpCatch: "الحيوانات بتطلع من ورا الشجر وتستخبى بسرعة. بُص على لوحة «مطلوب!» واصطاد الحيوان اللي عليها بأنك تدوس عليه أول ما يطلع. اصطاد 10 وتكسب!",
    helpCatchHard: "الحيوانات بتطلع من ورا الشجر وتستخبى بسرعة. اسمع الصوت ودوس على صاحبه أول ما يطلع. دوس على الودن تسمع الصوت تاني. اصطاد 10 وتكسب!",
    homesIntro: "اسحب كل حيوان للمكان اللي بيعيش فيه.",
    homesFirst: "اختار حيوان الأول من تحت.",
    homesWhere: (n) => `${n} بيعيش فين؟ اسحبه لبيته أو دوس على البيت.`,
    homesNo: (n, h) => `لأ، ${n} مش بيعيش في ${h}. جرّب مكان تاني.`,
    homesHear: "اسمع المكان",
    helpHomes: "فوق أماكن: مزرعة وبحر وصحرا وغيرهم، وتحت صور حيوانات. اسحب كل حيوان بصباعك لحد المكان اللي بيعيش فيه، أو دوس على الحيوان وبعدين على المكان. دوس على الودن جنب اسم المكان تسمع أصواته.",
    pzChoose: "اختار عدد القطع",
    pzPieces: "قطعة",
    pzAge: ["من 3 سنين", "من 4 سنين", "من 6 سنين", "من 8 سنين", "من 10 سنين"],
    pzIntro: "اختار عدد القطع اللي يناسب سنّك.",
    pzDrag: "اسحب كل قطعة لمكانها في الصورة.",
    pzGood: "برافو!",
    pzGhost: "ورّيني الصورة",
    pzNext: "صورة تانية",
    pzLevel: "عدد القطع",
    pzTime: (s) => `خلّصتها في ${s >= 60 ? Math.floor(s / 60) + " دقيقة و" : ""}${s % 60} ثانية`,
    helpPuzzle: "صورة حيوان مقطّعة قطع. اسحب كل قطعة بصباعك أو بالماوس لحد مكانها في الإطار، ولو قرّبت من مكانها الصح هتدخل لوحدها. محتاج مساعدة؟ دوس على اللمبة تشوف الصورة باهتة في الإطار.",
    matchIntroN: "اضغط على اسم واسمعه، وبعدين اضغط على صورة الحيوان ده.",
    matchNowN: "فين الحيوان ده؟ اضغط على صورته.",
    matchFirstN: "اختار اسم الأول من الصف اللي تحت.",
    helpMatchN: "فوق صور حيوانات، وتحت أسماءهم متلخبطة. اضغط على أي اسم تسمعه، وبعدين اضغط على صورة الحيوان صاحب الاسم. لو صح، يتوصّل بينهم خط ملوّن. وصّل كل الأسماء بأصحابها وتكسب!",
    matchIntro: "اضغط على صوت واسمعه، وبعدين اضغط على الحيوان اللي بيعمل الصوت ده.",
    matchNow: "مين صاحب الصوت ده؟ اضغط على صورته.",
    matchFirst: "اسمع صوت الأول من الصف اللي تحت.",
    matchSound: (k) => `الصوت ${k}`,
    helpMatch: "فوق صور حيوانات، وتحت أصوات. اضغط على أي صوت تسمعه، وبعدين اضغط على الحيوان صاحب الصوت. لو صح، يتوصّل بينهم خط ملوّن. وصّل كل الأصوات بأصحابها وتكسب!",
    gMemory: "لعبة الذاكرة",
    gSounds: "لعبة الأصوات",
    gNames: "لعبة الأسماء",
    xMemory: "إكس أو الذاكرة",
    xSounds: "إكس أو الأصوات",
    xNames: "إكس أو الأسماء",
    easy: "9 صور",
    hard: "16 صورة",
    size: "حجم اللوحة",
    newGame: "لعبة جديدة",
    again: "تاني",
    hint: "مساعدة",
    repeat: "كرّر",
    gamesMenu: "الألعاب",
    readyBtn: "جاهز",
    help: "إزاي ألعب؟",
    clickName: (n) => `اضغط على صورة <b>${n}</b>`,
    clickSound: "اسمع الصوت واضغط على صاحبه",
    memStudy: "احفظ مكان كل صورة، ولما تكون جاهز اضغط «جاهز»",
    memWhere: (n) => `فين كانت صورة <b>${n}</b>؟`,
    right: ["برافو!", "أحسنت!", "ممتاز!", "هايل!", "جميل!", "صح!"],
    wrong: "حاول تاني",
    done: "أَنْهَيْتَ اللُّعْبَةَ!",
    tries: (t, n) => `وَجَدْتَ ${n} حَيَوَانًا فِي ${t} مُحَاوَلَةً`,
    xoTurn: (p) => `الدور على ${p}`,
    xoWin: (p) => `${p} كسب!`,
    xoDraw: "تعادل!",
    xoLost: (p) => `غلط! الدور راح لـ ${p}`,
    xoPickCell: "اختار الخانة اللي عايز تحط فيها علامتك",
    xoAnswer: "جاوب صح عشان علامتك تتحط",
    xoWhatName: "إيه اسم الحيوان ده؟",
    xoWhichSound: "أنهي صوت هو صوت الحيوان ده؟ اسمع واختار",
    xoWhoWasHere: "مين الحيوان اللي كان في الخانة دي؟",
    xoThisOne: "ده هو",
    xoOther: "اِخْتَرْ مُرَبَّعًا آخَرَ",
    congrats: "مَبْرُوكٌ!",
    friend: "صاحبي",
    score: "النتيجة",
    helpNames: "نَقُولُ لَكَ اسْمَ حَيَوَانٍ، فَاضْغَطْ عَلَى صُورَتِهِ. وَكُلُّ حَيَوَانٍ تَجِدُهُ يُحَاطُ بِإِطَارٍ أَحْمَرَ.",
    helpSounds: "سَتَسْمَعُ صَوْتَ حَيَوَانٍ، فَاضْغَطْ عَلَى الْحَيَوَانِ الَّذِي يُصْدِرُ هَذَا الصَّوْتَ. وَزِرُّ «كَرِّرْ» يُسْمِعُكَ الصَّوْتَ مَرَّةً أُخْرَى.",
    helpMemory: "اُنْظُرْ إِلَى الصُّوَرِ جَيِّدًا وَاحْفَظْ أَمَاكِنَهَا، ثُمَّ اضْغَطْ «جَاهِز». سَتُغَطَّى الصُّوَرُ، وَنَسْأَلُكَ عَنْ مَكَانِ كُلِّ حَيَوَانٍ.",
    helpXO: "لَاعِبَانِ عَلَى الْجِهَازِ نَفْسِهِ: ✕ وَ○. فِي دَوْرِكَ اخْتَرِ الْمُرَبَّعَ الَّذِي تُرِيدُهُ، وَأَجِبْ عَنْ سُؤَالٍ عَنِ الْحَيَوَانِ الَّذِي فِيهِ. إِذَا أَجَبْتَ إِجَابَةً صَحِيحَةً وُضِعَتْ عَلَامَتُكَ فِيهِ، وَإِذَا أَخْطَأْتَ بَقِيَ الْمُرَبَّعُ فَارِغًا وَانْتَقَلَ الدَّوْرُ إِلَى صَدِيقِكَ. وَمَنْ يُكْمِلْ ثَلَاثَ عَلَامَاتٍ فِي خَطٍّ وَاحِدٍ أَوَّلًا يَفُزْ.",
    setT: "الإعدادات",
    voice: "صوت المعلّق",
    vBoy: "ولد",
    vGirl: "بنت",
    vMan: "راجل",
    vWoman: "ست",
    test: "جرّب",
    vVoice: "التعليق الصوتي",
    vAnimal: "أصوات الحيوانات",
    vFx: "المؤثرات",
    vMusic: "مستوى صوت الخلفية",
    bgT: "الخلفية الصوتية",
    bgNature: "أصوات الطبيعة",
    bgMusic: "الموسيقى",
    bgOff: "بدون",
    ttsNote: "لو التسجيلات لسه مش موجودة، اللعبة بتستخدم صوت الجهاز مؤقتًا.",
    credits: "مصادر الصور والأصوات",
    version: "النسخة",
    checkUpd: "دوّر على تحديث",
    upToDate: "عندك آخر نسخة",
    statsT: "نتايج اللاعب",
    game: "اللعبة",
    played: "مرات اللعب",
    best: "أحسن نتيجة",
    discovered: "حيوانات اتعرّفت عليها",
    totalStars: "كل النجوم",
    update: "في نسخة جديدة من اللعبة",
    updateBtn: "حدّث دلوقتي",
    offline: "اللعبة جاهزة تشتغل من غير نت",
    install: "ثبّت اللعبة على جهازك",
    installBtn: "تثبيت",
    say: {
      welcome: "أَهْلًا وَسَهْلًا بِكَ فِي وَادِي الْحَيَوَانَات! هَيَّا نَتَعَرَّفُ عَلَى الْحَيَوَانَاتِ وَنَلْعَبُ مَعًا.",
      choose: "اِضْغَطْ عَلَى زِرِّ «حَقَائِق» لِتَتَعَرَّفَ عَلَى الْحَيَوَانَاتِ، أَوِ اضْغَطْ عَلَى زِرِّ «أَلْعَاب» لِتَلْعَبَ.",
      factsIntro: "اِضْغَطْ عَلَى الْحَيَوَانِ الَّذِي تُرِيدُ أَنْ تَتَعَرَّفَ عَلَيْهِ.",
      gamesIntro: "اِخْتَرِ اللُّعْبَةَ الَّتِي تُرِيدُهَا.",
      namesPrompt: "اِضْغَطْ عَلَى صُورَةِ",
      soundsPrompt: "اِسْتَمِعْ جَيِّدًا، ثُمَّ اضْغَطْ عَلَى الْحَيَوَانِ الَّذِي يُصْدِرُ هَذَا الصَّوْتَ.",
      memStudy: "اُنْظُرْ جَيِّدًا وَاحْفَظْ مَكَانَ كُلِّ حَيَوَانٍ، ثُمَّ اضْغَطْ عَلَى زِرِّ «جَاهِز» حِينَ تَكُونُ مُسْتَعِدًّا.",
      memPrompt: "اِضْغَطْ عَلَى الْمُرَبَّعِ الَّذِي كَانَتْ فِيهِ صُورَةُ",
      right1: "أَحْسَنْتَ!",
      right2: "مُمْتَازٌ!",
      right3: "رَائِعٌ! إِجَابَةٌ صَحِيحَةٌ.",
      right4: "بَارَكَ اللَّهُ فِيكَ!",
      right5: "إِجَابَةٌ جَمِيلَةٌ!",
      right6: "صَحِيحٌ! هَيَّا إِلَى التَّالِي.",
      wrong: "لَا، لَيْسَ هَذَا. حَاوِلْ مَرَّةً أُخْرَى.",
      wrong2: "اِقْتَرَبْتَ مِنَ الْإِجَابَةِ! جَرِّبْ مَرَّةً ثَانِيَةً.",
      wrong3: "لَا بَأْسَ، فَكِّرْ قَلِيلًا وَحَاوِلْ مِنْ جَدِيدٍ.",
      done: "أَحْسَنْتَ! لَقَدْ أَنْهَيْتَ اللُّعْبَةَ كُلَّهَا!",
      done2: "مَبْرُوكٌ! أَنْتَ بَطَلٌ، لَقَدْ فُزْتَ!",
      done3: "رَائِعٌ! هَلْ تُرِيدُ أَنْ تَلْعَبَ مَرَّةً أُخْرَى؟",
      xoTurnX: "دَوْرُ اللَّاعِبِ إِكْس.",
      xoTurnO: "دَوْرُ اللَّاعِبِ أُو.",
      xoWinX: "مَبْرُوكٌ! لَقَدْ فَازَ اللَّاعِبُ إِكْس!",
      xoWinO: "مَبْرُوكٌ! لَقَدْ فَازَ اللَّاعِبُ أُو!",
      xoDraw: "تَعَادُلٌ! كِلَاكُمَا مَاهِرٌ.",
      xoLost: "لَيْسَتْ هَذِهِ! اِنْتَقَلَ الدَّوْرُ إِلَى صَدِيقِكَ.",
      xoLost2: "لِلْأَسَفِ، الدَّوْرُ الْآنَ عَلَى صَدِيقِكَ.",
      xoPickCell: "اِضْغَطْ عَلَى الْمُرَبَّعِ الَّذِي تُرِيدُ أَنْ تَضَعَ فِيهِ عَلَامَتَكَ.",
      xoWhatName: "مَا اسْمُ هَذَا الْحَيَوَانِ؟",
      xoWhichSound: "اِسْتَمِعْ إِلَى الْأَصْوَاتِ: أَيُّهَا صَوْتُ هَذَا الْحَيَوَانِ؟",
      xoWhoWasHere: "هَلْ تَتَذَكَّرُ أَيُّ حَيَوَانٍ كَانَ فِي هَذَا الْمُرَبَّعِ؟",
      newPlayer: "أَهْلًا بِكَ! اُكْتُبِ اسْمَكَ، وَاخْتَرْ صُورَةً تُحِبُّهَا.",
      voiceTest: "أَنَا مَعَكَ فِي هَذِهِ الرِّحْلَةِ.",
      chessIntro: "اِخْتَرْ جَيْشَكَ، وَحَرِّكِ الْقِطَعَ لِتُحَاصِرَ مَلِكَ الْجَيْشِ الْآخَرِ.",
      matchIntro: "اِضْغَطْ عَلَى الصَّوْتِ لِتَسْمَعَهُ، ثُمَّ اضْغَطْ عَلَى صُورَةِ الْحَيَوَانِ صَاحِبِ الصَّوْتِ.",
      matchNIntro: "اِضْغَطْ عَلَى الِاسْمِ لِتَسْمَعَهُ، ثُمَّ اضْغَطْ عَلَى صُورَةِ هَذَا الْحَيَوَانِ.",
      puzzleIntro: "اِسْحَبْ كُلَّ قِطْعَةٍ إِلَى مَكَانِهَا حَتَّى تَكْتَمِلَ الصُّورَةُ.",
      homesIntro: "ضَعْ كُلَّ حَيَوَانٍ فِي الْمَكَانِ الَّذِي يَعِيشُ فِيهِ.",
      catchIntro: "اُنْظُرْ إِلَى الْحَيَوَانَاتِ وَهِيَ تَظْهَرُ، وَاضْغَطْ بِسُرْعَةٍ عَلَى الْحَيَوَانِ الْمَطْلُوبِ.",
      spellIntro: "رَتِّبِ الْحُرُوفَ لِتَكْتُبَ اسْمَ الْحَيَوَانِ.",
      revealIntro: "الصُّورَةُ تَظْهَرُ قِطْعَةً قِطْعَةً. اِعْرِفِ الْحَيَوَانَ مُبَكِّرًا لِتَأْخُذَ نُجُومًا أَكْثَرَ!",
      oddIntro: "هُنَاكَ حَيَوَانٌ وَاحِدٌ لَا يَعِيشُ فِي مَكَانِ الْبَاقِينَ. اِبْحَثْ عَنْهُ!",
      simonIntro: "اِسْتَمِعْ إِلَى الْحَيَوَانَاتِ بِالتَّرْتِيبِ، ثُمَّ اضْغَطْ عَلَيْهَا بِنَفْسِ التَّرْتِيبِ.",
      countIntro: "عُدَّ الْحَيَوَانَاتِ، وَاضْغَطْ عَلَى الرَّقْمِ الصَّحِيحِ.",
      tfIntro: "اِقْرَأِ الْجُمْلَةَ، وَقُلْ: صَحِيحَةٌ أَمْ خَاطِئَةٌ؟",
      level1: "أَحْسَنْتَ! هَيَّا إِلَى الْمَرْحَلَةِ التَّالِيَةِ.",
      level2: "رَائِعٌ! أَنْتَ تَتَقَدَّمُ بِسُرْعَةٍ.",
      level3: "مُمْتَازٌ! وَاصِلْ يَا بَطَلُ.",
      simonYour: "دَوْرُكَ! اِضْغَطْ عَلَى الْحَيَوَانَاتِ بِنَفْسِ التَّرْتِيبِ.",
      simonOops: "أُوه! اِسْتَمِعْ مَرَّةً أُخْرَى.",
      catchFaster: "أَحْسَنْتَ! سَتُصْبِحُ الْحَيَوَانَاتُ أَسْرَعَ الْآنَ.",
      chessWin: "مَبْرُوكٌ! لَقَدْ حَاصَرْتَ الْمَلِكَ وَفُزْتَ!",
      chessLose: "لَا بَأْسَ، الْعَبْ مَرَّةً أُخْرَى وَسَتَفُوزُ!"
    }
  },
  en: {
    dir: "ltr",
    name: "Wadi",
    tag: "Animals: Facts & Quizzes · 100 animals with real photos and sounds",
    start: "Tap anywhere to start",
    loading: "Getting the animals ready…",
    ready: "Ready!",
    acctT: "Google account",
    gIn: "Sign in with Google",
    gWhy: (d) => `Sign in with Google to play with all the animals. The first ${d} days are free, no payment needed.`,
    guestLim: (n) => `Play as guest (${n} animals only)`,
    checking: "Checking your account…",
    offline: "(offline)",
    signErr: "Could not sign in: ",
    expiredT: "Free trial ended",
    expired: (e) => `The free trial for ${e} has ended. To keep playing with all the animals, pick a plan:`,
    blockedT: "Account stopped",
    blocked: (e) => `The account ${e} is stopped. Use «Write to Mishkat» to know why.`,
    payAfter: "After the transfer, tap «Write to Mishkat» and send the receipt picture, and we will turn the account on soon.",
    recheck: "Check again",
    otherAcct: "Another account",
    gOut: "Sign out of Google",
    brand: "مشكاة Mishkat Apps",
    brandSub: "Useful software for phone and computer",
    mailTo: "Send to",
    contact: "Contact us",
    about: "About the game",
    mkSite: "Mishkat website",
    creditsH: "Photo and sound credits",
    aboutTxt: "A learning game for children: facts and games about 100 animals with real photos and sounds, in Arabic and English. Made by Mishkat.",
    mailSubj: "Wadi subscription",
    mailBody: (e, p) => `Account email: ${e}
Plan: ${p}
(transfer screenshot attached)`,
    months: (n) => n >= 12 ? "1 year" : n === 1 ? "1 month" : n + " months",
    mCount: "Number of months",
    msgT: "Write to Mishkat",
    msgBtn: "Write to Mishkat and send the payment receipt",
    back: "Back",
    msgPlan: "Plan",
    msgOther: "Something else",
    msgBody: "Your message",
    msgPh: "For example: I paid the monthly plan with InstaPay today.",
    receipt: "Photo of the payment receipt (optional)",
    send: "Send",
    sending: "Sending…",
    sent: "Your message reached Mishkat ✓ We will answer and turn your account on soon.",
    sendErr: "Could not send: ",
    msgEmpty: "Write a message or attach the receipt.",
    notImage: "Pick a picture only.",
    needSign: "To send a message or a receipt, sign in with Google first, so we know which account to turn on.",
    myMsgs: "Your messages",
    mSeen: "Read",
    mNew: "Not read yet",
    mReply: "Mishkat says",
    pricesT: "Prices and how to pay",
    subT: "Subscription",
    subNow: "Subscribe now",
    renew: "Renew",
    ipVia: "Transfer with",
    ipAmount: "Amount",
    ipPay: "Pay with InstaPay",
    ipCopy: "Copy address",
    ipCopied: "Copied ✓",
    ipScan: "From another phone: scan the code with the camera or the InstaPay app",
    pMonth: "per month",
    pYear: "per year",
    disc: (p, d) => `${p}% off until ${d}`,
    myDisc: (p) => `🎁 A special ${p}% off for your account`,
    noPrice: "The price will be announced soon.",
    trialLeft: (n) => `Free trial: ${n} day${n === 1 ? "" : "s"} left`,
    paidTill: (d) => `Subscribed until ${d}`,
    guestNote: "You are playing as a guest with a few animals.",
    openAll: "Open all the animals",
    acctAs: "Google account:",
    who: "Who is playing?",
    players: "Saved players",
    enter: "Enter",
    newp: "New player",
    guest: "Play as guest",
    del: "Delete",
    cancel: "Cancel",
    save: "Save",
    pname: "Player name",
    pick: "Pick your picture",
    noPlayers: "No players yet. Make a new player or play as a guest.",
    guestName: "Guest",
    delAsk: (n) => `Delete “${n}” and all their results? This can't be undone.`,
    facts: "Facts",
    games: "Games",
    home: "Home",
    exit: "Exit",
    exitAsk: "Do you want to leave the game?",
    yes: "Yes",
    no: "No",
    bye: "Thanks for playing with us! Goodbye.",
    byeHint: "You can close this page now.",
    backGame: "Back to the game",
    settings: "Settings",
    stats: "My results",
    switchp: "Change player",
    lang: "العربية",
    factsT: "Animal Facts",
    gamesT: "Animal Games",
    search: "Find an animal",
    allHab: "All habitats",
    count: (n) => `${n} animals`,
    habitat: "Lives in",
    listen: "Hear its sound",
    readFact: "Read it to me",
    video: "Watch it make its sound",
    prev: "Previous",
    next: "Next",
    backCat: "All animals",
    noSound: "We have no recording of this animal",
    silent: "This animal makes no sound we can hear",
    gChess: "Wadi Chess",
    gMatch: "Match the Sound",
    gMatchN: "Match the Name",
    gPuzzle: "Animal Puzzle",
    secSounds: "Sound games",
    secNames: "Names and reading",
    secThink: "Memory and thinking",
    secAction: "Action and skill",
    roundUp: (i, n) => `Well done! ${i} of ${n}`,
    cheers: ["You are a star!", "Great job!", "Excellent!", "Keep going!", "Brilliant!"],
    simonUp: (n) => `Level ${n}!`,
    catchFaster: "Well done! They get faster!",
    gSpell: "Spell My Name",
    spellIntro: "Put the letters in order to spell the animal name. Tap a letter to drop it into a box.",
    spellAgain: "Some letters are in the wrong place; try again.",
    spellDone: (n, m) => `You spelled ${n} names${m ? ` with ${m} mistakes` : " with no mistakes"}`,
    helpSpell: "Look at the animal and hear its name, then tap the letters in order to spell it in the boxes. Tap a box to take a letter back.",
    gReveal: "Who Is Hiding?",
    revealIntro: "The picture uncovers bit by bit. Name the animal early for more stars!",
    revealNo: "Not that one! Wait for more of the picture.",
    revealDone: (s, m) => `You collected ${s} of ${m} stars`,
    hearName: "Hear the name",
    helpReveal: "An animal hides behind coloured squares, and every moment a square disappears. When you know it, tap its name. The earlier you know, the more stars. Tap the speaker to hear a name.",
    gOdd: "Odd One Out",
    oddIntro: "One animal does not live where the others live. Find it!",
    oddNo: (n, h) => `The ${n.toLowerCase()} lives in ${h} like the others. Look again.`,
    oddWhy: (n, h, o) => `Right! The ${n.toLowerCase()} lives in ${h}; the others live in ${o}.`,
    helpOdd: "Look closely: all the animals live in the same kind of place but one. Tap the odd one out.",
    gSimon: "Repeat the Sounds",
    simonStart: "Start",
    simonIntro: "Tap Start, listen to the animals in order, then tap them in the same order.",
    simonListen: "Listen carefully…",
    simonYour: "Your turn! Tap in the same order.",
    simonGood: "Well done! One more sound.",
    simonOops: "Oops! Listen again.",
    simonLevel: (n) => `Level ${n}`,
    simonDone: (n) => `You reached level ${n}`,
    helpSimon: "The animals call one after another. Remember the order and tap them in the same order. Each time one more sound is added. You have two tries.",
    gCount: "Count the Animals",
    countQ: (n) => `How many ${n.toLowerCase()}s?`,
    countIntro: "Count the animals and tap the right number.",
    countNo: "No, count again slowly.",
    countYes: (k, n) => `Right! There are ${k}.`,
    helpCount: "Count only the animal in the question. Tap each one to give it a number, then tap the right number below.",
    gTF: "True or False",
    tfYes: "True",
    tfNo: "False",
    tfIntro: "Read the sentence: true or false?",
    tfRight: "Well done! That is right.",
    tfWasTrue: "The sentence was true.",
    tfWasFalse: "The sentence was false.",
    tfHome: (n, h) => `The ${n.toLowerCase()} lives in ${h}.`,
    tfSound: (n) => `This is the sound of the ${n.toLowerCase()}.`,
    tfPic: (n) => `This is a picture of the ${n.toLowerCase()}.`,
    tfDone: (k, n) => `You got ${k} of ${n} right`,
    next: "Next",
    helpTF: "A sentence about an animal: where it lives, its sound or its picture. Tap True if it is right and False if not. After each one you learn a new fact.",
    gHomes: "Animal Homes",
    gCatch: "Catch the Animal",
    catchWanted: "Wanted!",
    catchThis: "Catch the",
    catchBySound: "Listen, and catch the animal that makes this sound as soon as it pops up!",
    catchNo: (n) => `That is the ${n.toLowerCase()}! Wait for the wanted animal.`,
    catchScore: (g, m) => `You caught ${g} animals${m ? ` with ${m} mistakes` : " with no mistakes"}`,
    helpCatch: "Animals pop up from behind the bushes and hide again quickly. Look at the Wanted sign and catch that animal by tapping it as soon as it pops up. Catch 10 to win!",
    helpCatchHard: "Animals pop up from behind the bushes and hide again quickly. Listen to the sound and tap the animal that makes it as soon as it pops up. Tap the ear to hear it again. Catch 10 to win!",
    homesIntro: "Drag each animal to the place where it lives.",
    homesFirst: "Choose an animal below first.",
    homesWhere: (n) => `Where does the ${n.toLowerCase()} live? Drag it home or tap the place.`,
    homesNo: (n, h) => `No, the ${n.toLowerCase()} does not live in ${h}. Try another place.`,
    homesHear: "Hear the place",
    helpHomes: "At the top are places: a farm, the ocean, the desert and more; at the bottom are animals. Drag each animal with your finger to the place where it lives, or tap the animal and then the place. Tap the ear next to a place to hear it.",
    pzChoose: "Choose the number of pieces",
    pzPieces: "pieces",
    pzAge: ["age 3+", "age 4+", "age 6+", "age 8+", "age 10+"],
    pzIntro: "Choose the number of pieces that suits your age.",
    pzDrag: "Drag each piece to its place in the picture.",
    pzGood: "Well done!",
    pzGhost: "Show the picture",
    pzNext: "Another picture",
    pzLevel: "Number of pieces",
    pzTime: (s) => `Done in ${s >= 60 ? Math.floor(s / 60) + " min " : ""}${s % 60} s`,
    helpPuzzle: "An animal picture is cut into pieces. Drag each piece with your finger or the mouse to its place in the frame; near the right place it clicks in by itself. Need help? Tap the bulb to see the picture faintly in the frame.",
    matchIntroN: "Tap a name to hear it, then tap the picture of that animal.",
    matchNowN: "Where is this animal? Tap its picture.",
    matchFirstN: "Choose a name first, in the row below.",
    helpMatchN: "Pictures of animals are at the top and their names, mixed up, at the bottom. Tap a name to hear it, then tap the picture of that animal. If you are right, a coloured line joins them. Match every name to win!",
    matchIntro: "Tap a sound to hear it, then tap the animal that makes it.",
    matchNow: "Who makes this sound? Tap its picture.",
    matchFirst: "Listen to a sound first, in the row below.",
    matchSound: (k) => `Sound ${k}`,
    helpMatch: "Pictures of animals are at the top and sounds at the bottom. Tap a sound to hear it, then tap the animal that makes it. If you are right, a coloured line joins them. Match every sound to win!",
    gMemory: "Memory Game",
    gSounds: "Sound Game",
    gNames: "Name Game",
    xMemory: "Memory X-O",
    xSounds: "Sound X-O",
    xNames: "Name X-O",
    easy: "9 pictures",
    hard: "16 pictures",
    size: "Board size",
    newGame: "New game",
    again: "Again",
    hint: "Help",
    repeat: "Repeat",
    gamesMenu: "Games",
    readyBtn: "Ready",
    help: "How to play",
    clickName: (n) => `Click on the <b>${n}</b>`,
    clickSound: "Listen, then click the animal that makes the sound",
    memStudy: "Remember where each picture is, then press “Ready”",
    memWhere: (n) => `Where was the <b>${n}</b>?`,
    right: ["Well done!", "Great!", "Excellent!", "Wonderful!", "Yay!", "Right!"],
    wrong: "Try again",
    done: "You finished the game!",
    tries: (t, n) => `You found ${n} animals in ${t} tries`,
    xoTurn: (p) => `${p}'s turn`,
    xoWin: (p) => `${p} wins!`,
    xoDraw: "It’s a draw!",
    xoLost: (p) => `Wrong! Now it’s ${p}'s turn`,
    xoPickCell: "Pick the square where you want your mark",
    xoAnswer: "Answer correctly to place your mark",
    xoWhatName: "What is this animal called?",
    xoWhichSound: "Which sound does this animal make? Listen and choose",
    xoWhoWasHere: "Which animal was in this square?",
    xoThisOne: "This one",
    xoOther: "Pick another square",
    congrats: "Well done!",
    friend: "My friend",
    score: "Score",
    helpNames: "We say an animal’s name and you click its picture. Every animal you find gets a red frame.",
    helpSounds: "You hear an animal sound. Click the animal that makes it. “Repeat” plays the sound again.",
    helpMemory: "Look closely and remember where each picture is, then press “Ready”. The pictures get covered and we ask where each animal was.",
    helpXO: "Two players on one device: ✕ and ○. On your turn, pick the square you want and answer a question about its animal. Get it right and your mark goes there; get it wrong and the square stays empty and the turn passes. Three marks in a row wins.",
    setT: "Settings",
    voice: "Narrator voice",
    vBoy: "Boy",
    vGirl: "Girl",
    vMan: "Man",
    vWoman: "Woman",
    test: "Try",
    vVoice: "Narration",
    vAnimal: "Animal sounds",
    vFx: "Effects",
    vMusic: "Background volume",
    bgT: "Background sound",
    bgNature: "Nature sounds",
    bgMusic: "Music",
    bgOff: "Off",
    ttsNote: "Until the recordings are added, the game uses the device voice.",
    credits: "Photo and sound credits",
    version: "Version",
    checkUpd: "Check for update",
    upToDate: "You have the latest version",
    statsT: "Player results",
    game: "Game",
    played: "Played",
    best: "Best",
    discovered: "Animals discovered",
    totalStars: "All stars",
    update: "A new version of the game is ready",
    updateBtn: "Update now",
    offline: "The game is ready to play offline",
    install: "Install the game on your device",
    installBtn: "Install",
    say: {
      welcome: "Hello, hello! I am your friend in Wadi. Let us meet the animals and play together",
      choose: "Shall we look at the animals and hear their stories, or shall we play?",
      factsIntro: "Pick any animal, and I will tell you all about it",
      gamesIntro: "We have lots of fun games! Pick the one you like",
      namesPrompt: "Can you find the",
      soundsPrompt: "Listen carefully... who makes this sound?",
      memStudy: "Look carefully and remember where each animal is. When you are ready, press Ready",
      memPrompt: "Do you remember where we saw the",
      right1: "Well done!",
      right2: "Great!",
      right3: "Excellent! You are so clever",
      right4: "Wonderful! That is right",
      right5: "Yay! What a lovely answer",
      right6: "That is right! On to the next one",
      wrong: "No, not that one... try again",
      wrong2: "So close! Have another go",
      wrong3: "Never mind, think a little and try again",
      done: "Well done! You finished the whole game!",
      done2: "Hooray! You are a champion, you finished the game",
      done3: "Super job! Shall we play again?",
      xoTurnX: "Your turn, X",
      xoTurnO: "Your turn, O",
      xoWinX: "Hooray! X wins! Well done",
      xoWinO: "Hooray! O wins! Well done",
      xoDraw: "It's a draw! You are both very good",
      xoLost: "Oops! Not that one... now it is your friend’s turn",
      xoLost2: "Oh no, now it is your friend’s turn",
      xoPickCell: "Pick the square where you want your mark",
      xoWhatName: "Tell me, what is this animal called?",
      xoWhichSound: "Listen to the sounds. Which one does this animal make?",
      xoWhoWasHere: "Do you remember which animal was in this square?",
      newPlayer: "Welcome! Type your name and pick a picture you like",
      voiceTest: "I will be with you on the journey",
      chessIntro: "Pick your army, then move your pieces to trap the other king",
      matchIntro: "Tap a sound to hear it, then tap the animal that makes it",
      matchNIntro: "Tap a name to hear it, then tap the picture of that animal",
      puzzleIntro: "Drag each piece to its place until the picture is complete",
      homesIntro: "Put each animal in the place where it lives",
      catchIntro: "Watch the animals pop up, and quickly tap the one I ask for",
      spellIntro: "Put the letters in order to spell the animal’s name",
      revealIntro: "The picture appears bit by bit. Guess the animal early to win more stars!",
      oddIntro: "One animal does not live where the others live. Can you find it?",
      simonIntro: "Listen to the animals in order, then tap them in the same order",
      countIntro: "Count the animals, then tap the right number",
      tfIntro: "Read the sentence. Is it true or false?",
      level1: "Well done! On to the next level",
      level2: "Amazing! You are getting better and better",
      level3: "Excellent! Keep going, champion",
      simonYour: "Your turn! Tap the animals in the same order",
      simonOops: "Oops! Listen once more",
      catchFaster: "Well done! Now the animals get faster",
      chessWin: "Hooray! You trapped the king and won!",
      chessLose: "Never mind! Play again, and you will win"
    }
  }
};
;
window.WAQF = (() => {
  const M = "ً-ْٰ", SH = "ّ", SK = "ْ", FT = "َ", TF = "ً";
  const word = new RegExp(`([\\u0621-\\u064A${M}]+)([»"')]*)(?=[،.!؟?:؛])`, "g"), split = new RegExp(`^(.*?)([\\u0621-\\u064A])([${M}]*)$`), endMarks = new RegExp(`[${M}]*$`);
  function one(w) {
    const t = w.match(split);
    if (!t) return w;
    const [, pre, L, mk] = t;
    if ((L === "ا" || L === "ى") && !mk) {
      if (pre.includes(TF) && endMarks.exec(pre)[0].includes(TF)) return pre.replace(endMarks, (m) => m.replace(TF, FT)) + L;
      return w;
    }
    if (L === "ا" && mk === TF) return pre.replace(endMarks, (m) => m.includes(SH) ? SH + FT : FT) + L;
    if ("وي".includes(L) && !mk) return w;
    return pre + L + (mk.includes(SH) ? SH : "") + SK;
  }
  return (s) => typeof s === "string" ? s.replace(word, (m, w, q) => one(w) + q) : s;
})();
;
window.ACCT = (() => {
  "use strict";
  const SB = "https://uakmtakkctlkjvuityug.supabase.co";
  const KEY = "sb_publishable_qHWTZdtAJgTlYMmYuGq2mA_6nE8nX-J";
  const SK = "wadi.auth", CK = "wadi.acct", PK = "wadi.price";
  const get = (k) => {
    try {
      return JSON.parse(localStorage.getItem(k));
    } catch (e) {
      return null;
    }
  };
  const put = (k, v) => {
    try {
      v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {
    }
  };
  const H = (t) => ({ apikey: KEY, Authorization: "Bearer " + (t || KEY), "Content-Type": "application/json" });
  let ses = get(SK), lastErr = "";
  (() => {
    const h = new URLSearchParams(location.hash.slice(1));
    if (h.get("access_token")) {
      ses = { at: h.get("access_token"), rt: h.get("refresh_token"), exp: Date.now() + (+h.get("expires_in") || 3600) * 1e3 };
      put(SK, ses);
      put(CK, null);
    } else if (h.get("error")) lastErr = h.get("error_description") || h.get("error");
    if (h.get("access_token") || h.get("error")) history.replaceState(null, "", location.pathname + location.search);
  })();
  async function token() {
    if (!ses) return null;
    if (Date.now() < ses.exp - 6e4) return ses.at;
    const r = await fetch(SB + "/auth/v1/token?grant_type=refresh_token", { method: "POST", headers: H(), body: JSON.stringify({ refresh_token: ses.rt }) });
    if (!r.ok) {
      if (r.status >= 400 && r.status < 500) {
        ses = null;
        put(SK, null);
        put(CK, null);
        return null;
      }
      throw new Error("net");
    }
    const j = await r.json();
    ses = { at: j.access_token, rt: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1e3 };
    put(SK, ses);
    return ses.at;
  }
  function fromCache(c) {
    if (!c) return { state: "none" };
    const now = Date.now();
    const state = c.state === "blocked" ? "blocked" : c.paid_until && Date.parse(c.paid_until) > now ? "paid" : c.trial_ends_at && Date.parse(c.trial_ends_at) > now ? "trial" : "expired";
    return { ...c, state, offline: true };
  }
  async function status() {
    if (!ses) return { state: "none", error: lastErr };
    try {
      const t = await token();
      if (!t) return { state: "none" };
      const r = await fetch(SB + "/rest/v1/rpc/animals_status", { method: "POST", headers: H(t), body: "{}" });
      if (r.status === 401) {
        ses = null;
        put(SK, null);
        put(CK, null);
        return { state: "none" };
      }
      if (!r.ok) {
        const c = get(CK);
        return c ? fromCache(c) : { state: "none", error: (await r.json().catch(() => ({}))).message || String(r.status) };
      }
      const j = await r.json();
      put(CK, j);
      return j;
    } catch (e) {
      return fromCache(get(CK));
    }
  }
  async function pricing() {
    try {
      const r = await fetch(SB + "/rest/v1/animals_pricing?select=*", { headers: H() });
      if (r.ok) {
        const j = (await r.json())[0] || null;
        put(PK, j);
        return j;
      }
    } catch (e) {
    }
    return get(PK);
  }
  function signIn() {
    location.href = SB + "/auth/v1/authorize?provider=google&redirect_to=" + encodeURIComponent(location.origin + location.pathname);
  }
  function signOut() {
    const t = ses == null ? void 0 : ses.at;
    if (t) fetch(SB + "/auth/v1/logout", { method: "POST", headers: H(t) }).catch(() => {
    });
    ses = null;
    put(SK, null);
    put(CK, null);
  }
  const rpc = async (name, body = {}) => {
    const t = await token();
    if (!t) throw new Error("signin");
    const r = await fetch(SB + "/rest/v1/rpc/" + name, { method: "POST", headers: H(t), body: JSON.stringify(body) });
    const j = await r.json().catch(() => null);
    if (!r.ok) throw new Error((j == null ? void 0 : j.message) || String(r.status));
    return j;
  };
  const uid = (t) => {
    try {
      return JSON.parse(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).sub;
    } catch (e) {
      return null;
    }
  };
  async function shrink(file) {
    const bmp = await createImageBitmap(file).catch(() => null);
    if (!bmp) return file;
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise((r) => c.toBlob((b) => r(b || file), "image/jpeg", 0.82));
  }
  async function sendMessage(body, plan, file) {
    let path = null;
    if (file) {
      const t = await token();
      if (!t) throw new Error("signin");
      const blob = await shrink(file);
      path = `${uid(t)}/${Date.now()}.jpg`;
      const r = await fetch(`${SB}/storage/v1/object/animals-receipts/${path}`, { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + t, "Content-Type": "image/jpeg" }, body: blob });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || "upload " + r.status);
    }
    return rpc("animals_send_message", { p_body: body, p_plan: plan, p_receipt: path });
  }
  const myMessages = () => rpc("animals_my_messages");
  return { status, pricing, signIn, signOut, signedIn: () => !!ses, sendMessage, myMessages };
})();
;
(() => {
  "use strict";
  const D = window.WADI, S = window.STR, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $("#app");
  let ALL = D.animals, SOUNDED = ALL.filter((a) => a.snd);
  const BY = Object.fromEntries(D.animals.map((a) => [a.id, a]));
  const FREE = /* @__PURE__ */ new Set(["horse", "cow", "sheep", "goat", "donkey", "pig", "rooster", "llama", "buffalo", "cat", "dog", "lion"]);
  let full = true, acct = { state: "none" };
  function setAccess(on2) {
    full = on2;
    ALL = on2 ? D.animals : D.animals.filter((a) => FREE.has(a.id));
    SOUNDED = ALL.filter((a) => a.snd);
  }
  const shuffle = (l, n = l.length) => {
    const o = [...l];
    for (let i = o.length - 1; i > 0; i--) {
      const j = Math.random() * (i + 1) | 0;
      [o[i], o[j]] = [o[j], o[i]];
    }
    return o.slice(0, n);
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const img = (id) => `media/img/${id}.jpg?v=${D.mv[id] || 1}`;
  const face = (id) => D.animals.some((a) => a.id === id && a.face) ? `media/face/${id}.jpg?v=${D.mv[id] || 1}` : img(id);
  const KEY = "wadi.v1";
  const store = { load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch (e) {
      return {};
    }
  }, save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
    } catch (e) {
    }
  } };
  const db = Object.assign({ players: [], current: null, device: { lang: "ar", voice: "girl" } }, store.load());
  const defSettings = () => ({ lang: db.device.lang || "ar", voice: db.device.voice || "girl", vol: { voice: 0.9, animal: 0.9, fx: 0.6, music: 0.25 }, bg: db.device.bg || "nature" });
  let guest = null;
  const me = () => guest || db.players.find((p) => p.id === db.current) || null;
  const set = () => {
    var _a;
    return ((_a = me()) == null ? void 0 : _a.settings) || defSettings();
  };
  const L = () => S[set().lang];
  function persist() {
    var _a;
    store.save();
    if ((_a = navigator.storage) == null ? void 0 : _a.persist) navigator.storage.persist().catch(() => {
    });
  }
  function newPlayer(name, avatar) {
    const p = { id: "p" + Date.now().toString(36), name, avatar, created: Date.now(), settings: defSettings(), seen: [], games: {} };
    db.players.push(p);
    db.current = p.id;
    persist();
    return p;
  }
  function record(game, stars, extra) {
    var _a, _b;
    const p = me();
    if (!p) return;
    const g = (_b = (_a = p.games)[game]) != null ? _b : _a[game] = { played: 0, best: 0, stars: 0 };
    g.played++;
    g.best = Math.max(g.best, stars);
    g.stars += stars;
    Object.assign(g, extra || {});
    if (!guest) persist();
  }
  let AC = null, musicGain = null, musicOn = false, musicTimer = 0;
  function ac() {
    if (!AC) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (C) AC = new C();
    }
    if (AC && AC.state === "suspended") AC.resume();
    return AC;
  }
  function blip(f, d = 0.08, type = "square", v = 1, at = 0, slide = 0) {
    const a = ac();
    if (!a) return;
    const vol = set().vol.fx * v * 0.18;
    if (!vol) return;
    const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(1e-4, t + d);
    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + d + 0.02);
  }
  const fx = {
    click: () => blip(1400, 0.03, "square", 0.6),
    good: () => {
      [784, 988, 1319].forEach((f, i) => blip(f, 0.12, "triangle", 1, i * 0.07));
    },
    bad: () => blip(180, 0.22, "sawtooth", 0.9, 0, 110),
    win: () => {
      [523, 659, 784, 1047, 784, 1047].forEach((f, i) => blip(f, 0.16, "square", 0.8, i * 0.11));
    },
    open: () => {
      blip(660, 0.05, "triangle");
      blip(990, 0.07, "triangle", 1, 0.05);
    },
    // a short victory fanfare: ta-ta-ta-taaa, then a rising run
    fanfare: () => {
      [[523, 0, 0.12], [523, 0.13, 0.12], [523, 0.26, 0.12], [659, 0.39, 0.45], [587, 0.9, 0.14], [659, 1.05, 0.14], [784, 1.2, 0.6]].forEach(([f, at, d]) => blip(f, d, "square", 0.9, at));
      [262, 330, 392].forEach((f, i) => blip(f, 0.5, "triangle", 0.7, 0.39 + i * 0.02));
      [392, 494, 587].forEach((f) => blip(f, 0.7, "triangle", 0.7, 1.2));
    }
  };
  const SONG = [[67, 72, 76, 72], [69, 72, 77, 72], [67, 71, 74, 71], [67, 72, 76, 79], [76, 74, 72, 74], [77, 76, 74, 72], [71, 74, 79, 74], [72, 76, 72, 0]];
  const midiF = (m) => 440 * Math.pow(2, (m - 69) / 12);
  function startMusic() {
    const a = ac();
    if (!a || musicOn) return;
    musicOn = true;
    musicGain = a.createGain();
    musicGain.gain.value = set().vol.music * 0.35;
    musicGain.connect(a.destination);
    let step = 0, next = a.currentTime + 0.1;
    const beat = 0.32;
    const tick = () => {
      if (!musicOn) return;
      while (next < a.currentTime + 0.6) {
        const bar2 = SONG[(step >> 2) % SONG.length], n = bar2[step & 3];
        if (n) {
          const o = a.createOscillator(), g = a.createGain();
          o.type = "triangle";
          o.frequency.value = midiF(n);
          g.gain.setValueAtTime(1e-4, next);
          g.gain.exponentialRampToValueAtTime(0.5, next + 0.01);
          g.gain.exponentialRampToValueAtTime(1e-4, next + beat * 0.95);
          o.connect(g).connect(musicGain);
          o.start(next);
          o.stop(next + beat);
        }
        if ((step & 3) === 0) {
          const o = a.createOscillator(), g = a.createGain();
          o.type = "sine";
          o.frequency.value = midiF(bar2[0] - 24);
          g.gain.setValueAtTime(0.35, next);
          g.gain.exponentialRampToValueAtTime(1e-4, next + beat * 3.6);
          o.connect(g).connect(musicGain);
          o.start(next);
          o.stop(next + beat * 3.8);
        }
        step++;
        next += beat;
      }
      musicTimer = setTimeout(tick, 120);
    };
    tick();
  }
  function stopMusic() {
    musicOn = false;
    clearTimeout(musicTimer);
    if (musicGain) {
      musicGain.disconnect();
      musicGain = null;
    }
  }
  const bgMode = () => set().bg || "nature";
  function syncMusic() {
    const s = set(), go = s.vol.music > 0 && !document.hidden, m = bgMode();
    if (go && m === "music") startMusic();
    else stopMusic();
    if (go && m === "nature") startAmb();
    else stopAmb();
    if (musicGain) musicGain.gain.value = s.vol.music * 0.35;
    if (ambGain) ambGain.gain.value = s.vol.music * AMB_K;
  }
  const HAB_SCENE = { farm: "farm", home: "garden", garden: "garden", forest: "forest", jungle: "jungle", savanna: "savanna", desert: "desert", polar: "polar", ocean: "ocean", water: "water" };
  const AMB_K = 1.4, ambUrl = (s) => {
    var _a;
    return `media/amb/${s}.mp3?v=${((_a = D.av) == null ? void 0 : _a[s]) || 1}`;
  }, ambBufs = {};
  let ambScene = "mix", ambNow = null, ambGain = null;
  const ambBuf = (s) => ambBufs[s] || (ambBufs[s] = fetch(ambUrl(s)).then((r) => r.arrayBuffer()).then((b) => AC.decodeAudioData(b)).catch(() => {
    ambBufs[s] = null;
    return null;
  }));
  async function startAmb() {
    var _a;
    const a = ac();
    if (!a || !((_a = D.av) == null ? void 0 : _a[ambScene])) return;
    if (!ambGain) {
      ambGain = a.createGain();
      ambGain.gain.value = set().vol.music * AMB_K;
      ambGain.connect(a.destination);
    }
    const want = ambScene;
    if ((ambNow == null ? void 0 : ambNow.scene) === want) return;
    const buf = await ambBuf(want);
    if (!buf || !ambGain || want !== ambScene || (ambNow == null ? void 0 : ambNow.scene) === want) return;
    const src = a.createBufferSource(), g = a.createGain();
    src.buffer = buf;
    src.loop = true;
    g.gain.setValueAtTime(0, a.currentTime);
    g.gain.linearRampToValueAtTime(1, a.currentTime + 1.5);
    src.connect(g).connect(ambGain);
    src.start(0, Math.random() * buf.duration);
    const old = ambNow;
    ambNow = { scene: want, src, g };
    if (old) {
      old.g.gain.setTargetAtTime(0, a.currentTime, 0.4);
      setTimeout(() => {
        try {
          old.src.stop();
        } catch (e) {
        }
      }, 2500);
    }
  }
  function stopAmb() {
    if (ambNow) {
      try {
        ambNow.src.stop();
      } catch (e) {
      }
      ambNow = null;
    }
    if (ambGain) {
      ambGain.disconnect();
      ambGain = null;
    }
  }
  function setScene(sc) {
    ambScene = sc;
    if (!sc && ambNow && AC) {
      const old = ambNow;
      ambNow = null;
      old.g.gain.setTargetAtTime(0, AC.currentTime, 0.3);
      setTimeout(() => {
        try {
          old.src.stop();
        } catch (e) {
        }
      }, 2e3);
    }
    if (ambGain && sc) startAmb();
  }
  const BG_ICON = { nature: "leaf", music: "note", off: "mute" }, bgTip = () => {
    const t = L(), m = bgMode();
    return `${t.bgT}: ${t["bg" + m[0].toUpperCase() + m.slice(1)]}`;
  };
  function cycleBg() {
    const s = set(), m = bgMode();
    s.bg = m === "nature" ? "music" : m === "music" ? "off" : "nature";
    db.device.bg = s.bg;
    if (!guest) persist();
    syncMusic();
    const b = $("#tBg");
    if (b) {
      b.innerHTML = I[BG_ICON[s.bg]];
      b.dataset.tip = bgTip();
      b.setAttribute("aria-label", bgTip());
    }
  }
  let animalAudio = null, videoEl = null;
  function stopAnimal() {
    if (animalAudio) {
      animalAudio.pause();
      animalAudio = null;
      hushAmb(false);
    }
  }
  function playAnimal(a) {
    stopAnimal();
    stopTalk();
    if (!a.snd) return Promise.resolve();
    const au = new Audio(`media/snd/${a.id}.mp3?v=${D.mv[a.id] || 1}`);
    au.volume = set().vol.animal;
    animalAudio = au;
    hushAmb(true);
    return new Promise((r) => {
      const end = () => {
        if (animalAudio === au) hushAmb(false);
        r();
      };
      au.onended = au.onerror = end;
      au.play().catch(end);
    });
  }
  let hush = false;
  function hushAmb(on2) {
    hush = on2;
    duckMusic(on2);
  }
  function duckMusic(on2) {
    if (!AC) return;
    const v = set().vol.music;
    if (musicGain) musicGain.gain.setTargetAtTime(on2 ? v * 0.08 : v * 0.35, AC.currentTime, 0.1);
    if (ambGain) ambGain.gain.setTargetAtTime(hush ? 0 : on2 ? v * AMB_K * 0.35 : v * AMB_K, AC.currentTime, hush ? 0.08 : 0.25);
  }
  let talkId = 0, talkAudio = null;
  function stopTalk() {
    talkId++;
    if (talkAudio) {
      talkAudio.pause();
      talkAudio = null;
    }
    try {
      speechSynthesis.cancel();
    } catch (e) {
    }
  }
  const hasRec = (voice, lang, key) => {
    var _a, _b, _c;
    return !!((_c = (_b = (_a = D.voices) == null ? void 0 : _a[voice]) == null ? void 0 : _b[lang]) == null ? void 0 : _c.includes(key));
  };
  const recVoice = (voice, lang, key) => [voice, "girl", ...Object.keys(D.voices || {})].find((v) => hasRec(v, lang, key));
  function ttsVoice(lang, kind) {
    var _a;
    const vs = (((_a = window.speechSynthesis) == null ? void 0 : _a.getVoices()) || []).filter((v) => v.lang.toLowerCase().startsWith(lang));
    if (!vs.length) return null;
    const fem = /female|woman|zira|hoda|salma|zariyah|samantha|karen|victoria|susan|hazel|amira|laila|mariam|aria|jenny|sara|fiona|moira|tessa|amina|noura/i, male = /\bmale|david|mark|naayf|hamed|shakir|daniel|alex|fred|george|james|tarik|maged|guy|ryan|bassel|omar/i;
    const want = kind === "man" || kind === "boy" ? male : fem;
    const eg = vs.filter((v) => /eg/i.test(v.lang)), nat = (v) => /natural|online|neural/i.test(v.name) && want.test(v.name);
    return eg.find(nat) || vs.find(nat) || eg.find((v) => want.test(v.name)) || vs.find((v) => want.test(v.name)) || eg[0] || vs[0];
  }
  function sayPiece(p, my) {
    const s = { ...set(), voice: "girl" }, lang = s.lang, vol = s.vol.voice;
    if (!vol) return Promise.resolve();
    const rv = p.key && recVoice(s.voice, lang, p.key);
    if (rv) return new Promise((r) => {
      const au = new Audio(`voices/${rv}/${lang}/${p.key}.mp3?v=${D.vv || 1}`);
      au.volume = vol;
      talkAudio = au;
      au.onended = au.onerror = r;
      au.play().catch(r);
    });
    if (!window.speechSynthesis || !p.text) return Promise.resolve();
    return new Promise((r) => {
      const u = new SpeechSynthesisUtterance(p.text.replace(/<[^>]+>/g, ""));
      u.lang = lang === "ar" ? "ar-EG" : "en-US";
      const v = ttsVoice(lang, s.voice);
      if (v) u.voice = v;
      u.pitch = { boy: 1.45, girl: 1.7, man: 0.85, woman: 1.1 }[s.voice];
      u.rate = s.voice === "boy" || s.voice === "girl" ? 1.05 : 0.98;
      u.volume = vol;
      u.onend = u.onerror = r;
      setTimeout(r, 9e3);
      if (my === talkId) speechSynthesis.speak(u);
    });
  }
  let pendingIntro = null;
  async function say(...parts) {
    if (pendingIntro) {
      const k = pendingIntro;
      pendingIntro = null;
      if (L().say[k]) parts.unshift(line(k));
    }
    stopTalk();
    const my = talkId;
    duckMusic(true);
    for (const p of parts) {
      if (my !== talkId) return;
      await sayPiece(p, my);
    }
    if (my === talkId) duckMusic(false);
  }
  const wq = (s) => D.waqf && set().lang === "ar" && window.WAQF ? WAQF(s) : s;
  const line = (k) => ({ key: k, text: wq(L().say[k]) });
  const nameLine = (a) => ({ key: "animal." + a.id, text: set().lang === "ar" ? a.sar || a.ar : a.en });
  const factLine = (a) => ({ key: "fact." + a.id, text: wq(a["f" + set().lang]) });
  const anyLine = (k) => {
    const ks = Object.keys(L().say).filter((x) => x === k || x.startsWith(k) && /^\d+$/.test(x.slice(k.length)));
    return line(ks[Math.random() * ks.length | 0]);
  };
  const cheer = () => anyLine("right");
  const lineH = (parts) => parts.map((p) => {
    var _a;
    return ((_a = p.key) == null ? void 0 : _a.startsWith("animal.")) ? `<b>${esc(p.text)}</b>` : esc(p.text);
  }).join(" ");
  const talk = (pre, ...parts) => {
    status((pre || "") + lineH(parts));
    return say(...parts);
  };
  const P = { stroke: "#1c3f18", "stroke-width": 2.4, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" };
  const svg = (body, extra = "") => `<svg viewBox="0 0 32 32" aria-hidden="true" ${extra}><g stroke="${P.stroke}" stroke-width="${P["stroke-width"]}" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
  const I = {
    leaf: svg('<path d="M7 25C6 13 13 7 26 6c0 13-6 20-19 19z"/><path d="M7 25c5-6 9-10 14-13"/>'),
    note: svg('<path d="M12 23V8l13-3v15"/><circle cx="9.5" cy="23" r="2.8"/><circle cx="22.5" cy="20" r="2.8"/>'),
    mute: svg('<path d="M5 13h5l6-5v16l-6-5H5z"/><path d="M21 12l7 8M28 12l-7 8"/>'),
    home: svg('<path d="M5 15 16 6l11 9"/><path d="M8 13v13h16V13"/><path d="M13 26v-7h6v7" fill="#f2c14e"/>'),
    back: svg('<path d="M20 7l-9 9 9 9"/>'),
    fwd: svg('<path d="M12 7l9 9-9 9"/>'),
    ear: svg('<path d="M10 13a7 7 0 1 1 13 4c-2 3-4 3-4 6a3 3 0 0 1-6 0"/><path d="M14 13a3 3 0 0 1 5 1"/>'),
    speak: svg('<path d="M5 12h5l7-6v20l-7-6H5z" fill="#f2c14e"/><path d="M21 11c2 3 2 7 0 10M24 8c4 5 4 11 0 16"/>'),
    play: svg('<path d="M11 7v18l15-9z" fill="#f2c14e"/>'),
    film: svg('<rect x="4" y="8" width="24" height="16" rx="2"/><path d="M14 12v8l6-4z" fill="#f2c14e"/>'),
    renew: svg('<path d="M25 11a10 10 0 1 0 1 8"/><path d="M26 5v7h-7"/>'),
    help: svg('<circle cx="16" cy="16" r="11"/><path d="M12.5 12.5a3.5 3.5 0 1 1 5 3c-1.2.7-1.5 1.4-1.5 2.5"/><circle cx="16" cy="22.5" r=".8" fill="#1c3f18"/>'),
    bulb: svg('<path d="M11 19a7 7 0 1 1 10 0c-1 1-1.5 2-1.5 3h-7c0-1-.5-2-1.5-3z" fill="#f2c14e"/><path d="M13 26h6"/>'),
    grid: svg('<rect x="5" y="5" width="9" height="9"/><rect x="18" y="5" width="9" height="9"/><rect x="5" y="18" width="9" height="9"/><rect x="18" y="18" width="9" height="9" fill="#f2c14e"/>'),
    book: svg('<path d="M5 7c4-1 8 0 11 2 3-2 7-3 11-2v18c-4-1-8 0-11 2-3-2-7-3-11-2z"/><path d="M16 9v18"/>'),
    gear: svg('<circle cx="16" cy="16" r="4" fill="#f2c14e"/><path d="M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M7.5 24.5l2.8-2.8M21.7 10.3l2.8-2.8"/>'),
    exit: svg('<path d="M7 4h13v24H7z" fill="#b5651d"/><path d="M7 4l9 3v24l-9-3z" fill="#7a3f12"/><circle cx="13.5" cy="17" r="1.3" fill="#f2c14e"/><path d="M22 16h8M27 12l4 4-4 4" stroke="#c0392b"/>'),
    user: svg('<circle cx="16" cy="11" r="5"/><path d="M6 27c1-6 5-9 10-9s9 3 10 9"/>'),
    star: svg('<path d="M16 4l3.6 7.6 8.4 1-6.2 5.8 1.6 8.3L16 22.6 8.6 26.7l1.6-8.3L4 12.6l8.4-1z" fill="#f2c14e"/>'),
    starOff: svg('<path d="M16 4l3.6 7.6 8.4 1-6.2 5.8 1.6 8.3L16 22.6 8.6 26.7l1.6-8.3L4 12.6l8.4-1z" fill="#e6dcc2"/>'),
    light: svg('<rect x="11" y="3" width="10" height="26" rx="4"/><circle cx="16" cy="9" r="2.5" fill="#d8342c"/><circle cx="16" cy="16" r="2.5" fill="#f2c14e"/><circle cx="16" cy="23" r="2.5" fill="#2f8a3e"/>'),
    trophy: svg('<path d="M10 5h12v6a6 6 0 0 1-12 0z" fill="#f2c14e"/><path d="M10 7H6c0 4 2 6 4 6M22 7h4c0 4-2 6-4 6M16 17v5M11 27h10M13 22h6v5h-6z"/>'),
    globe: svg('<circle cx="16" cy="16" r="11"/><path d="M5 16h22M16 5c4 4 4 18 0 22M16 5c-4 4-4 18 0 22"/>'),
    boy: svg('<circle cx="16" cy="17" r="9" fill="#f6d2a8"/><path d="M8 14c1-6 15-7 16 0-4-2-12-2-16 0z" fill="#5a3a1a"/><circle cx="13" cy="17" r="1" fill="#3a2a1a"/><circle cx="19" cy="17" r="1" fill="#3a2a1a"/><path d="M13 21c2 1.5 4 1.5 6 0"/>'),
    girl: svg('<path d="M6 26c-1-9 1-19 10-19s11 10 10 19" fill="#7a3a1a"/><circle cx="16" cy="17" r="8" fill="#f6d2a8"/><path d="M8 15c2-5 14-6 16 0-5-3-11-3-16 0z" fill="#7a3a1a"/><circle cx="13" cy="17" r="1" fill="#3a2a1a"/><circle cx="19" cy="17" r="1" fill="#3a2a1a"/><path d="M13 21c2 1.5 4 1.5 6 0"/>'),
    man: svg('<circle cx="16" cy="15" r="9" fill="#e8bb8a"/><path d="M7 12c2-6 16-6 18 0-5-2-13-2-18 0z" fill="#2a1a10"/><path d="M9 19c2 7 12 7 14 0-2 2-12 2-14 0z" fill="#2a1a10"/><circle cx="13" cy="15" r="1" fill="#3a2a1a"/><circle cx="19" cy="15" r="1" fill="#3a2a1a"/>'),
    woman: svg('<path d="M6 27c0-10 2-20 10-20s10 10 10 20" fill="#1f5560"/><circle cx="16" cy="16" r="8" fill="#e8bb8a"/><circle cx="13" cy="16" r="1" fill="#3a2a1a"/><circle cx="19" cy="16" r="1" fill="#3a2a1a"/><path d="M13 20c2 1.5 4 1.5 6 0"/>'),
    x: '<svg class="xom" viewBox="0 0 32 32" aria-label="X"><path d="M8 8l16 16M24 8L8 24" stroke="#c0392b" stroke-width="5" stroke-linecap="round"/></svg>',
    o: '<svg class="xom" viewBox="0 0 32 32" aria-label="O"><circle cx="16" cy="16" r="9" fill="none" stroke="#1f6fb2" stroke-width="5"/></svg>'
  };
  let view = null;
  const cleanup = [];
  function frame({ plates, body, tools, status: status2, result, scene = "mix" }) {
    cleanup.splice(0).forEach((f) => f());
    stopAnimal();
    view = null;
    setScene(scene);
    const t = L();
    document.documentElement.lang = set().lang;
    document.documentElement.dir = t.dir;
    document.title = t.name;
    app.innerHTML = `<div class="win"><div class="inner">
    ${plates ? `<div class="plates">${plates.map((p, i) => `<div class="plate ${i ? "sub" : ""}">${p}</div>`).join("")}</div>` : ""}
    <div class="body" ${tools ? "" : 'style="grid-template-columns:1fr"'}><div class="board" id="board">${body}${result || ""}</div>${tools ? `<div class="tools" id="tools">${tools}</div>` : ""}</div>
    ${status2 !== void 0 ? `<div class="status" id="status" role="status" aria-live="polite">${status2}</div>` : ""}
  </div></div>`;
    on("#tBg", cycleBg);
  }
  const tb = (id, icon, tip, dis) => `<button class="tb" id="${id}" data-tip="${esc(tip)}" aria-label="${esc(tip)}" ${dis ? "disabled" : ""}>${I[icon]}</button>`;
  const on = (sel, fn) => {
    const e = $(sel);
    if (e) e.addEventListener("click", (ev) => {
      fx.click();
      fn(ev);
    });
  };
  const status = (h) => {
    const e = $("#status");
    if (e) e.innerHTML = h;
  };
  function homeTools() {
    return tb("tBg", BG_ICON[bgMode()], bgTip()) + tb("tHome", "home", L().home);
  }
  function exitGame(back) {
    var _a;
    const t = L();
    (_a = document.querySelector(".askbox")) == null ? void 0 : _a.remove();
    stopTalk();
    const o = document.createElement("div");
    o.className = "askbox";
    o.setAttribute("role", "dialog");
    o.setAttribute("aria-modal", "true");
    o.innerHTML = `<div class="dlg"><h3>${t.exit}</h3><div class="pad"><p style="margin:0;font-size:20px;text-align:center">${t.exitAsk}</p>
    <div class="row" style="justify-content:center"><button class="btn primary" id="exYes">${t.yes}</button><button class="btn" id="exNo">${t.no}</button></div></div></div>`;
    document.body.append(o);
    const close = () => o.remove();
    o.addEventListener("click", (e) => {
      if (e.target === o) close();
    });
    o.querySelector("#exNo").onclick = () => {
      fx.click();
      close();
    };
    o.querySelector("#exYes").onclick = () => {
      fx.click();
      close();
      stopTalk();
      stopAnimal();
      stopMusic();
      persist();
      location.href = new URL("/tv/", location.href).href;
      return;
      setTimeout(() => {
        frame({ plates: [t.name], body: `<div class="dlg" style="margin-top:8vh"><h3>${t.exit}</h3><div class="pad" style="text-align:center">
      <p style="font-size:24px;margin:6px 0">${t.bye}</p><p class="note" style="margin:0">${t.byeHint}</p>
      <div class="row" style="justify-content:center"><button class="btn primary" id="exBack">${t.backGame}</button></div></div></div>` });
        on("#exBack", () => {
          syncMusic();
          back();
        });
      }, 250);
    };
    o.querySelector("#exNo").focus();
  }
  function popFace(a, el) {
    if (!(a == null ? void 0 : a.face) || !el) return;
    const r = el.getBoundingClientRect(), s = Math.min(150, Math.max(90, r.width * 0.9)), o = document.createElement("img");
    o.className = "popface";
    o.alt = "";
    o.src = face(a.id);
    Object.assign(o.style, { width: s + "px", height: s + "px", left: r.left + r.width / 2 - s / 2 + "px", top: r.top + r.height / 2 - s / 2 + "px" });
    document.body.append(o);
    setTimeout(() => o.remove(), 1300);
  }
  function celebrate(title, sub) {
    var _a;
    (_a = document.querySelector(".party")) == null ? void 0 : _a.remove();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const o = document.createElement("div");
    o.className = "party";
    o.setAttribute("role", "status");
    o.innerHTML = `<canvas aria-hidden="true"></canvas><div class="cup"><div class="trophy" aria-hidden="true">🏆</div><div class="laughs" aria-hidden="true">${shuffle(D.animals.filter((a) => a.face), 3).map((a) => `<img src="${face(a.id)}" alt="">`).join("")}</div><h3>${title}</h3>${sub ? `<p>${sub}</p>` : ""}</div>`;
    document.body.append(o);
    fx.fanfare();
    const cv = o.querySelector("canvas"), g = cv.getContext("2d"), W = cv.width = innerWidth, H = cv.height = innerHeight;
    const COL = ["#e9c46a", "#e76f51", "#2a9d8f", "#f4a261", "#8ab17d", "#e63946", "#457b9d", "#ffffff"];
    const P2 = Array.from({ length: still ? 0 : 170 }, () => ({ x: Math.random() * W, y: -20 - Math.random() * H * 0.7, vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 3, r: 4 + Math.random() * 5, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3, c: COL[Math.random() * COL.length | 0] }));
    let raf = 0;
    const step = () => {
      g.clearRect(0, 0, W, H);
      for (const p of P2) {
        p.x += p.vx + Math.sin(p.a) * 0.6;
        p.y += p.vy;
        p.a += p.va;
        g.save();
        g.translate(p.x, p.y);
        g.rotate(p.a);
        g.fillStyle = p.c;
        g.fillRect(-p.r, -p.r / 2, p.r * 2, p.r * Math.abs(Math.cos(p.a)) + 1);
        g.restore();
      }
      raf = requestAnimationFrame(step);
    };
    if (P2.length) step();
    const close = () => {
      cancelAnimationFrame(raf);
      o.remove();
    };
    o.onclick = close;
    setTimeout(close, 5e3);
  }
  const MK = { mail: "mishkatapps@gmail.com", site: "https://mishkatapps.github.io/" };
  const brandH = () => `<a class="mkbrand" href="${MK.site}" target="_blank" rel="noopener"><img src="icons/mishkat.svg" alt=""><span><b>${L().brand}</b><small>${L().brandSub}</small></span></a>`;
  async function messageScreen(back) {
    const t = L();
    stopTalk();
    const backBtn = `<button class="btn" id="mBack">${t.back}</button>`;
    if (!acct.email) {
      frame({ plates: [t.name, t.msgT], body: `<div class="dlg acct"><h3>${t.msgT}</h3><div class="pad"><p style="margin:0;font-size:19px">${t.needSign}</p>
      <div class="row" style="justify-content:center"><button class="btn primary" id="gIn">${I.user} ${t.gIn}</button>${backBtn}</div>
      ${brandH()}</div></div>` });
      on("#gIn", ACCT.signIn);
      on("#mBack", back);
      return;
    }
    frame({ plates: [t.name, t.msgT], body: `<div class="dlg acct"><h3>${t.msgT}</h3><div class="pad">
    <p style="margin:0">${t.acctAs} <b dir="ltr">${esc(acct.email)}</b></p>
    <label class="field">${t.msgPlan}<select id="mPlan">${Array.from({ length: 12 }, (_, i) => `<option value="${S.ar.months(i + 1)}"${i + 1 === payN ? " selected" : ""}>${t.months(i + 1)}</option>`).join("")}<option value="">${t.msgOther}</option></select></label>
    <label class="field">${t.msgBody}<textarea id="mBody" rows="4" maxlength="2000" placeholder="${t.msgPh}"></textarea></label>
    <label class="field">${t.receipt}<input type="file" id="mFile" accept="image/*"></label><img id="mPrev" class="rprev" alt="" hidden>
    <div class="row" style="justify-content:center"><button class="btn primary" id="mSend">${t.send}</button>${backBtn}</div>
    <p id="mStat" class="note" style="margin:0;text-align:center" role="status"></p>
    <div id="mList"></div>${brandH()}</div></div>` });
    on("#mBack", back);
    $("#mFile").onchange = (e) => {
      const f = e.target.files[0], im = $("#mPrev");
      if (!f) {
        im.hidden = true;
        return;
      }
      if (!f.type.startsWith("image/")) {
        $("#mStat").textContent = t.notImage;
        e.target.value = "";
        im.hidden = true;
        return;
      }
      im.src = URL.createObjectURL(f);
      im.hidden = false;
    };
    const list = async () => {
      try {
        const ms = await ACCT.myMessages();
        const box = $("#mList");
        if (!box || !(ms == null ? void 0 : ms.length)) return;
        box.innerHTML = `<h4>${t.myMsgs}</h4>` + ms.map((m) => `<div class="mymsg"><small>${dateStr(m.created_at)}${m.plan ? " · " + esc(m.plan) : ""}${m.has_receipt ? " · 📎" : ""} · <b>${m.seen ? t.mSeen : t.mNew}</b></small>
      ${m.body ? `<p>${esc(m.body)}</p>` : ""}${m.reply ? `<p class="reply"><b>${t.mReply}:</b> ${esc(m.reply)}</p>` : ""}</div>`).join("");
      } catch (e) {
      }
    };
    on("#mSend", async () => {
      const b = $("#mSend"), st = $("#mStat"), body = $("#mBody").value.trim(), file = $("#mFile").files[0];
      if (!body && !file) {
        st.textContent = t.msgEmpty;
        fx.bad();
        return;
      }
      b.disabled = true;
      st.textContent = t.sending;
      try {
        await ACCT.sendMessage(body, $("#mPlan").value, file);
        fx.good();
        st.textContent = t.sent;
        $("#mBody").value = "";
        $("#mFile").value = "";
        $("#mPrev").hidden = true;
        list();
      } catch (e) {
        fx.bad();
        st.textContent = e.message === "signin" ? t.needSign : t.sendErr + e.message;
      } finally {
        if (b.isConnected) b.disabled = false;
      }
    });
    list();
  }
  function splash() {
    const t = L();
    const faced = ALL.filter((a) => a.face), pick = shuffle(faced.length >= 6 ? faced : ALL, 6);
    app.innerHTML = `<div class="win"><div class="inner"><div class="board splash" id="board" style="min-height:min(80svh,600px)">
    <img class="glogo" src="icons/logo.svg" alt=""><div class="logo"><img class="wordmark" src="media/wadi-logo${t.dir === "rtl" ? "" : "-en"}.webp" alt="${t.name}"><small>${t.tag}</small></div>
    <div class="parade">${pick.map((a) => `<img src="${a.face ? `media/face/${a.id}.jpg?v=${D.mv[a.id] || 1}` : img(a.id)}" alt="">`).join("")}</div>
    <div class="bar" aria-hidden="true"><i id="bar"></i></div><button class="btn primary" id="msg">${t.loading}</button>
    <button class="btn" id="lang">${I.globe} ${t.lang}</button>${brandH()}</div></div></div>`;
    $(".mkbrand").onclick = (e) => e.stopPropagation();
    document.documentElement.dir = t.dir;
    document.documentElement.lang = set().lang;
    document.title = t.name;
    $("#lang").onclick = (e) => {
      e.stopPropagation();
      db.device.lang = set().lang === "ar" ? "en" : "ar";
      if (me()) me().settings.lang = db.device.lang;
      persist();
      splash();
    };
    warmCache((p) => {
      $("#bar") && ($("#bar").style.width = Math.round(p * 100) + "%");
    }).then(() => {
      const m = $("#msg");
      if (!m) return;
      m.textContent = t.dir === "rtl" ? "ابدأ" : "Start";
      $("#bar").style.width = "100%";
      $("#board").style.cursor = "pointer";
      $("#board").onclick = () => {
        ac();
        fx.open();
        syncMusic();
        gate();
      };
    });
  }
  const dateStr = (s) => new Date(s).toLocaleDateString(set().lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  const daysLeft = (s) => Math.max(1, Math.ceil((Date.parse(s) - Date.now()) / 864e5));
  function acctNote() {
    const t = L();
    if (acct.state === "trial") return t.trialLeft(daysLeft(acct.trial_ends_at));
    if (acct.state === "paid") return t.paidTill(dateStr(acct.paid_until));
    return "";
  }
  async function gate() {
    status(L().checking);
    acct = await ACCT.status();
    if (acct.state === "trial" || acct.state === "paid") {
      setAccess(true);
      if ((guest == null ? void 0 : guest.id) === "guest") guest = null;
      me() && !guest ? mainMenu(true) : signIn();
    } else {
      setAccess(false);
      accountScreen();
    }
  }
  function priceBox(pr) {
    var _a;
    const t = L();
    if (!pr || pr.month_price == null && pr.year_price == null) return `<p class="note">${t.noPrice}</p>`;
    const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), gOn = pr.discount_percent > 0 && pr.discount_from && pr.discount_to && today >= pr.discount_from && today <= pr.discount_to;
    const gp = gOn ? +pr.discount_percent : 0, mp = +acct.discount || 0, pct = Math.max(gp, mp), on2 = pct > 0;
    const cur = esc(pr.currency || ""), fin = (v) => Math.round(on2 ? v * (1 - pct / 100) : v);
    const row = (v, lbl, sel, k) => v == null ? "" : `<button class="price ${sel ? "sel" : ""}" data-k="${k}" data-amt="${fin(v)}" aria-pressed="${!!sel}"><span>${lbl}</span><b>${on2 ? `<s>${(+v).toLocaleString("en")}</s> ` : ""}${fin(v).toLocaleString("en")} ${cur}</b></button>`;
    const first = (_a = pr.month_price) != null ? _a : pr.year_price;
    return `${on2 ? `<div class="pdisc">${mp >= gp ? t.myDisc(mp) : t.disc(gp, dateStr(pr.discount_to + "T12:00:00"))}</div>` : ""}${row(pr.month_price, t.pMonth, pr.month_price != null, "m")}${pr.month_price != null ? `<div class="mcount"><span>${t.mCount}</span><button class="btn" id="mMinus" aria-label="-">−</button><b id="mN">${t.months(1)}</b><button class="btn" id="mPlus" aria-label="+">+</button></div>` : ""}${row(pr.year_price, t.pYear, pr.month_price == null, "y")}
    ${pr.payment_info ? `<p class="payinfo">${esc(pr.payment_info)}</p>` : ""}
    <div class="instapay"><div class="ip-via">${t.ipVia}</div><div class="ip-name">InstaPay</div>
      <div class="ip-amount">${t.ipAmount}: <b id="ipAmt">${fin(first).toLocaleString("en")}</b> ${cur}</div>
      <div class="ip-qr"><img src="icons/instapay-qr.svg" alt="QR InstaPay"></div>
      <div class="ip-addr" dir="ltr">${IP_ADDR}</div>
      <div class="ip-btns"><a class="btn primary" href="${IP_URL}" target="_blank" rel="noopener noreferrer">${t.ipPay} ↗</a><button class="btn" id="ipCopy">${t.ipCopy}</button></div>
      <small>${t.ipScan}</small></div>
    <p class="note" style="margin:0">${t.payAfter}</p>
    <button class="btn primary msgbtn" id="gMsg">✉️ ${t.msgBtn}</button>`;
  }
  const IP_ADDR = "moshen2026@instapay", IP_URL = "https://ipn.eg/C/Q/moshen2026/instapay?ISIGN=23052603MEUCIQCB/caVkAj879K/uDiPj2rXI0mT+feDQupgvva37LHEvgIgfxEdjo/IOCdGlkMOQJPYHdv1MvuhF2Zzip2uxgTTn94=";
  let payN = 1;
  function bindPay(back) {
    const t = L(), mb = $('.dlg.acct .price[data-k="m"]'), yb = $('.dlg.acct .price[data-k="y"]');
    payN = mb ? 1 : 12;
    on("#gMsg", () => messageScreen(back));
    const pick = (b) => {
      $$(".dlg.acct .price").forEach((x) => {
        x.classList.toggle("sel", x === b);
        x.setAttribute("aria-pressed", x === b);
      });
      const y = b.dataset.k === "y", n = y ? 12 : payN, amt = y ? +b.dataset.amt : +b.dataset.amt * n;
      if (y) payN = 12;
      $("#ipAmt").textContent = amt.toLocaleString("en");
    };
    $$(".dlg.acct .price").forEach((b) => b.onclick = () => {
      fx.click();
      if (b === mb && payN >= 12) payN = 1;
      if (b === mb) $("#mN").textContent = t.months(payN);
      pick(b);
    });
    const step = (d) => {
      fx.click();
      const top = yb ? 11 : 12;
      payN = Math.max(1, Math.min(top, (payN >= 12 && yb ? 1 : payN) + d));
      $("#mN").textContent = t.months(payN);
      pick(mb);
    };
    on("#mMinus", () => step(-1));
    on("#mPlus", () => step(1));
    on("#ipCopy", () => {
      var _a;
      const t2 = L(), b = $("#ipCopy"), done = () => {
        b.textContent = t2.ipCopied;
        setTimeout(() => {
          if (b.isConnected) b.textContent = t2.ipCopy;
        }, 1800);
      };
      (((_a = navigator.clipboard) == null ? void 0 : _a.writeText(IP_ADDR)) || Promise.reject()).then(done, () => {
        const x = Object.assign(document.createElement("textarea"), { value: IP_ADDR });
        document.body.append(x);
        x.select();
        try {
          document.execCommand("copy");
        } catch (e) {
        }
        x.remove();
        done();
      });
    });
  }
  async function subscribeScreen() {
    const t = L(), pr = await ACCT.pricing();
    frame({ plates: [t.name, t.subT], body: `<div class="dlg acct"><h3>${t.subT}</h3><div class="pad"><p style="margin:0">${t.acctAs} <b dir="ltr">${esc(acct.email || "")}</b> · ${acctNote()}</p>${priceBox(pr)}
    <div class="row" style="justify-content:center"><button class="btn primary" id="gBack">${t.backGame}</button></div>${brandH()}</div></div>`, tools: homeTools() });
    bindPay(subscribeScreen);
    on("#gBack", () => mainMenu());
    on("#tHome", () => mainMenu());
  }
  const subBtn = () => {
    const t = L();
    if (acct.state === "trial") return t.subNow;
    if (acct.state === "paid" && acct.paid_until && daysLeft(acct.paid_until) <= 14) return t.renew;
    return "";
  };
  async function accountScreen() {
    var _a;
    const t = L(), st = acct.state, pr = await ACCT.pricing();
    const goGuest = () => {
      setAccess(false);
      guest = { id: "guest", name: t.guestName, avatar: "lion", settings: defSettings(), seen: [], games: {} };
      mainMenu(true);
    };
    const head = st === "expired" ? t.expiredT : st === "blocked" ? t.blockedT : t.acctT;
    const msg = st === "expired" ? `<p style="margin:0">${t.expired(`<b dir="ltr">${esc(acct.email)}</b>`)}</p>${priceBox(pr)}` : st === "blocked" ? `<p style="margin:0">${t.blocked(`<b dir="ltr">${esc(acct.email)}</b>`)}</p><button class="btn primary msgbtn" id="gMsg">✉️ ${t.msgBtn}</button>` : `<p style="margin:0;font-size:19px">${t.gWhy((_a = pr == null ? void 0 : pr.trial_days) != null ? _a : 7)}</p>${acct.error ? `<p class="note" style="color:#b42626;margin:0">${t.signErr}${esc(acct.error)}</p>` : ""}
      <details class="prices"><summary>${t.pricesT}</summary>${priceBox(pr)}</details><button class="btn msgbtn" id="gContact">✉️ ${t.contact}</button>`;
    frame({ plates: [t.name, head], body: `<div class="dlg acct"><h3>${head}</h3><div class="pad">${msg}
    <div class="row" style="justify-content:center">${st === "none" ? `<button class="btn primary" id="gIn">${I.user} ${t.gIn}</button>` : `<button class="btn primary" id="gRe">${t.recheck}</button><button class="btn" id="gOther">${t.otherAcct}</button>`}
      <button class="btn" id="guest">${t.guestLim(D.animals.filter((a) => FREE.has(a.id)).length)}</button></div>
    <div class="row" style="justify-content:center"><button class="btn" id="lang">${I.globe} ${t.lang}</button><button class="btn" id="exit">${I.exit} ${t.exit}</button></div>${brandH()}</div></div>` });
    bindPay(accountScreen);
    on("#gIn", ACCT.signIn);
    on("#gRe", gate);
    on("#gOther", () => {
      ACCT.signOut();
      ACCT.signIn();
    });
    on("#guest", goGuest);
    on("#gContact", () => messageScreen(accountScreen));
    on("#lang", () => {
      db.device.lang = set().lang === "ar" ? "en" : "ar";
      persist();
      accountScreen();
    });
    on("#exit", () => exitGame(accountScreen));
  }
  async function warmCache(progress) {
    progress(1);
    return;
    const A = D.animals, urls = [...(D.cf || []).map((f) => `media/chess/${f}?v=${D.cv || 1}`), ...A.map((a) => img(a.id)), ...A.filter((a) => a.face).map((a) => face(a.id)), ...Object.keys(D.av || {}).map(ambUrl), ...A.filter((a) => a.snd).map((a) => `media/snd/${a.id}.mp3?v=${D.mv[a.id] || 1}`), ...A.filter((a) => a.vid).map((a) => `media/vid/${a.id}.mp4?v=${D.mv[a.id] || 1}`)];
    if (!("caches" in window)) {
      progress(1);
      return;
    }
    let c;
    try {
      c = await caches.open("wadi-media");
    } catch (e) {
      progress(1);
      return;
    }
    const have = new Set((await c.keys()).map((r) => new URL(r.url).pathname + new URL(r.url).search));
    const need = urls.filter((u) => !have.has(new URL(u, location.href).pathname + new URL(u, location.href).search));
    let done = urls.length - need.length;
    progress(done / urls.length);
    const quick = need.length === 0;
    let i = 0;
    const worker = async () => {
      while (i < need.length) {
        const u = need[i++];
        try {
          const r = await fetch(u);
          if (r.ok) await c.put(u, r);
        } catch (e) {
        }
        done++;
        progress(done / urls.length);
      }
    };
    const all = Promise.all([worker(), worker(), worker(), worker()]);
    await Promise.race([all, new Promise((r) => setTimeout(r, quick ? 0 : 4e3))]);
    all.then(() => {
      const keep = new Set(urls.map((u) => new URL(u, location.href).href));
      c.keys().then((ks) => ks.forEach((k) => {
        if (!keep.has(k.url)) c.delete(k);
      }));
    });
  }
  function signIn() {
    var _a;
    if (!full) return accountScreen();
    const t = L();
    let sel = db.current && db.players.some((p) => p.id === db.current) ? db.current : (_a = db.players[0]) == null ? void 0 : _a.id;
    const render = () => {
      frame({ plates: [t.name, t.who], body: `<div class="dlg"><h3><span>${t.who}</span>${I.user.replace("<svg", '<svg style="width:22px;height:22px;filter:invert(1)"')}</h3><div class="pad">
      <div style="font-weight:700">${t.players}</div>
      <div class="list" id="plist">${db.players.length ? db.players.map((p) => `<button data-id="${p.id}" class="${p.id === sel ? "sel" : ""}"><img src="${face(p.avatar)}" alt=""><span>${esc(p.name)}<small>${starsOf(p)} ★</small></span></button>`).join("") : `<p class="note" style="padding:8px">${t.noPlayers}</p>`}</div>
      <div class="row"><button class="btn primary" id="go" ${sel ? "" : "disabled"}>${t.enter}</button><button class="btn" id="new">${t.newp}</button><button class="btn" id="guest">${t.guest}</button><button class="btn" id="del" ${sel ? "" : "disabled"}>${t.del}</button></div>
      <div class="row"><button class="btn" id="lang">${I.globe} ${t.lang}</button><button class="btn" id="exit">${I.exit} ${t.exit}</button></div>
      ${acct.email ? `<p class="note" style="margin:0">${t.acctAs} <b dir="ltr">${esc(acct.email)}</b> · ${acctNote()}${acct.offline ? " " + t.offline : ""} <button class="btn" id="gOut">${t.gOut}</button></p>` : ""}</div></div>` });
      on("#gOut", () => {
        ACCT.signOut();
        acct = { state: "none" };
        guest = null;
        setAccess(false);
        accountScreen();
      });
      $$("#plist button").forEach((b) => {
        b.onclick = () => {
          fx.click();
          sel = b.dataset.id;
          render();
        };
        b.ondblclick = () => enter(b.dataset.id);
      });
      on("#go", () => enter(sel));
      on("#new", newForm);
      on("#guest", () => {
        guest = { id: "guest", name: t.guestName, avatar: "lion", settings: defSettings(), seen: [], games: {} };
        mainMenu(true);
      });
      on("#del", () => {
        var _a2;
        const p = db.players.find((x) => x.id === sel);
        if (p && confirm(t.delAsk(p.name))) {
          db.players = db.players.filter((x) => x !== p);
          if (db.current === p.id) db.current = null;
          persist();
          sel = (_a2 = db.players[0]) == null ? void 0 : _a2.id;
          render();
        }
      });
      on("#lang", () => {
        db.device.lang = set().lang === "ar" ? "en" : "ar";
        persist();
        signIn();
      });
      on("#exit", () => exitGame(signIn));
    };
    render();
  }
  const enter = (id) => {
    if (!id) return;
    guest = null;
    db.current = id;
    persist();
    syncMusic();
    mainMenu(true);
  };
  const starsOf = (p) => Object.values(p.games || {}).reduce((s, g) => s + (g.stars || 0), 0);
  function newForm() {
    const t = L();
    const faced = ALL.filter((a) => a.face), choices = faced.length >= 8 ? shuffle(faced) : shuffle(ALL, 16);
    let av = choices[0].id;
    frame({ plates: [t.name, t.newp], body: `<div class="dlg"><h3>${t.newp}</h3><div class="pad">
    <label class="field">${t.pname}<input id="nm" maxlength="20" autocomplete="off" enterkeyhint="done"></label>
    <div style="font-weight:700">${t.pick}</div><div class="avatars">${choices.map((a) => `<button data-a="${a.id}" class="${a.id === av ? "sel" : ""}" aria-label="${esc(a[set().lang])}"><img src="${face(a.id)}" alt=""></button>`).join("")}</div>
    <div class="row"><button class="btn primary" id="ok">${t.save}</button><button class="btn" id="cancel">${t.cancel}</button></div></div></div>` });
    talk("", line("newPlayer"));
    $$(".avatars button").forEach((b) => b.onclick = () => {
      fx.click();
      av = b.dataset.a;
      $$(".avatars button").forEach((x) => x.classList.toggle("sel", x === b));
    });
    const ok = () => {
      const n = $("#nm").value.trim();
      if (!n) {
        $("#nm").focus();
        fx.bad();
        return;
      }
      newPlayer(n, av);
      guest = null;
      mainMenu(true);
    };
    on("#ok", ok);
    $("#nm").addEventListener("keydown", (e) => {
      if (e.key === "Enter") ok();
    });
    on("#cancel", signIn);
    setTimeout(() => {
      var _a;
      return (_a = $("#nm")) == null ? void 0 : _a.focus();
    }, 50);
  }
  function mainMenu(greet) {
    const t = L(), p = me();
    const f = shuffle(ALL, 4), g = shuffle(ALL, 3);
    frame({
      plates: [t.name],
      body: `<div class="menu">
      <button class="big" id="mFacts"><span class="art">${f.map((a) => `<img src="${img(a.id)}" alt="">`).join("")}</span>${t.facts}</button>
      <button class="big" id="mGames"><span class="art xo"><span>${I.x}</span><span><img src="${img(g[0].id)}" alt=""></span><span>${I.o}</span><span><img src="${img(g[1].id)}" alt=""></span><span>${I.x}</span><span>${I.o}</span><span>${I.o}</span><span><img src="${img(g[2].id)}" alt=""></span><span>${I.x}</span></span>${t.games}</button>
    </div>`,
      tools: tb("tStats", "trophy", t.stats) + tb("tSet", "gear", t.settings) + tb("tLang", "globe", t.lang) + tb("tBg", BG_ICON[bgMode()], bgTip()) + '<span class="grow"></span>' + tb("tUser", "user", t.switchp) + tb("tExit", "exit", t.exit),
      status: `<span class="who"><img src="${face(p.avatar)}" alt="">${esc(p.name)}</span>${full ? (acctNote() ? ` · <small>${acctNote()}</small>` : "") + (subBtn() ? ` <button class="btn" id="tSub">${subBtn()}</button>` : "") : ` · ${t.guestNote} <button class="btn" id="tAll">${t.openAll}</button>`}`
    });
    on("#tAll", () => {
      stopTalk();
      accountScreen();
    });
    on("#tSub", () => {
      stopTalk();
      subscribeScreen();
    });
    on("#mFacts", () => catalog());
    on("#mGames", () => gamesMenu());
    on("#tSet", settings);
    on("#tStats", stats);
    on("#tUser", () => {
      stopTalk();
      signIn();
    });
    on("#tExit", () => exitGame(() => mainMenu()));
    on("#tLang", () => {
      const s = set();
      s.lang = s.lang === "ar" ? "en" : "ar";
      db.device.lang = s.lang;
      persist();
      mainMenu();
    });
    if (greet) say(line("welcome"), line("choose"));
  }
  let catQ = "", catH = "";
  function catalog() {
    const t = L(), lang = set().lang, habs = Object.entries(D.habitats);
    frame({
      plates: [t.factsT],
      body: `<div class="cat-tools"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}" value="${esc(catQ)}">
      <select id="h" aria-label="${t.habitat}"><option value="">${t.allHab}</option>${habs.map(([k, h]) => `<option value="${k}" ${k === catH ? "selected" : ""}>${h[lang]}</option>`).join("")}</select></div>
      <div class="catalog" id="cat"></div>`,
      tools: homeTools() + tb("tGames", "grid", t.gamesMenu),
      status: ""
    });
    const seen = new Set(me().seen);
    const draw = () => {
      catQ = $("#q").value;
      catH = $("#h").value;
      const q = catQ.trim().toLowerCase();
      const list = ALL.filter((a) => (!catH || a.hab === catH) && (!q || a.ar.includes(q) || a.en.toLowerCase().includes(q)));
      $("#cat").innerHTML = list.map((a) => `<button data-id="${a.id}" class="${seen.has(a.id) ? "seen" : ""}"><img src="${img(a.id)}" alt="" loading="lazy">${esc(a[lang])}${a.snd ? `<span class="snd">♪</span>` : ""}</button>`).join("");
      $$("#cat button").forEach((b) => b.onclick = () => {
        fx.click();
        detail(b.dataset.id, list.map((a) => a.id));
      });
      status(lineH([line("factsIntro")]) + " — " + t.count(list.length));
    };
    $("#q").oninput = draw;
    $("#h").onchange = () => {
      fx.click();
      draw();
    };
    draw();
    on("#tHome", () => mainMenu());
    on("#tGames", () => gamesMenu());
    say(line("factsIntro"));
  }
  function detail(id, list) {
    const t = L(), lang = set().lang, a = BY[id], i = list.indexOf(id), h = D.habitats[a.hab][lang];
    const p = me();
    if (!p.seen.includes(id)) {
      p.seen.push(id);
      if (!guest) persist();
    }
    frame({
      plates: [t.factsT, esc(a[lang])],
      body: `<div class="detail"><div class="media" id="media">${a.vid ? `<video id="vid" playsinline preload="metadata" poster="${img(id)}" src="media/vid/${id}.mp4?v=${D.mv[id] || 1}"></video><button class="play" id="vplay" aria-label="${t.video}">${I.play.replace(/#1c3f18/g, "#fff")}</button>` : `<img src="${img(id)}" alt="${esc(a[lang])}">`}
        ${a.cr.img ? `<div class="cr">${esc(a.cr.img)}</div>` : ""}</div>
      <div class="txt"><h4>${esc(a[lang])}</h4><span class="hab">${t.habitat}: ${h}</span><p style="margin:.3em 0">${esc(wq(a["f" + lang]))}</p>${a.snd || a.vid ? "" : `<p class="note">${a.silent ? t.silent : t.noSound}</p>`}</div></div>`,
      tools: tb("tPrev", set().lang === "ar" ? "fwd" : "back", t.prev, i <= 0) + tb("tNext", set().lang === "ar" ? "back" : "fwd", t.next, i >= list.length - 1) + tb("tListen", "ear", t.listen, !a.snd && !a.vid) + tb("tRead", "speak", t.readFact) + '<span class="grow"></span>' + tb("tCat", "book", t.backCat) + homeTools(),
      status: t.habitat + ": <b>" + h + "</b>",
      scene: HAB_SCENE[a.hab] || "mix"
    });
    const v = $("#vid");
    const playVid = () => {
      if (!v) return;
      stopTalk();
      stopAnimal();
      v.currentTime = 0;
      v.volume = set().vol.animal;
      v.muted = false;
      $("#vplay").hidden = true;
      hushAmb(true);
      v.play().catch(() => {
        $("#vplay").hidden = false;
      });
    };
    if (v) {
      v.onended = () => {
        v.load();
        $("#vplay").hidden = false;
        hushAmb(false);
      };
      on("#vplay", playVid);
      cleanup.push(() => {
        v.pause();
        hushAmb(false);
      });
    }
    on("#tPrev", () => detail(list[i - 1], list));
    on("#tNext", () => detail(list[i + 1], list));
    on("#tListen", () => a.snd ? playAnimal(a) : playVid());
    on("#tRead", () => say(nameLine(a), factLine(a)));
    on("#tCat", () => {
      stopTalk();
      catalog();
    });
    on("#tHome", () => {
      stopTalk();
      mainMenu();
    });
    (async () => {
      await say(nameLine(a));
      if (view !== id) return;
      if (a.snd) playAnimal(a);
    })();
    view = id;
  }
  const GAMES = [{ id: "chess", t: "gChess" }, { id: "match", t: "gMatch" }, { id: "mnames", t: "gMatchN" }, { id: "puzzle", t: "gPuzzle" }, { id: "homes", t: "gHomes" }, { id: "catch", t: "gCatch" }, { id: "spell", t: "gSpell" }, { id: "reveal", t: "gReveal" }, { id: "odd", t: "gOdd" }, { id: "simon", t: "gSimon" }, { id: "count", t: "gCount" }, { id: "tf", t: "gTF" }, { id: "memory", t: "gMemory" }, { id: "sounds", t: "gSounds" }, { id: "names", t: "gNames" }, { id: "xmemory", t: "xMemory" }, { id: "xsounds", t: "xSounds" }, { id: "xnames", t: "xNames" }];
  function gamesMenu() {
    const t = L(), p = me(), size = p.size || 9;
    const mini = (g) => {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      if (g.id === "chess") {
        const pc = ["br", "bk", "bq", "bp", "", "bp", "wp", "wn", "wk"];
        return `<button class="tile" data-g="chess"><span class="mini chessmini">${pc.map((x, i) => `<span class="${i % 2 ? "d" : "l"}">${x ? `<img src="media/chess/${x}_n.webp?v=${D.cv || 1}" alt="">` : ""}</span>`).join("")}${full ? "" : '<span class="badge">🔒</span>'}</span>${t[g.t]}<small>${((_a = p.games.chess) == null ? void 0 : _a.best) ? "★".repeat(p.games.chess.best) : "&nbsp;"}</small></button>`;
      }
      if (["spell", "reveal", "odd", "simon", "count", "tf"].includes(g.id)) {
        const ps = shuffle(ALL.filter((a) => a.face), 3), ln = set().lang, B = { spell: "✏️", reveal: "🔍", odd: "🤔", simon: "🎵", count: "🔢", tf: "✅" }[g.id];
        const body = {
          spell: () => `<span class="big1"><img src="${img(ps[0].id)}" alt=""></span>${[...ln === "ar" ? ps[0].ar.replace(/^ال/, "") : ps[0].en.toUpperCase()].slice(0, 4).map((c) => `<span class="ltr">${c}</span>`).join("")}`,
          reveal: () => `<span class="big1 cov"><img src="${img(ps[0].id)}" alt=""><i></i></span>`,
          odd: () => [0, 1, 2, 3].map((i) => `<span class="${i === 2 ? "oddx" : ""}"><img src="${img(i === 2 ? ps[1].id : ps[0].id)}" alt=""></span>`).join(""),
          simon: () => ps.concat(ps[0]).map((a, i) => `<span class="${i === 1 ? "lit" : ""}"><img src="${face(a.id)}" alt=""></span>`).join(""),
          count: () => `<span class="big1 cnt">${[0, 1, 2].map(() => `<img src="${face(ps[0].id)}" alt="">`).join("")}<b>3</b></span>`,
          tf: () => `<span class="big1"><img src="${img(ps[0].id)}" alt=""></span><span class="tfm y">✔</span><span class="tfm n">✘</span>`
        }[g.id]();
        return `<button class="tile" data-g="${g.id}"><span class="mini newmini m-${g.id}">${body}<span class="badge">${B}</span></span>${t[g.t]}<small>${((_b = p.games[g.id]) == null ? void 0 : _b.best) ? "★".repeat(p.games[g.id].best) : "&nbsp;"}</small></button>`;
      }
      if (g.id === "catch") {
        const fs = shuffle(ALL.filter((a) => a.face), 3);
        return `<button class="tile" data-g="catch"><span class="mini catchmini">${[0, 1, 2, 3, 4, 5].map((i) => `<span class="${[1, 3, 5].includes(i) ? "pop" : ""}">${[1, 3, 5].includes(i) ? `<img src="${face(fs[(i - 1) / 2].id)}" alt="">` : ""}</span>`).join("")}<span class="badge">🎯</span></span>${t[g.t]}<small>${((_c = p.games.catch) == null ? void 0 : _c.best) ? "★".repeat(p.games.catch.best) : "&nbsp;"}</small></button>`;
      }
      if (g.id === "homes") {
        const hs = ["farm", "ocean", "desert"], an = hs.map((h) => shuffle(ALL.filter((a) => a.hab === h), 1)[0]).filter(Boolean);
        return `<button class="tile" data-g="homes"><span class="mini homesmini">${hs.map((h) => `<span class="z-${h}"><i>${HOMES[h]}</i></span>`).join("")}${an.map((a) => `<span><img src="${img(a.id)}" alt=""></span>`).join("")}<span class="badge">🏡</span></span>${t[g.t]}<small>${((_d = p.games.homes) == null ? void 0 : _d.best) ? "★".repeat(p.games.homes.best) : "&nbsp;"}</small></button>`;
      }
      if (g.id === "puzzle") {
        const a = shuffle(ALL, 1)[0];
        return `<button class="tile" data-g="puzzle"><span class="mini pzmini">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<span style="background-image:url('${img(a.id)}');background-position:${i % 3 * 50}% ${(i / 3 | 0) * 50}%" class="${i === 4 ? "out" : ""}"></span>`).join("")}<span class="badge">🧩</span></span>${t[g.t]}<small>${((_e = p.games.puzzle) == null ? void 0 : _e.best) ? "★".repeat(p.games.puzzle.best) : "&nbsp;"}</small></button>`;
      }
      if (g.id === "mnames") {
        const ps = shuffle(ALL, 3), ln = set().lang;
        return `<button class="tile" data-g="mnames"><span class="mini matchmini"><span class="r">${ps.map((a) => `<img src="${img(a.id)}" alt="">`).join("")}</span><svg viewBox="0 0 90 30" preserveAspectRatio="none"><path d="M15,0 C15,15 45,15 45,30" stroke="#8e44ad"/><path d="M75,0 C75,15 15,15 15,30" stroke="#1f6fb2"/></svg><span class="r s">${shuffle(ps).map((a) => `<i class="w">${esc(a[ln])}</i>`).join("")}</span><span class="badge">${I.book}</span></span>${t[g.t]}<small>${((_f = p.games.mnames) == null ? void 0 : _f.best) ? "★".repeat(p.games.mnames.best) : "&nbsp;"}</small></button>`;
      }
      if (g.id === "match") {
        const ps = shuffle(SOUNDED, 3);
        return `<button class="tile" data-g="match"><span class="mini matchmini"><span class="r">${ps.map((a) => `<img src="${img(a.id)}" alt="">`).join("")}</span><svg viewBox="0 0 90 30" preserveAspectRatio="none"><path d="M15,0 C15,15 75,15 75,30" stroke="#e76f51"/><path d="M45,0 C45,15 15,15 15,30" stroke="#2a9d8f"/></svg><span class="r s">${[1, 2, 3].map(() => `<i>${I.ear}</i>`).join("")}</span><span class="badge">${I.ear}</span></span>${t[g.t]}<small>${((_g = p.games.match) == null ? void 0 : _g.best) ? "★".repeat(p.games.match.best) : "&nbsp;"}</small></button>`;
      }
      const xo2 = g.id[0] === "x", kind = xo2 ? g.id.slice(1) : g.id, pics = shuffle(ALL, 9);
      const cells = pics.map((a, i) => {
        if (xo2 && [0, 4, 8].includes(i)) return `<span>${I.x}</span>`;
        if (xo2 && [2, 6].includes(i)) return `<span>${I.o}</span>`;
        if (kind === "memory" && ![0, 4, 7].includes(i)) return "<span></span>";
        return `<span class="${[1, 5].includes(i) ? "f" : ""}"><img src="${img(a.id)}" alt=""></span>`;
      }).join("");
      const badge = { memory: I.light, sounds: I.ear, names: I.book }[kind];
      const best = ((_h = p.games[g.id]) == null ? void 0 : _h.best) || 0;
      return `<button class="tile" data-g="${g.id}"><span class="mini">${cells}<span class="badge">${badge}</span></span>${t[g.t]}<small>${best ? "★".repeat(best) : "&nbsp;"}</small></button>`;
    };
    const SECS = [["🎵", "secSounds", ["sounds", "match", "simon", "xsounds"]], ["📖", "secNames", ["names", "mnames", "spell", "tf", "xnames"]], ["🧠", "secThink", ["memory", "reveal", "odd", "count", "homes", "xmemory"]], ["🎯", "secAction", ["chess", "catch", "puzzle"]]];
    frame({
      plates: [t.gamesT],
      body: `<div class="gsecs">${SECS.map(([ic, k, ids]) => `<h3 class="gsec"><span>${ic}</span>${esc(t[k])}</h3><div class="tiles">${ids.map((id) => GAMES.find((g) => g.id === id)).filter(Boolean).map(mini).join("")}</div>`).join("")}</div>`,
      tools: homeTools() + tb("tFacts", "book", t.facts),
      status: `${lineH([line("gamesIntro")])} ${full ? `${t.size}: <span class="seg" role="group"><button aria-pressed="${size === 9}" data-s="9">${t.easy}</button><button aria-pressed="${size === 16}" data-s="16">${t.hard}</button></span>` : ""}`
    });
    $$(".tile").forEach((b) => b.onclick = () => {
      fx.open();
      play(b.dataset.g);
    });
    $$(".seg button").forEach((b) => b.onclick = () => {
      fx.click();
      p.size = +b.dataset.s;
      if (!guest) persist();
      gamesMenu();
    });
    on("#tHome", () => mainMenu());
    on("#tFacts", () => catalog());
    say(line("gamesIntro"));
  }
  const INTRO = { chess: "chessIntro", match: "matchIntro", mnames: "matchNIntro", puzzle: "puzzleIntro", homes: "homesIntro", catch: "catchIntro", spell: "spellIntro", reveal: "revealIntro", odd: "oddIntro", simon: "simonIntro", count: "countIntro", tf: "tfIntro" };
  function play(id) {
    if (INTRO[id]) {
      pendingIntro = INTRO[id];
      setTimeout(() => {
        if (pendingIntro === INTRO[id]) say();
      }, 700);
    }
    if (id === "chess") return window.WadiChess(KIT);
    if (id === "match") return match();
    if (id === "mnames") return match("names");
    if (id === "puzzle") return puzzle();
    if (id === "homes") return homes();
    if (id === "catch") return catcher();
    const NG = { spell, reveal, odd: oddOne, simon, count: counting, tf: trueFalse };
    if (NG[id]) return NG[id]();
    if (id[0] === "x") xo(id.slice(1));
    else solo(id);
  }
  function solo(kind) {
    const t = L(), lang = set().lang, n = full ? me().size || 9 : 9, cols = n === 16 ? 4 : 3;
    const pool = kind === "sounds" ? SOUNDED : ALL, pics = shuffle(pool, n), order = shuffle(pics);
    let k = 0, tries = 0, hints = 0, found = /* @__PURE__ */ new Set(), phase = kind === "memory" ? "study" : "play", busy = false, promptH = "";
    const title = { names: "gNames", sounds: "gSounds", memory: "gMemory" }[kind];
    const cell = (a, i) => {
      const show = phase === "study" || kind !== "memory" || found.has(a.id);
      return `<button class="cell ${found.has(a.id) ? "found" : ""} ${show ? "" : "cover"}" data-i="${i}" aria-label="${show ? esc(a[lang]) : String(i + 1)}" ${phase === "study" || found.has(a.id) ? "disabled" : ""}>${show ? `<img src="${img(a.id)}" alt="">` : `<span class="num">${i + 1}</span>`}</button>`;
    };
    const draw = () => {
      frame({
        scene: kind === "sounds" ? null : "mix",
        plates: [t.gamesT, t[title]],
        body: `<div class="grid g${cols}" id="grid">${pics.map(cell).join("")}</div>`,
        tools: (phase === "study" ? tb("tReady", "light", t.readyBtn) : "") + tb("tRepeat", "ear", t.repeat, phase === "study") + tb("tHint", "bulb", t.hint, phase === "study") + tb("tHelp", "help", t.help) + '<span class="grow"></span>' + tb("tNew", "renew", t.newGame) + tb("tGames", "grid", t.gamesMenu) + homeTools(),
        status: ""
      });
      $$("#grid .cell").forEach((b) => b.onclick = () => pick(+b.dataset.i, b));
      on("#tReady", () => {
        phase = "play";
        draw();
        ask();
      });
      on("#tRepeat", () => ask(true));
      on("#tHint", hint);
      on("#tHelp", () => talk("", { text: t[kind === "names" ? "helpNames" : kind === "sounds" ? "helpSounds" : "helpMemory"] }));
      on("#tNew", () => solo(kind));
      on("#tGames", () => {
        stopTalk();
        gamesMenu();
      });
      on("#tHome", () => {
        stopTalk();
        mainMenu();
      });
    };
    const target = () => order[k];
    function ask(again) {
      const a = target();
      if (!a) return;
      if (kind === "sounds") {
        promptH = lineH([line("soundsPrompt")]);
        if (again) {
          status(promptH);
          playAnimal(a);
        } else talk("", line("soundsPrompt")).then(() => playAnimal(a));
      } else if (kind === "names") {
        promptH = lineH([line("namesPrompt"), nameLine(a)]);
        talk("", line("namesPrompt"), nameLine(a));
      } else {
        promptH = lineH([line("memPrompt"), nameLine(a)]);
        talk("", line("memPrompt"), nameLine(a));
      }
    }
    function hint() {
      const a = target();
      if (!a) return;
      hints++;
      const i = pics.indexOf(a), b = $(`#grid [data-i="${i}"]`);
      b.classList.remove("hint");
      void b.offsetWidth;
      b.classList.add("hint");
      if (kind === "memory") {
        b.innerHTML = `<img src="${img(a.id)}" alt="">`;
        setTimeout(() => {
          if (!found.has(a.id)) b.innerHTML = `<span class="num">${i + 1}</span>`;
        }, 1200);
      }
    }
    function pick(i, b) {
      if (phase !== "play" || busy) return;
      const a = pics[i];
      tries++;
      if (a !== target()) {
        fx.bad();
        b.classList.remove("wrong");
        void b.offsetWidth;
        b.classList.add("wrong");
        const w = anyLine("wrong");
        status(`<span style="color:var(--found)">${lineH([w])}</span> — ${promptH}`);
        say(w);
        return;
      }
      found.add(a.id);
      fx.good();
      popFace(a, b);
      b.classList.add("found");
      b.disabled = true;
      if (kind === "memory") b.innerHTML = `<img src="${img(a.id)}" alt="">`;
      b.classList.remove("cover");
      k++;
      const c = cheer();
      status(lineH([c]));
      busy = true;
      if (k === n) {
        finish();
        return;
      }
      say(c).then(() => {
        busy = false;
        ask();
      });
    }
    function finish() {
      var _a;
      const extra = tries - n + hints * 2, stars = extra <= 0 ? 3 : extra <= Math.ceil(n / 3) ? 2 : 1;
      record(kind, stars);
      celebrate(t.congrats, `${esc(((_a = me()) == null ? void 0 : _a.name) || "")} ${"⭐".repeat(stars)}`);
      const r = document.createElement("div");
      r.className = "result";
      r.innerHTML = `<div class="card"><h4>${t.done}</h4><div class="stars">${[1, 2, 3].map((s) => s <= stars ? I.star : I.starOff).join("")}</div><p style="font-weight:700;margin:0">${t.tries(tries, n)}</p>
      <div class="row"><button class="btn primary" id="rAgain">${I.renew} ${t.again}</button><button class="btn" id="rGames">${I.grid} ${t.gamesMenu}</button></div></div>`;
      $("#board").append(r);
      on("#rAgain", () => solo(kind));
      on("#rGames", () => gamesMenu());
      talk("", anyLine("done"));
    }
    draw();
    if (kind === "memory") talk("", line("memStudy"));
    else ask();
  }
  const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  let xoScore = { x: 0, o: 0 };
  function xo(kind) {
    const t = L(), lang = set().lang, p = me();
    const names = { x: p.name, o: t.friend };
    const pool = kind === "sounds" ? SOUNDED : ALL, pics = shuffle(pool, 9), cells = Array(9).fill("");
    let turn = "x", sel = -1, opts = [], phase = kind === "memory" ? "study" : "play", over = false, busy = false;
    const title = { names: "xNames", sounds: "xSounds", memory: "xMemory" }[kind];
    const sym = (s) => `<span class="turn ${s}">${I[s]}</span>`;
    const cellH = (a, i) => {
      const m = cells[i];
      const show = phase === "study" || kind !== "memory" || m;
      return `<button class="cell ${show ? "" : "cover"} ${i === sel ? "sel" : ""}" data-i="${i}" aria-label="${show ? esc(a[lang]) : String(i + 1)}" ${phase === "study" || m || over ? "disabled" : ""}>${show ? `<img src="${img(a.id)}" alt="">` : `<span class="num">${i + 1}</span>`}${m ? `<span class="mark ${m}">${I[m]}</span>` : ""}</button>`;
    };
    const scoreH = () => `${sym("x")} ${esc(names.x)} <b style="color:var(--ink)">${xoScore.x} : ${xoScore.o}</b> ${esc(names.o)} ${sym("o")}`;
    const qH = () => {
      if (sel < 0 || over) return "";
      const a = pics[sel];
      const top = kind === "memory" ? `<div class="xonum">${sel + 1}</div>` : `<img class="xoimg" src="${img(a.id)}" alt="">`;
      const back = `<button class="btn xoback">${t.xoOther}</button>`;
      if (kind === "names") return `<div class="xoq">${top}<b>${esc(L().say.xoWhatName && wq(L().say.xoWhatName))}</b><div class="xoopts">${opts.map((a2, k) => `<button class="btn xoa" data-k="${k}">${esc(a2[lang])}</button>`).join("")}</div>${back}</div>`;
      if (kind === "sounds") return `<div class="xoq">${top}<b>${esc(wq(L().say.xoWhichSound))}</b><div class="xoopts">${opts.map((a2, k) => `<span class="xosnd"><button class="btn xop" data-k="${k}" aria-label="${k + 1}">${I.ear} ${k + 1}</button><button class="btn primary xoa" data-k="${k}">${t.xoThisOne}</button></span>`).join("")}</div>${back}</div>`;
      return `<div class="xoq">${top}<b>${esc(wq(L().say.xoWhoWasHere))}</b><div class="xoopts">${opts.map((a2, k) => `<button class="btn xoa xopic" data-k="${k}"><img src="${img(a2.id)}" alt=""><span>${esc(a2[lang])}</span></button>`).join("")}</div>${back}</div>`;
    };
    const draw = () => {
      frame({
        scene: kind === "sounds" ? null : "mix",
        plates: [t.gamesT, t[title]],
        body: `<div style="display:flex;justify-content:center;gap:8px;align-items:center;font-weight:700;margin-bottom:8px">${scoreH()}</div><div class="grid g3" id="grid">${pics.map(cellH).join("")}</div><div id="xoq">${qH()}</div>`,
        tools: (phase === "study" ? tb("tReady", "light", t.readyBtn) : "") + tb("tRepeat", "ear", t.repeat, phase === "study" || over || sel < 0) + tb("tHelp", "help", t.help) + '<span class="grow"></span>' + tb("tNew", "renew", t.newGame) + tb("tGames", "grid", t.gamesMenu) + homeTools(),
        status: ""
      });
      $$("#grid .cell").forEach((b) => b.onclick = () => choose(+b.dataset.i));
      $$("#xoq .xop").forEach((b) => b.onclick = () => playAnimal(opts[+b.dataset.k]));
      $$("#xoq .xoa").forEach((b) => b.onclick = () => answer(+b.dataset.k, b));
      on("#xoq .xoback", () => {
        if (busy) return;
        sel = -1;
        opts = [];
        draw();
        status(head() + lineH([turnL(), line("xoPickCell")]));
      });
      on("#tReady", () => {
        phase = "play";
        draw();
        prompt();
      });
      on("#tRepeat", () => ask());
      on("#tHelp", () => talk("", { text: t.helpXO }));
      on("#tNew", () => xo(kind));
      on("#tGames", () => {
        stopTalk();
        gamesMenu();
      });
      on("#tHome", () => {
        stopTalk();
        xoScore = { x: 0, o: 0 };
        mainMenu();
      });
    };
    const head = () => `${sym(turn)} `, turnL = () => line(turn === "x" ? "xoTurnX" : "xoTurnO");
    function prompt() {
      sel = -1;
      opts = [];
      draw();
      talk(head(), turnL(), line("xoPickCell"));
    }
    function choose(i) {
      if (phase !== "play" || over || busy || cells[i]) return;
      fx.click();
      sel = i;
      const a = pics[i];
      opts = shuffle([a, ...shuffle(pool.filter((x) => x.id !== a.id), 2)]);
      draw();
      ask();
    }
    function ask() {
      if (sel < 0 || over) return;
      talk(head(), line(kind === "names" ? "xoWhatName" : kind === "sounds" ? "xoWhichSound" : "xoWhoWasHere"));
    }
    function answer(k, b) {
      if (busy || sel < 0 || over) return;
      const a = pics[sel];
      if (opts[k].id !== a.id) {
        busy = true;
        fx.bad();
        b.classList.remove("wrong");
        void b.offsetWidth;
        b.classList.add("wrong");
        turn = turn === "x" ? "o" : "x";
        talk(head(), anyLine("xoLost")).then(() => {
          busy = false;
          if (!over) prompt();
        });
        return;
      }
      popFace(a, $(`#grid [data-i="${sel}"]`));
      cells[sel] = turn;
      fx.good();
      sel = -1;
      opts = [];
      const win = LINES.find((l) => l.every((j) => cells[j] === turn));
      if (win || cells.every(Boolean)) {
        over = true;
        if (win) xoScore[turn]++;
        draw();
        if (win) win.forEach((j) => $(`#grid [data-i="${j}"]`).classList.add("win"));
        if (win) celebrate(t.congrats, `${sym(turn)} ${t.xoWin(esc(names[turn]))}`);
        else fx.win();
        if (win && turn === "x") record("x" + kind, 3);
        else record("x" + kind, win ? 1 : 2);
        const wl = line(win ? turn === "x" ? "xoWinX" : "xoWinO" : "xoDraw");
        status((win ? head() : "") + lineH([wl]) + ` <button class="btn primary" id="rAgain" style="min-height:40px">${I.renew} ${t.again}</button>`);
        say(wl);
        on("#rAgain", () => xo(kind));
        return;
      }
      busy = true;
      draw();
      talk("", nameLine(a)).then(() => {
        busy = false;
        turn = turn === "x" ? "o" : "x";
        prompt();
      });
    }
    draw();
    if (kind === "memory") talk("", line("memStudy"));
    else prompt();
  }
  function match(kind = "sounds") {
    const t = L(), lang = set().lang, n = full && (me().size || 9) === 16 ? 6 : 4, nm = kind === "names", gid = nm ? "mnames" : "match";
    const pics = shuffle(nm ? ALL : SOUNDED, n), snds = shuffle(pics), done = [];
    let sel = -1, miss = 0, busy = false;
    const COL = ["#e76f51", "#2a9d8f", "#d4a017", "#8e44ad", "#1f6fb2", "#d6336c"];
    frame({
      scene: nm ? "mix" : null,
      plates: [t.gamesT, nm ? t.gMatchN : t.gMatch],
      body: `<div class="mt n${n} ${nm ? "names" : ""}" id="mt"><svg class="mtl" id="mtl" aria-hidden="true"></svg>
      <div class="mtrow pics">${pics.map((a, i) => `<button class="mtp" data-i="${i}" aria-label="${esc(a[lang])}"><img src="${img(a.id)}" alt=""></button>`).join("")}</div>
      <div class="mtrow snds">${snds.map((a, k) => nm ? `<button class="mts nm" data-k="${k}">${esc(a[lang])}</button>` : `<button class="mts" data-k="${k}" aria-label="${t.matchSound(k + 1)}"><span class="ico">${I.ear}</span><b>${k + 1}</b></button>`).join("")}</div></div>`,
      tools: tb("tHelp", "help", t.help) + '<span class="grow"></span>' + tb("tNew", "renew", t.newGame) + tb("tGames", "grid", t.gamesMenu) + homeTools(),
      status: esc(t.matchIntro)
    });
    const mt = $("#mt"), svg2 = $("#mtl");
    function lines(animateLast) {
      const r = mt.getBoundingClientRect();
      svg2.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
      const side = getComputedStyle(mt).flexDirection === "row";
      svg2.innerHTML = done.map(([i, k, c], j) => {
        const p = $(`.mtp[data-i="${i}"]`).getBoundingClientRect(), s = $(`.mts[data-k="${k}"]`).getBoundingClientRect();
        let x1, y1, x2, y2;
        if (side) {
          const pl = p.left < s.left;
          x1 = (pl ? p.right : p.left) - r.left;
          y1 = p.top + p.height / 2 - r.top;
          x2 = (pl ? s.left : s.right) - r.left;
          y2 = s.top + s.height / 2 - r.top;
        } else {
          x1 = p.left + p.width / 2 - r.left;
          y1 = p.bottom - r.top;
          x2 = s.left + s.width / 2 - r.left;
          y2 = s.top - r.top;
        }
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, d = side ? `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}` : `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
        return `<path d="${d}" stroke="${c}" class="${animateLast && j === done.length - 1 ? "new" : ""}"/><circle cx="${x1}" cy="${y1}" r="7" fill="${c}"/><circle cx="${x2}" cy="${y2}" r="7" fill="${c}"/>`;
      }).join("");
      const nw = svg2.querySelector("path.new");
      if (nw) {
        const L2 = nw.getTotalLength();
        nw.style.strokeDasharray = L2;
        nw.style.strokeDashoffset = L2;
        nw.getBoundingClientRect();
        nw.style.transition = "stroke-dashoffset .6s ease-out";
        nw.style.strokeDashoffset = 0;
      }
    }
    const ro = new ResizeObserver(() => lines());
    ro.observe(mt);
    cleanup.push(() => ro.disconnect());
    $$(".mts").forEach((b) => b.onclick = () => {
      if (busy) return;
      const k = +b.dataset.k;
      fx.click();
      $$(".mts.on").forEach((x) => x.classList.remove("on"));
      const hear = () => nm ? say(nameLine(snds[k])) : (stopTalk(), playAnimal(snds[k]));
      if (done.some((d) => d[1] === k)) {
        hear();
        return;
      }
      sel = k;
      b.classList.add("on");
      hear();
      status(esc(nm ? t.matchNowN : t.matchNow));
    });
    $$(".mtp").forEach((b) => b.onclick = () => {
      if (busy) return;
      const i = +b.dataset.i;
      if (done.some((d) => d[0] === i)) return;
      if (sel < 0) {
        fx.bad();
        status(`<span style="color:var(--found)">${esc(nm ? t.matchFirstN : t.matchFirst)}</span>`);
        $$(".mts").forEach((x) => {
          if (!done.some((d) => d[1] === +x.dataset.k)) {
            x.classList.remove("nudge");
            void x.offsetWidth;
            x.classList.add("nudge");
          }
        });
        return;
      }
      const a = pics[i];
      if (a.id !== snds[sel].id) {
        miss++;
        fx.bad();
        b.classList.remove("wrong");
        void b.offsetWidth;
        b.classList.add("wrong");
        const w = anyLine("wrong");
        status(`<span style="color:var(--found)">${lineH([w])}</span> — ${esc(nm ? t.matchNowN : t.matchNow)}`);
        say(w);
        return;
      }
      const c = COL[done.length % COL.length];
      done.push([i, sel, c]);
      const sb = $(`.mts[data-k="${sel}"]`);
      sb.classList.remove("on");
      sb.classList.add("ok");
      b.classList.add("ok");
      sb.style.setProperty("--c", c);
      b.style.setProperty("--c", c);
      sel = -1;
      fx.good();
      popFace(a, b);
      lines(true);
      busy = true;
      if (done.length === n) {
        finish();
        return;
      }
      (nm ? say(cheer()) : talk("", nameLine(a))).then(() => {
        busy = false;
        status(esc(nm ? t.matchIntroN : t.matchIntro));
      });
    });
    on("#tHelp", () => talk("", { text: nm ? t.helpMatchN : t.helpMatch }));
    on("#tNew", () => match(kind));
    on("#tGames", () => {
      stopTalk();
      gamesMenu();
    });
    on("#tHome", () => {
      stopTalk();
      mainMenu();
    });
    function finish() {
      const stars = miss === 0 ? 3 : miss <= Math.ceil(n / 2) ? 2 : 1;
      record(gid, stars);
      setTimeout(() => {
        var _a;
        celebrate(t.congrats, `${esc(((_a = me()) == null ? void 0 : _a.name) || "")} ${"⭐".repeat(stars)}`);
        const r = document.createElement("div");
        r.className = "result";
        r.innerHTML = `<div class="card"><h4>${t.done}</h4><div class="stars">${[1, 2, 3].map((s) => s <= stars ? I.star : I.starOff).join("")}</div><p style="font-weight:700;margin:0">${t.tries(n + miss, n)}</p>
        <div class="row"><button class="btn primary" id="rAgain">${I.renew} ${t.again}</button><button class="btn" id="rGames">${I.grid} ${t.gamesMenu}</button></div></div>`;
        $("#board").append(r);
        on("#rAgain", () => match(kind));
        on("#rGames", () => gamesMenu());
        talk("", anyLine("done"));
      }, 900);
    }
    status(esc(nm ? t.matchIntroN : t.matchIntro));
  }
  const PZ = [2, 3, 4, 5, 7];
  function puzzle(level) {
    var _a;
    const t = L(), lang = set().lang, p = me();
    if (level === void 0) {
      const cur = (_a = p.puzzle) != null ? _a : 1;
      frame({
        plates: [t.gamesT, t.gPuzzle],
        body: `<div class="pzset"><h3>${t.pzChoose}</h3><div class="pzlv">${PZ.map((n, i) => `<button class="btn ${i === cur ? "primary" : ""}" data-l="${i}"><span class="pzico" style="--n:${n}">${"<i></i>".repeat(n * n)}</span><b>${n * n} ${t.pzPieces}</b><small>${t.pzAge[i]}</small></button>`).join("")}</div></div>`,
        tools: tb("tHelp", "help", t.help) + '<span class="grow"></span>' + tb("tGames", "grid", t.gamesMenu) + homeTools(),
        status: esc(t.pzIntro)
      });
      $$("[data-l]").forEach((b) => b.onclick = () => {
        fx.open();
        p.puzzle = +b.dataset.l;
        if (!guest) persist();
        puzzle(+b.dataset.l);
      });
      on("#tHelp", () => talk("", { text: t.helpPuzzle }));
      on("#tGames", () => gamesMenu());
      on("#tHome", () => mainMenu());
      return;
    }
    const N = PZ[level], a = shuffle(ALL, 1)[0], src = img(a.id);
    let placed = 0, hints = 0, ghost = false, t0 = Date.now();
    frame({
      scene: "mix",
      plates: [t.gamesT, `${t.gPuzzle} · ${N * N}`],
      body: `<div class="pz" id="pz"><div class="pzb" id="pzb"><div class="pzg" style="background-image:url('${src}')"></div><div class="pzgrid" style="--n:${N}">${"<i></i>".repeat(N * N)}</div></div></div>`,
      tools: tb("tHint", "bulb", t.pzGhost) + tb("tHelp", "help", t.help) + '<span class="grow"></span>' + tb("tNew", "renew", t.pzNext) + tb("tLevel", "grid", t.pzLevel) + homeTools(),
      status: esc(t.pzDrag)
    });
    const pz = $("#pz"), bd = $("#pzb");
    const pieces = [];
    function layout(first) {
      const R = pz.getBoundingClientRect(), port = R.height > R.width * 1.05;
      let bw = port ? R.width * 0.94 : Math.min(R.width * 0.58, R.height * 0.92 * 4 / 3), bh = bw * 3 / 4;
      if (port && bh > R.height * 0.5) {
        bh = R.height * 0.5;
        bw = bh * 4 / 3;
      }
      const bx = port ? (R.width - bw) / 2 : R.width * 0.02, by = port ? R.height * 0.02 : (R.height - bh) / 2;
      Object.assign(bd.style, { left: bx + "px", top: by + "px", width: bw + "px", height: bh + "px" });
      const pw = bw / N, ph = bh / N;
      const fx0 = port ? 0 : bx + bw + 12, fy0 = port ? by + bh + 12 : 0, fw = port ? R.width : R.width - fx0, fh = port ? R.height - fy0 : R.height;
      const m = Math.ceil(Math.max(pw, ph) * 0.22) + 2;
      pieces.forEach((q, k) => {
        Object.assign(q.el.style, { width: pw + 2 * m + "px", height: ph + 2 * m + "px" });
        Object.assign(q.in.style, { backgroundSize: `${N * pw}px ${N * ph}px`, backgroundPosition: `${-(q.c * pw - m)}px ${-(q.r * ph - m)}px`, clipPath: TV.clip(q.in, shape(q, pw, ph, m)) });
        q.tx = bx + q.c * pw;
        q.ty = by + q.r * ph;
        if (q.done) {
          q.x = q.tx;
          q.y = q.ty;
        } else if (first || q.x == null || q.x + pw > R.width || q.y + ph > R.height) {
          q.x = fx0 + m + Math.random() * Math.max(4, fw - pw - 2 * m - 4);
          q.y = fy0 + m + Math.random() * Math.max(4, fh - ph - 2 * m - 4);
        }
        q.el.style.left = q.x - m + "px";
        q.el.style.top = q.y - m + "px";
      });
      return { pw, ph, m };
    }
    const H = [...Array(N + 1)].map(() => [...Array(N)].map(() => Math.random() < 0.5 ? 1 : -1)), V = [...Array(N)].map(() => [...Array(N + 1)].map(() => Math.random() < 0.5 ? 1 : -1));
    const CUR = [[0.34, 0], [0.4, 0, 0.31, 0.2, 0.5, 0.2], [0.69, 0.2, 0.6, 0, 0.66, 0], [1, 0]];
    function edge(ax, ay, bx2, by2, nx, ny, sg) {
      const dx = bx2 - ax, dy = by2 - ay, L2 = Math.hypot(dx, dy), P2 = (u, v) => `${(ax + dx * u + nx * v * L2 * sg).toFixed(1)} ${(ay + dy * u + ny * v * L2 * sg).toFixed(1)}`;
      if (!sg) return ` L${P2(1, 0)}`;
      return ` L${P2(0.34, 0)} C${P2(0.4, 0)} ${P2(0.31, 0.2)} ${P2(0.5, 0.2)} C${P2(0.69, 0.2)} ${P2(0.6, 0)} ${P2(0.66, 0)} L${P2(1, 0)}`;
    }
    function shape(q, pw, ph, m) {
      const { r, c } = q, t2 = r ? -H[r][c] : 0, b = r < N - 1 ? H[r + 1][c] : 0, l = c ? -V[r][c] : 0, rt = c < N - 1 ? V[r][c + 1] : 0;
      return `M${m} ${m}` + edge(m, m, m + pw, m, 0, -1, t2) + edge(m + pw, m, m + pw, m + ph, 1, 0, rt) + edge(m + pw, m + ph, m, m + ph, 0, 1, b) + edge(m, m + ph, m, m, -1, 0, l) + " Z";
    }
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const el = document.createElement("div");
      el.className = "pzp";
      el.dataset.r = r;
      el.dataset.c = c;
      const inn = document.createElement("div");
      inn.className = "pzi";
      inn.style.backgroundImage = `url('${src}')`;
      el.append(inn);
      pz.append(el);
      pieces.push({ el, in: inn, r, c, done: false });
    }
    shuffle(pieces).forEach((q, k) => q.el.style.zIndex = 10 + k);
    let geo = layout(true), zTop = 200;
    const ro = new ResizeObserver(() => {
      geo = layout(false);
    });
    ro.observe(pz);
    cleanup.push(() => ro.disconnect());
    pieces.forEach((q) => {
      const el = q.el, hit = q.in;
      hit.addEventListener("pointerdown", (e) => {
        if (q.done) return;
        e.preventDefault();
        hit.setPointerCapture(e.pointerId);
        el.classList.add("drag");
        el.style.zIndex = ++zTop;
        fx.click();
        const R = pz.getBoundingClientRect(), ox = e.clientX - R.left - q.x, oy = e.clientY - R.top - q.y;
        const move = (ev) => {
          q.x = Math.max(-geo.pw * 0.3, Math.min(R.width - geo.pw * 0.7, ev.clientX - R.left - ox));
          q.y = Math.max(-geo.ph * 0.3, Math.min(R.height - geo.ph * 0.7, ev.clientY - R.top - oy));
          el.style.left = q.x - geo.m + "px";
          el.style.top = q.y - geo.m + "px";
        };
        const up = () => {
          hit.removeEventListener("pointermove", move);
          hit.removeEventListener("pointerup", up);
          hit.removeEventListener("pointercancel", up);
          el.classList.remove("drag");
          if (Math.abs(q.x - q.tx) < geo.pw * 0.38 && Math.abs(q.y - q.ty) < geo.ph * 0.38) {
            q.done = true;
            q.x = q.tx;
            q.y = q.ty;
            el.classList.add("done");
            el.style.left = q.tx - geo.m + "px";
            el.style.top = q.ty - geo.m + "px";
            el.style.zIndex = 5;
            placed++;
            fx.good();
            if (placed === N * N) finish();
            else if (placed % Math.max(2, Math.ceil(N * N / 4)) === 0) status(`${esc(t.pzGood)} ${placed} / ${N * N}`);
          }
        };
        hit.addEventListener("pointermove", move);
        hit.addEventListener("pointerup", up);
        hit.addEventListener("pointercancel", up);
      });
    });
    on("#tHint", () => {
      ghost = !ghost;
      if (ghost) hints++;
      bd.classList.toggle("ghost", ghost);
      $("#tHint").classList.toggle("on", ghost);
    });
    on("#tHelp", () => talk("", { text: t.helpPuzzle }));
    on("#tNew", () => puzzle(level));
    on("#tLevel", () => puzzle());
    on("#tHome", () => {
      stopTalk();
      mainMenu();
    });
    function finish() {
      var _a2;
      bd.classList.add("whole");
      const secs = Math.round((Date.now() - t0) / 1e3), stars = hints ? 2 : 3;
      record("puzzle", stars, { ["lv" + N * N]: Math.min(((_a2 = p.games.puzzle) == null ? void 0 : _a2["lv" + N * N]) || 1e9, secs) });
      setTimeout(() => {
        playAnimal(a);
        popFace(a, bd);
      }, 300);
      setTimeout(() => {
        celebrate(t.congrats, `${esc(a[lang])} ${"⭐".repeat(stars)}`);
        const r = document.createElement("div");
        r.className = "result";
        r.innerHTML = `<div class="card"><h4>${t.done}</h4><div class="stars">${[1, 2, 3].map((s) => s <= stars ? I.star : I.starOff).join("")}</div><p style="font-weight:700;margin:0">${t.pzTime(secs)}</p>
        <div class="row"><button class="btn primary" id="rAgain">${I.renew} ${t.pzNext}</button><button class="btn" id="rLv">${t.pzLevel}</button><button class="btn" id="rGames">${I.grid} ${t.gamesMenu}</button></div></div>`;
        $("#board").append(r);
        on("#rAgain", () => puzzle(level));
        on("#rLv", () => puzzle());
        on("#rGames", () => gamesMenu());
        talk("", nameLine(a));
      }, 1800);
    }
  }
  const HOMES = { farm: "🐄🌾", home: "🛋️", garden: "🌻", forest: "🌲🍄", jungle: "🌴🌺", savanna: "🌳☀️", desert: "🏜️🌵", polar: "❄️🧊", ocean: "🌊🐚", water: "🏞️🪷" };
  const HOMEGROUPS = [["farm", "home", "garden"], ["forest", "jungle"], ["savanna", "desert"], ["ocean", "water"], ["polar"]];
  function homes() {
    const t = L(), lang = set().lang, hard2 = full && (me().size || 9) === 16, k = hard2 ? 4 : 3, per = hard2 ? 3 : 2;
    const pick = shuffle(HOMEGROUPS).map((g) => shuffle(g.filter((h) => ALL.filter((a) => a.hab === h).length >= per))[0]).filter(Boolean).slice(0, k);
    const cards = shuffle(pick.flatMap((h) => shuffle(ALL.filter((a) => a.hab === h), per)));
    let sel = -1, miss = 0, left = cards.length, busy = false;
    const done = /* @__PURE__ */ new Set();
    frame({
      scene: "mix",
      plates: [t.gamesT, t.gHomes],
      body: `<div class="hm" id="hm"><div class="hmz k${k}">${pick.map((h) => `<div class="zone z-${h}" data-h="${h}"><div class="zh"><span class="ze">${HOMES[h]}</span><b>${esc(D.habitats[h][lang])}</b><button class="zs" data-h="${h}" aria-label="${esc(t.homesHear)}">${I.ear}</button></div><div class="zl"></div></div>`).join("")}</div>
      <div class="hmt">${cards.map((a, i) => `<button class="hc" data-i="${i}" aria-label="${esc(a[lang])}"><img src="${img(a.id)}" alt="" draggable="false"><span>${esc(a[lang])}</span></button>`).join("")}</div></div>`,
      tools: tb("tHelp", "help", t.help) + '<span class="grow"></span>' + tb("tNew", "renew", t.newGame) + tb("tGames", "grid", t.gamesMenu) + homeTools(),
      status: esc(t.homesIntro)
    });
    let ambA = null;
    const hearHome = (h) => {
      var _a;
      if (ambA) {
        ambA.pause();
        ambA = null;
      }
      if (!((_a = D.av) == null ? void 0 : _a[h])) return;
      const au = new Audio(ambUrl(h));
      au.volume = Math.min(1, set().vol.music * 2 + 0.3);
      ambA = au;
      au.play().catch(() => {
      });
      setTimeout(() => {
        if (ambA === au) {
          const f = setInterval(() => {
            au.volume = Math.max(0, au.volume - 0.08);
            if (au.volume <= 0) {
              clearInterval(f);
              au.pause();
            }
          }, 80);
        }
      }, 2600);
    };
    cleanup.push(() => {
      if (ambA) ambA.pause();
    });
    const choose = (i) => {
      if (done.has(i) || busy) return;
      sel = i;
      $$(".hc").forEach((b) => b.classList.toggle("on", +b.dataset.i === i));
      fx.click();
      const a = cards[i];
      stopTalk();
      if (a.snd) playAnimal(a);
      status(esc(t.homesWhere(a[lang])));
    };
    function drop(i, h) {
      const a = cards[i], b = $(`.hc[data-i="${i}"]`), z = $(`.zone[data-h="${h}"]`);
      if (!a || !z) return;
      if (a.hab !== h) {
        miss++;
        fx.bad();
        b.classList.remove("wrong");
        void b.offsetWidth;
        b.classList.add("wrong");
        z.classList.remove("no");
        void z.offsetWidth;
        z.classList.add("no");
        status(`<span style="color:var(--found)">${esc(t.homesNo(a[lang], D.habitats[h][lang]))}</span>`);
        return;
      }
      done.add(i);
      left--;
      sel = -1;
      fx.good();
      popFace(a, z);
      const s = document.createElement("img");
      s.src = img(a.id);
      s.alt = a[lang];
      s.className = "zin";
      z.querySelector(".zl").append(s);
      b.classList.add("gone");
      b.classList.remove("on");
      z.classList.remove("yes");
      void z.offsetWidth;
      z.classList.add("yes");
      hearHome(h);
      busy = true;
      talk("", nameLine(a)).then(() => {
        busy = false;
        if (left) status(esc(t.homesIntro));
      });
      if (!left) finish();
    }
    $$(".zs").forEach((b) => b.onclick = (e) => {
      e.stopPropagation();
      fx.click();
      hearHome(b.dataset.h);
    });
    $$(".zone").forEach((z) => z.onclick = () => {
      if (sel >= 0 && !busy) drop(sel, z.dataset.h);
      else if (sel < 0) status(esc(t.homesFirst));
    });
    $$(".hc").forEach((b) => {
      b.addEventListener("pointerdown", (e) => {
        const i = +b.dataset.i;
        if (done.has(i) || busy) return;
        e.preventDefault();
        b.setPointerCapture(e.pointerId);
        const r = b.getBoundingClientRect(), sx = e.clientX, sy = e.clientY;
        let ghost = null, moved = false;
        const mv = (ev) => {
          var _a;
          if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return;
          if (!moved) {
            moved = true;
            choose(i);
            ghost = b.cloneNode(true);
            ghost.className = "hc ghost";
            Object.assign(ghost.style, { width: r.width + "px", height: r.height + "px" });
            document.body.append(ghost);
            b.classList.add("lift");
          }
          ghost.style.left = ev.clientX - r.width / 2 + "px";
          ghost.style.top = ev.clientY - r.height / 2 + "px";
          const z = (_a = document.elementFromPoint(ev.clientX, ev.clientY)) == null ? void 0 : _a.closest(".zone");
          $$(".zone").forEach((x) => x.classList.toggle("over", x === z));
        };
        const up = (ev) => {
          var _a;
          b.removeEventListener("pointermove", mv);
          b.removeEventListener("pointerup", up);
          b.removeEventListener("pointercancel", up);
          b.classList.remove("lift");
          $$(".zone").forEach((x) => x.classList.remove("over"));
          if (ghost) {
            ghost.remove();
            const z = (_a = document.elementFromPoint(ev.clientX, ev.clientY)) == null ? void 0 : _a.closest(".zone");
            if (z) drop(i, z.dataset.h);
          } else choose(i);
        };
        b.addEventListener("pointermove", mv);
        b.addEventListener("pointerup", up);
        b.addEventListener("pointercancel", up);
      });
    });
    on("#tHelp", () => talk("", { text: t.helpHomes }));
    on("#tNew", () => homes());
    on("#tGames", () => {
      stopTalk();
      gamesMenu();
    });
    on("#tHome", () => {
      stopTalk();
      mainMenu();
    });
    function finish() {
      const n = cards.length, stars = miss === 0 ? 3 : miss <= Math.ceil(n / 3) ? 2 : 1;
      record("homes", stars);
      setTimeout(() => {
        var _a;
        celebrate(t.congrats, `${esc(((_a = me()) == null ? void 0 : _a.name) || "")} ${"⭐".repeat(stars)}`);
        const r = document.createElement("div");
        r.className = "result";
        r.innerHTML = `<div class="card"><h4>${t.done}</h4><div class="stars">${[1, 2, 3].map((s) => s <= stars ? I.star : I.starOff).join("")}</div><p style="font-weight:700;margin:0">${t.tries(n + miss, n)}</p>
        <div class="row"><button class="btn primary" id="rAgain">${I.renew} ${t.again}</button><button class="btn" id="rGames">${I.grid} ${t.gamesMenu}</button></div></div>`;
        $("#board").append(r);
        on("#rAgain", () => homes());
        on("#rGames", () => gamesMenu());
        talk("", anyLine("done"));
      }, 1500);
    }
  }
  function catcher() {
    const t = L(), lang = set().lang, hard2 = full && (me().size || 9) === 16, H = hard2 ? 9 : 6, GOAL = 10;
    const pool = (hard2 ? SOUNDED : ALL).filter((a) => a.face).length >= 8 ? (hard2 ? SOUNDED : ALL).filter((a) => a.face) : hard2 ? SOUNDED : ALL;
    let target = null, caught = 0, miss = 0, since = 0, over = false, timer = 0;
    const up = /* @__PURE__ */ new Map();
    frame({
      scene: "savanna",
      plates: [t.gamesT, t.gCatch],
      body: `<div class="ct ${hard2 ? "h9" : "h6"}" id="ct"><div class="wanted" id="wanted"></div><div class="field">${[...Array(H)].map((_, i) => `<div class="hole" data-h="${i}"><div class="pit"><img class="popa" alt=""></div><span class="bush"></span></div>`).join("")}</div><div class="score" id="score"></div></div>`,
      tools: tb("tRepeat", "ear", t.repeat) + tb("tHelp", "help", t.help) + '<span class="grow"></span>' + tb("tNew", "renew", t.newGame) + tb("tGames", "grid", t.gamesMenu) + homeTools(),
      status: ""
    });
    const score = () => {
      $("#score").innerHTML = [...Array(GOAL)].map((_, i) => `<i class="${i < caught ? "on" : ""}">⭐</i>`).join("");
    };
    function announce() {
      const a = target;
      $("#wanted").innerHTML = `<b>${t.catchWanted}</b>${hard2 ? `<button class="btn wsnd" id="wsnd">${I.ear}</button>` : `<img src="${face(a.id)}" alt=""><span>${esc(a[lang])}</span>`}`;
      on("#wsnd", () => playAnimal(a));
      if (hard2) {
        status(esc(t.catchBySound));
        playAnimal(a);
      } else {
        status(`${esc(t.catchThis)} <b>${esc(a[lang])}</b>!`);
        say(nameLine(a));
      }
    }
    function newTarget() {
      let a;
      do {
        a = shuffle(pool, 1)[0];
      } while (pool.length > 1 && a === target);
      target = a;
      since = 0;
      announce();
    }
    function pop() {
      if (over || !$("#ct")) return;
      const free = [...Array(H).keys()].filter((i) => !up.has(i));
      if (free.length) {
        const i = shuffle(free, 1)[0];
        const showing = [...up.values()].map((u2) => u2.a.id), wantT = since >= 2 || Math.random() < 0.35;
        let a = wantT && !showing.includes(target.id) ? target : shuffle(pool.filter((x) => x.id !== target.id && !showing.includes(x.id)), 1)[0];
        if (a === target) since = 0;
        else since++;
        const h = $(`.hole[data-h="${i}"]`), im = h.querySelector(".popa");
        im.src = face(a.id);
        h.classList.add("up");
        const stay = Math.max(1100, 2100 - caught * 90), u = { a, tm: setTimeout(() => {
          h.classList.remove("up");
          up.delete(i);
        }, stay) };
        up.set(i, u);
      }
      timer = setTimeout(pop, Math.max(450, 950 - caught * 45) + Math.random() * 250);
    }
    $$(".hole").forEach((h) => h.addEventListener("pointerdown", (e) => {
      if (over) return;
      const i = +h.dataset.h, u = up.get(i);
      if (!u) return;
      e.preventDefault();
      if (u.a.id === target.id) {
        clearTimeout(u.tm);
        up.delete(i);
        caught++;
        fx.good();
        h.classList.add("got");
        popFace(u.a, h);
        const s = document.createElement("i");
        s.className = "boom";
        s.textContent = ["⭐", "✨", "🎉"][caught % 3];
        h.append(s);
        setTimeout(() => s.remove(), 700);
        setTimeout(() => {
          h.classList.remove("up", "got");
        }, 450);
        score();
        if (caught >= GOAL) return finish();
        if (caught % 3 === 0) levelUp(t.catchFaster, `${caught} / ${GOAL}`, { block: false, voice: "catchFaster" });
        newTarget();
      } else {
        miss++;
        fx.bad();
        h.classList.remove("nope");
        void h.offsetWidth;
        h.classList.add("nope");
        status(`<span style="color:var(--found)">${esc(t.catchNo(u.a[lang]))}</span>`);
      }
    }));
    on("#tRepeat", announce);
    on("#tHelp", () => talk("", { text: hard2 ? t.helpCatchHard : t.helpCatch }));
    on("#tNew", () => {
      over = true;
      clearTimeout(timer);
      catcher();
    });
    on("#tGames", () => {
      over = true;
      stopTalk();
      gamesMenu();
    });
    on("#tHome", () => {
      over = true;
      stopTalk();
      mainMenu();
    });
    cleanup.push(() => {
      over = true;
      clearTimeout(timer);
      up.forEach((u) => clearTimeout(u.tm));
    });
    function finish() {
      over = true;
      clearTimeout(timer);
      up.forEach((u) => clearTimeout(u.tm));
      $$(".hole").forEach((h) => h.classList.remove("up"));
      const stars = miss === 0 ? 3 : miss <= 3 ? 2 : 1;
      record("catch", stars);
      setTimeout(() => {
        var _a;
        celebrate(t.congrats, `${esc(((_a = me()) == null ? void 0 : _a.name) || "")} ${"⭐".repeat(stars)}`);
        const r = document.createElement("div");
        r.className = "result";
        r.innerHTML = `<div class="card"><h4>${t.done}</h4><div class="stars">${[1, 2, 3].map((s) => s <= stars ? I.star : I.starOff).join("")}</div><p style="font-weight:700;margin:0">${t.catchScore(GOAL, miss)}</p>
        <div class="row"><button class="btn primary" id="rAgain">${I.renew} ${t.again}</button><button class="btn" id="rGames">${I.grid} ${t.gamesMenu}</button></div></div>`;
        $("#board").append(r);
        on("#rAgain", () => catcher());
        on("#rGames", () => gamesMenu());
        talk("", anyLine("done"));
      }, 700);
    }
    score();
    newTarget();
    timer = setTimeout(pop, 1200);
  }
  function levelUp(title, sub, { block = true, voice } = {}) {
    const t = L(), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spoken = say(voice ? line(voice) : anyLine("level"));
    sub = sub != null ? sub : t.cheers[Math.random() * t.cheers.length | 0];
    [523, 659, 784, 1047].forEach((f, i) => blip(f, 0.12, "triangle", 1.2, i * 0.09));
    const o = document.createElement("div");
    o.className = "lvup" + (block ? " block" : "");
    o.setAttribute("role", "status");
    o.innerHTML = `<div class="lvb"><div class="lvs">${["⭐", "🎉", "✨", "🌟", "🎈"].map((c, i) => `<i style="--i:${i}">${c}</i>`).join("")}</div><b>${esc(title)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}</div>`;
    document.body.append(o);
    if (!still) {
      const cv = document.createElement("canvas");
      o.prepend(cv);
      const g = cv.getContext("2d"), W = cv.width = innerWidth, H = cv.height = innerHeight, COL = ["#e9c46a", "#e76f51", "#2a9d8f", "#f4a261", "#8ab17d", "#e63946", "#457b9d"];
      const P2 = Array.from({ length: 90 }, () => ({ x: W / 2, y: H * 0.45, vx: (Math.random() - 0.5) * 16, vy: -4 - Math.random() * 10, r: 4 + Math.random() * 4, a: Math.random() * 6, c: COL[Math.random() * 7 | 0] }));
      const t0 = performance.now();
      const step = (now) => {
        if (!o.isConnected) return;
        g.clearRect(0, 0, W, H);
        for (const q of P2) {
          q.x += q.vx;
          q.y += q.vy;
          q.vy += 0.35;
          q.vx *= 0.985;
          q.a += 0.2;
          g.save();
          g.translate(q.x, q.y);
          g.rotate(q.a);
          g.fillStyle = q.c;
          g.fillRect(-q.r, -q.r / 2, q.r * 2, q.r);
          g.restore();
        }
        if (now - t0 < 1600) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    const shown = new Promise((res) => setTimeout(() => {
      o.classList.add("out");
      setTimeout(() => {
        o.remove();
        res();
      }, 250);
    }, still ? 700 : block ? 1500 : 1200));
    return block ? Promise.all([shown, spoken]).then(() => {
    }) : shown;
  }
  function endCard(gid, stars, msg, again) {
    record(gid, stars);
    setTimeout(() => {
      var _a;
      const t = L();
      celebrate(t.congrats, `${esc(((_a = me()) == null ? void 0 : _a.name) || "")} ${"⭐".repeat(stars)}`);
      const r = document.createElement("div");
      r.className = "result";
      r.innerHTML = `<div class="card"><h4>${t.done}</h4><div class="stars">${[1, 2, 3].map((s) => s <= stars ? I.star : I.starOff).join("")}</div><p style="font-weight:700;margin:0">${msg}</p>
      <div class="row"><button class="btn primary" id="rAgain">${I.renew} ${t.again}</button><button class="btn" id="rGames">${I.grid} ${t.gamesMenu}</button></div></div>`;
      $("#board").append(r);
      on("#rAgain", again);
      on("#rGames", () => gamesMenu());
      talk("", anyLine("done"));
    }, 900);
  }
  const bar = (i, n) => `<div class="gbar">${[...Array(n)].map((_, k) => `<i class="${k < i ? "on" : k === i ? "cur" : ""}"></i>`).join("")}</div>`;
  const hard = () => full && (me().size || 9) === 16;
  const toolsStd = (extra = "") => extra + tb("tHelp", "help", L().help) + '<span class="grow"></span>' + tb("tNew", "renew", L().newGame) + tb("tGames", "grid", L().gamesMenu) + homeTools();
  function bindStd(help, again) {
    on("#tHelp", () => talk("", { text: help }));
    on("#tNew", again);
    on("#tGames", () => {
      stopTalk();
      gamesMenu();
    });
    on("#tHome", () => {
      stopTalk();
      mainMenu();
    });
  }
  let biteAu = null;
  function bite(a, sec = 1.1) {
    if (biteAu) {
      biteAu.pause();
      biteAu = null;
    }
    if (!a.snd) return Promise.resolve();
    const au = new Audio(`media/snd/${a.id}.mp3?v=${D.mv[a.id] || 1}`);
    au.volume = set().vol.animal;
    biteAu = au;
    return new Promise((res) => {
      let done = false;
      const end = () => {
        if (done) return;
        done = true;
        try {
          au.pause();
        } catch (e) {
        }
        res();
      };
      au.play().catch(end);
      setTimeout(end, sec * 1e3);
      au.onended = end;
    });
  }
  const num = (n) => String(n);
  function spell() {
    const t = L(), lang = set().lang, ROUNDS = 5, H = hard();
    const word = (a) => lang === "ar" ? a.ar.replace(/^ال/, "") : a.en.toUpperCase();
    const ok = (a) => {
      const w = word(a);
      return lang === "ar" ? /^[\u0621-\u064A]+$/.test(w) && w.length >= 2 && w.length <= (H ? 7 : 5) : /^[A-Z]+$/.test(w) && w.length <= (H ? 8 : 5);
    };
    const list = shuffle(ALL.filter(ok), ROUNDS);
    let r = 0, miss = 0;
    const ABC = lang === "ar" ? "ابتثجحخدذرزسشصضطظعغفقكلمنهوي" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    function round() {
      const a = list[r], w = [...word(a)], extra = H ? shuffle([...ABC].filter((c) => !w.includes(c)), 2) : [];
      const tiles = shuffle([...w, ...extra].map((c, i) => ({ c, i })));
      const slots = Array(w.length).fill(null);
      frame({
        scene: "mix",
        plates: [t.gamesT, t.gSpell],
        body: `${bar(r, ROUNDS)}<div class="sp"><div class="spimg"><img src="${img(a.id)}" alt=""><button class="btn" id="spSay">${I.speak}</button>${a.snd ? `<button class="btn" id="spSnd">${I.ear}</button>` : ""}</div>
        <div class="spslots" dir="${t.dir}">${w.map((_, k) => `<button class="slot" data-k="${k}"></button>`).join("")}</div><div class="sptiles" dir="${t.dir}">${tiles.map((x, k) => `<button class="tile2" data-k="${k}">${x.c}</button>`).join("")}</div><div class="spword" id="spWord"></div></div>`,
        tools: toolsStd(),
        status: esc(t.spellIntro)
      });
      on("#spSay", () => say(nameLine(a)));
      on("#spSnd", () => playAnimal(a));
      bindStd(t.helpSpell, spell);
      const draw = () => {
        $$(".slot").forEach((s, k) => {
          const x = slots[k];
          s.textContent = x === null ? "" : tiles[x].c;
          s.classList.toggle("full", x !== null);
        });
        $$(".tile2").forEach((b, k) => b.classList.toggle("used", slots.includes(k)));
      };
      $$(".tile2").forEach((b) => b.onclick = () => {
        const k = +b.dataset.k;
        if (slots.includes(k)) return;
        const e = slots.indexOf(null);
        if (e < 0) return;
        fx.click();
        slots[e] = k;
        draw();
        if (!slots.includes(null)) check();
      });
      $$(".slot").forEach((s) => s.onclick = () => {
        const k = +s.dataset.k;
        if (slots[k] === null || s.classList.contains("good")) return;
        fx.click();
        slots[k] = null;
        draw();
      });
      function check() {
        const got = slots.map((x) => tiles[x].c).join("");
        if (got === w.join("")) {
          fx.good();
          $$(".slot").forEach((s) => s.classList.add("good"));
          $("#spWord").textContent = lang === "ar" ? a.ar : a.en;
          popFace(a, $(".spimg img"));
          talk("", nameLine(a)).then(() => {
            r++;
            if (r < ROUNDS) levelUp(L().roundUp(num(r), num(ROUNDS))).then(round);
            else endCard("spell", miss === 0 ? 3 : miss <= 2 ? 2 : 1, t.spellDone(ROUNDS, miss), spell);
          });
          return;
        }
        miss++;
        fx.bad();
        $$(".slot").forEach((s, k) => {
          if (tiles[slots[k]].c === w[k]) s.classList.add("good");
          else {
            s.classList.remove("wrong");
            void s.offsetWidth;
            s.classList.add("wrong");
          }
        });
        setTimeout(() => {
          slots.forEach((x, k) => {
            if (tiles[x].c !== w[k]) slots[k] = null;
          });
          $$(".slot").forEach((s) => s.classList.remove("wrong"));
          draw();
        }, 600);
        status(`<span style="color:var(--found)">${esc(t.spellAgain)}</span>`);
      }
      draw();
      say(nameLine(a));
    }
    round();
  }
  function reveal() {
    const t = L(), lang = set().lang, ROUNDS = 5, G = hard() ? 5 : 4;
    const list = shuffle(ALL, ROUNDS);
    let r = 0, score = 0, timer = 0;
    cleanup.push(() => clearTimeout(timer));
    function round() {
      const a = list[r], opts = shuffle([a, ...shuffle(ALL.filter((x) => x.id !== a.id), 3)]);
      let open = 0, over = false;
      const order = shuffle([...Array(G * G).keys()]);
      frame({
        scene: "mix",
        plates: [t.gamesT, t.gReveal],
        body: `${bar(r, ROUNDS)}<div class="rv"><div class="rvpic"><img src="${img(a.id)}" alt=""><div class="rvcov" style="--g:${G}">${order.map((_, k) => `<i data-k="${k}" style="--h:${k * 47 % 360}"></i>`).join("")}</div></div>
        <div class="rvopts">${opts.map((o, k) => `<span class="rvo"><button class="btn rva" data-k="${k}">${esc(o[lang])}</button><button class="btn rvs" data-k="${k}" aria-label="${esc(t.hearName)}">${I.speak}</button></span>`).join("")}</div></div>`,
        tools: toolsStd(),
        status: esc(t.revealIntro)
      });
      bindStd(t.helpReveal, () => {
        clearTimeout(timer);
        reveal();
      });
      const step = () => {
        if (over || !$(".rvcov")) return;
        if (open < order.length) {
          $(`.rvcov i[data-k="${order[open]}"]`).classList.add("off");
          open++;
          timer = setTimeout(step, open < 3 ? 900 : 1300);
        }
      };
      timer = setTimeout(step, 700);
      $$(".rvs").forEach((b) => b.onclick = () => say(nameLine(opts[+b.dataset.k])));
      $$(".rva").forEach((b) => b.onclick = () => {
        if (over) return;
        const o = opts[+b.dataset.k];
        if (o.id !== a.id) {
          fx.bad();
          b.disabled = true;
          b.classList.add("wrong");
          status(`<span style="color:var(--found)">${esc(t.revealNo)}</span>`);
          return;
        }
        over = true;
        clearTimeout(timer);
        const left = order.length - open, pts = left >= order.length * 0.6 ? 3 : left >= order.length * 0.3 ? 2 : 1;
        score += pts;
        fx.good();
        b.classList.add("right");
        $$(".rvcov i").forEach((i) => i.classList.add("off"));
        popFace(a, $(".rvpic"));
        status(`${"⭐".repeat(pts)} — ${esc(a[lang])}`);
        Promise.all([say(nameLine(a)), new Promise((r2) => setTimeout(r2, 1400))]).then(() => {
          r++;
          if (r < ROUNDS) levelUp(L().roundUp(num(r), num(ROUNDS))).then(round);
          else {
            const avg = score / ROUNDS;
            endCard("reveal", avg >= 2.4 ? 3 : avg >= 1.6 ? 2 : 1, t.revealDone(score, ROUNDS * 3), reveal);
          }
        });
      });
    }
    round();
  }
  function oddOne() {
    const t = L(), lang = set().lang, ROUNDS = 6, n = hard() ? 6 : 4;
    let r = 0, miss = 0;
    const grp = (h) => HOMEGROUPS.findIndex((g) => g.includes(h)), habsOf = (gi) => HOMEGROUPS[gi];
    function round() {
      let gs = shuffle(HOMEGROUPS.map((_, i) => i).filter((i) => ALL.filter((a) => grp(a.hab) === i).length >= n - 1));
      if (gs.length < 2) gs = [0, 3];
      const same = gs[0], diff = gs[1], main = shuffle(ALL.filter((a) => grp(a.hab) === same), n - 1), odd = shuffle(ALL.filter((a) => grp(a.hab) === diff), 1)[0], pics = shuffle([...main, odd]);
      let done = false;
      frame({
        scene: "mix",
        plates: [t.gamesT, t.gOdd],
        body: `${bar(r, ROUNDS)}<div class="od n${n}">${pics.map((a, k) => `<button class="odc" data-k="${k}"><img src="${img(a.id)}" alt=""><span>${esc(a[lang])}</span></button>`).join("")}</div><div class="odwhy" id="odWhy"></div>`,
        tools: toolsStd(),
        status: esc(t.oddIntro)
      });
      bindStd(t.helpOdd, oddOne);
      $$(".odc").forEach((b) => b.onclick = () => {
        if (done) return;
        const a = pics[+b.dataset.k];
        if (a !== odd) {
          miss++;
          fx.bad();
          b.classList.remove("wrong");
          void b.offsetWidth;
          b.classList.add("wrong");
          status(`<span style="color:var(--found)">${esc(t.oddNo(a[lang], D.habitats[a.hab][lang]))}</span>`);
          return;
        }
        done = true;
        fx.good();
        b.classList.add("right");
        popFace(a, b);
        $$(".odc").forEach((x) => {
          if (x !== b) x.classList.add("same");
        });
        const why = t.oddWhy(a[lang], D.habitats[a.hab][lang], [...new Set(main.map((m) => D.habitats[m.hab][lang]))].join(lang === "ar" ? " و" : " & "));
        $("#odWhy").textContent = why;
        status(esc(why));
        Promise.all([say(nameLine(a)), new Promise((r2) => setTimeout(r2, 2600))]).then(() => {
          r++;
          if (r < ROUNDS) levelUp(L().roundUp(num(r), num(ROUNDS))).then(round);
          else endCard("odd", miss === 0 ? 3 : miss <= 2 ? 2 : 1, t.tries(ROUNDS + miss, ROUNDS), oddOne);
        });
      });
    }
    round();
  }
  function simon() {
    const t = L(), lang = set().lang, n = hard() ? 6 : 4, pool = SOUNDED.filter((a) => a.face).length >= n ? SOUNDED.filter((a) => a.face) : SOUNDED, an = shuffle(pool, n);
    const seq = [];
    let pos = 0, lives = 2, busy = true, best = 0;
    frame({
      scene: null,
      plates: [t.gamesT, t.gSimon],
      body: `<div class="sm n${n}"><div class="smhead"><span id="smLv"></span><span id="smLife"></span></div><div class="smgrid">${an.map((a, k) => `<button class="smb" data-k="${k}" style="--h:${k * 60}"><img src="${face(a.id)}" alt=""><span>${esc(a[lang])}</span></button>`).join("")}</div></div>`,
      tools: toolsStd(tb("tStart", "play", t.simonStart)),
      status: esc(t.simonIntro)
    });
    bindStd(t.helpSimon, simon);
    const head = () => {
      $("#smLv").textContent = t.simonLevel(num(seq.length));
      $("#smLife").textContent = "❤️".repeat(lives) + "🤍".repeat(2 - lives);
    };
    const lit = async (k) => {
      const b = $(`.smb[data-k="${k}"]`);
      if (!b) return;
      b.classList.add("lit");
      await bite(an[k], 0.9);
      b.classList.remove("lit");
    };
    async function show() {
      busy = true;
      head();
      status(esc(t.simonListen));
      await new Promise((r) => setTimeout(r, 600));
      for (const k of seq) {
        if (!$(".sm")) return;
        await lit(k);
        await new Promise((r) => setTimeout(r, Math.max(150, 350 - seq.length * 20)));
      }
      pos = 0;
      busy = false;
      status(esc(t.simonYour));
      say(line("simonYour"));
    }
    function next() {
      seq.push(Math.random() * n | 0);
      show();
    }
    $$(".smb").forEach((b) => b.onclick = async () => {
      if (busy) return;
      const k = +b.dataset.k;
      b.classList.add("lit");
      bite(an[k], 0.6).then(() => b.classList.remove("lit"));
      if (k !== seq[pos]) {
        busy = true;
        fx.bad();
        b.classList.add("wrong");
        setTimeout(() => b.classList.remove("wrong"), 500);
        lives--;
        head();
        if (lives <= 0) {
          const lv = best;
          endCard("simon", lv >= 7 ? 3 : lv >= 4 ? 2 : 1, t.simonDone(num(lv)), simon);
          return;
        }
        status(`<span style="color:var(--found)">${esc(t.simonOops)}</span>`);
        say(line("simonOops")).then(() => setTimeout(show, 400));
        return;
      }
      pos++;
      if (pos === seq.length) {
        busy = true;
        best = seq.length;
        fx.good();
        popFace(an[k], b);
        status(esc(t.simonGood));
        setTimeout(() => levelUp(t.simonUp(num(seq.length + 1)), "⭐".repeat(Math.min(5, seq.length))).then(next), 500);
      }
    });
    on("#tStart", () => {
      if (seq.length) return;
      $("#tStart").disabled = true;
      next();
    });
    head();
  }
  function counting() {
    const t = L(), lang = set().lang, ROUNDS = 6, MAX = hard() ? 10 : 5;
    let r = 0, miss = 0;
    function round() {
      const fp = ALL.filter((a2) => a2.face).length >= 6 ? ALL.filter((a2) => a2.face) : ALL, gi = (h) => HOMEGROUPS.findIndex((g) => g.includes(h)), a0 = shuffle(fp, 1)[0], oth = shuffle(fp.filter((x) => gi(x.hab) !== gi(a0.hab)), 2), pick = [a0, ...oth.length === 2 ? oth : shuffle(fp.filter((x) => x !== a0), 2)], a = pick[0], k = 1 + Math.random() * MAX | 0, others = Math.min(MAX, 1 + Math.random() * 4 | 0);
      const items = shuffle([...Array(k)].map(() => a).concat([...Array(others)].map((_, i) => pick[1 + i % 2])));
      const cells = shuffle([...Array(20).keys()]).slice(0, items.length);
      let done = false, tapped = 0;
      frame({
        scene: "mix",
        plates: [t.gamesT, t.gCount],
        body: `${bar(r, ROUNDS)}<div class="cn"><div class="cnq"><img src="${face(a.id)}" alt=""><b>${esc(t.countQ(a[lang]))}</b></div>
        <div class="cnfield">${items.map((x, i) => {
          const c = cells[i], fx2 = (c % 5 + Math.random() * 0.5) / 4.5, fy = ((c / 5 | 0) + Math.random() * 0.5) / 3.5;
          return `<button class="cni" data-i="${i}" style="left:calc(${fx2.toFixed(3)} * (100% - var(--s)));top:calc(${fy.toFixed(3)} * (100% - var(--s)));animation-delay:${-Math.random() * 2}s"><img src="${face(x.id)}" alt=""></button>`;
        }).join("")}</div>
        <div class="cnn">${[...Array(MAX)].map((_, i) => `<button class="btn cnb" data-n="${i + 1}">${num(i + 1)}</button>`).join("")}</div></div>`,
        tools: toolsStd(),
        status: esc(t.countIntro)
      });
      bindStd(t.helpCount, counting);
      $$(".cni").forEach((b) => b.onclick = () => {
        const x = items[+b.dataset.i];
        if (x !== a) {
          fx.bad();
          b.classList.remove("wrong");
          void b.offsetWidth;
          b.classList.add("wrong");
          return;
        }
        if (b.dataset.n) return;
        tapped++;
        b.dataset.n = num(tapped);
        b.classList.add("counted");
        fx.click();
      });
      $$(".cnb").forEach((b) => b.onclick = () => {
        if (done) return;
        const v = +b.dataset.n;
        if (v !== k) {
          miss++;
          fx.bad();
          b.classList.remove("wrong");
          void b.offsetWidth;
          b.classList.add("wrong");
          status(`<span style="color:var(--found)">${esc(t.countNo)}</span>`);
          return;
        }
        done = true;
        fx.good();
        b.classList.add("right");
        $$(".cni").forEach((x) => {
          if (items[+x.dataset.i] === a) x.classList.add("glow");
          else x.classList.add("dim");
        });
        status(esc(t.countYes(num(k), a[lang])));
        Promise.all([say(nameLine(a)), new Promise((r2) => setTimeout(r2, 1800))]).then(() => {
          r++;
          if (r < ROUNDS) levelUp(L().roundUp(num(r), num(ROUNDS))).then(round);
          else endCard("count", miss === 0 ? 3 : miss <= 2 ? 2 : 1, t.tries(ROUNDS + miss, ROUNDS), counting);
        });
      });
    }
    round();
  }
  function trueFalse() {
    const t = L(), lang = set().lang, ROUNDS = 8;
    let r = 0, miss = 0;
    const first = (s) => {
      const m = s.split(/[.!؟?]/)[0];
      return m.length > 170 ? m.slice(0, 170) + "…" : m + ".";
    };
    function makeQ() {
      const a = shuffle(ALL, 1)[0], truth = Math.random() < 0.5, kind = shuffle(a.snd ? ["home", "sound", "pic"] : ["home", "pic"], 1)[0];
      if (kind === "home") {
        const h = truth ? a.hab : shuffle(Object.keys(D.habitats).filter((x) => HOMEGROUPS.findIndex((g) => g.includes(x)) !== HOMEGROUPS.findIndex((g) => g.includes(a.hab))), 1)[0];
        return { a, truth, kind, show: img(a.id), text: t.tfHome(a[lang], D.habitats[h][lang]) };
      }
      if (kind === "sound") {
        const b2 = truth ? a : shuffle(SOUNDED.filter((x) => x.id !== a.id), 1)[0];
        return { a, truth, kind, show: img(a.id), snd: b2, text: t.tfSound(a[lang]) };
      }
      const b = truth ? a : shuffle(ALL.filter((x) => x.id !== a.id), 1)[0];
      return { a, truth, kind, show: img(b.id), text: t.tfPic(a[lang]) };
    }
    function round() {
      const q = makeQ();
      let done = false;
      frame({
        scene: "mix",
        plates: [t.gamesT, t.gTF],
        body: `${bar(r, ROUNDS)}<div class="tf"><div class="tfpic"><img src="${q.show}" alt="">${q.snd ? `<button class="btn tfsnd" id="tfSnd">${I.ear}</button>` : ""}</div>
        <div class="tfq">${esc(q.text)}</div><div class="tfbtns"><button class="btn tfy" data-v="1">✔ ${t.tfYes}</button><button class="btn tfn" data-v="0">✘ ${t.tfNo}</button></div><div class="tffact" id="tfFact"></div></div>`,
        tools: toolsStd(),
        status: esc(t.tfIntro)
      });
      bindStd(t.helpTF, trueFalse);
      if (q.snd) {
        on("#tfSnd", () => playAnimal(q.snd));
        setTimeout(() => playAnimal(q.snd), 400);
      }
      $$(".tfbtns .btn").forEach((b) => b.onclick = () => {
        if (done) return;
        done = true;
        const right = b.dataset.v === "1" === q.truth;
        if (right) {
          fx.good();
          b.classList.add("right");
          popFace(q.a, $(".tfpic"));
        } else {
          miss++;
          fx.bad();
          b.classList.add("wrong");
          $(`.tfbtns [data-v="${q.truth ? 1 : 0}"]`).classList.add("right");
        }
        $(".tfpic img").src = img(q.a.id);
        $("#tfFact").innerHTML = `<b>${esc(q.a[lang])}:</b> ${esc(first(lang === "ar" ? q.a.far : q.a.fen))}`;
        status(right ? esc(t.tfRight) : `<span style="color:var(--found)">${esc(q.truth ? t.tfWasTrue : t.tfWasFalse)}</span>`);
        const nx = document.createElement("button");
        nx.className = "btn primary tfnext";
        nx.innerHTML = `${I.fwd} ${t.next}`;
        $(".tf").append(nx);
        nx.onclick = () => {
          fx.click();
          r++;
          if (r < ROUNDS) levelUp(L().roundUp(num(r), num(ROUNDS))).then(round);
          else endCard("tf", miss === 0 ? 3 : miss <= 2 ? 2 : 1, t.tfDone(ROUNDS - miss, ROUNDS), trueFalse);
        };
      });
    }
    round();
  }
  function settings() {
    const t = L(), s = set();
    const sl = (k, lab) => `<label class="line">${lab}<input type="range" min="0" max="1" step="0.05" value="${s.vol[k]}" data-v="${k}"></label>`;
    frame({
      plates: [t.setT],
      body: `<div class="form">
      <div class="line">${s.lang === "ar" ? "اللغة" : "Language"}<span class="seg"><button data-l="ar" aria-pressed="${s.lang === "ar"}">العربية</button><button data-l="en" aria-pressed="${s.lang === "en"}">English</button></span></div>
      <div class="line">${t.bgT}<span class="seg">${["nature", "music", "off"].map((m) => `<button data-bg="${m}" aria-pressed="${bgMode() === m}">${t["bg" + m[0].toUpperCase() + m.slice(1)]}</button>`).join("")}</span></div>
      ${sl("voice", t.vVoice)}${sl("animal", t.vAnimal)}${sl("fx", t.vFx)}${sl("music", t.vMusic)}
      <button class="btn msgbtn" id="gMsg">✉️ ${t.msgBtn}</button>
      <div class="row"><button class="btn" id="cr">${t.about}</button><button class="btn" id="upd">${I.renew} ${t.checkUpd}</button></div>
      <p class="note" style="text-align:center">${t.version} ${D.version}</p>${brandH()}</div>`,
      tools: homeTools()
    });
    const save = () => {
      if (!guest) persist();
    };
    $$("[data-l]").forEach((b) => b.onclick = () => {
      fx.click();
      s.lang = b.dataset.l;
      db.device.lang = s.lang;
      save();
      settings();
    });
    $$("[data-v]").forEach((r) => {
      r.oninput = () => {
        s.vol[r.dataset.v] = +r.value;
        save();
        if (r.dataset.v === "music") syncMusic();
      };
      r.onchange = () => {
        const k = r.dataset.v;
        if (k === "fx") fx.good();
        else if (k === "animal") playAnimal(BY.lion);
        else if (k === "voice") say(line("voiceTest"));
      };
    });
    $$("[data-bg]").forEach((b) => b.onclick = () => {
      fx.click();
      s.bg = b.dataset.bg;
      db.device.bg = s.bg;
      save();
      syncMusic();
      $$("[data-bg]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    });
    on("#gMsg", () => messageScreen(settings));
    on("#cr", credits);
    on("#upd", () => checkUpdate(true));
    on("#tHome", () => mainMenu());
  }
  function stats() {
    const t = L(), p = me();
    const rows = GAMES.map((g) => {
      const r = p.games[g.id] || {};
      return `<tr><td>${t[g.t]}</td><td>${r.played || 0}</td><td>${r.best ? "★".repeat(r.best) : "—"}</td></tr>`;
    }).join("");
    frame({ plates: [t.statsT, esc(p.name)], body: `<div class="form"><div class="who" style="font-size:20px"><img src="${face(p.avatar)}" alt="" style="width:56px;height:56px">${esc(p.name)}</div>
    <table class="stats"><tr><th>${t.game}</th><th>${t.played}</th><th>${t.best}</th></tr>${rows}</table>
    <p style="font-weight:700;text-align:center">${t.discovered}: ${p.seen.length} / ${ALL.length} · ${t.totalStars}: ${starsOf(p)} ★</p></div>`, tools: homeTools() });
    on("#tHome", () => mainMenu());
  }
  function credits() {
    const t = L();
    frame({ plates: [t.about], body: `<div class="credits"><div class="aboutg" dir="${t.dir}"><img src="icons/logo.svg" alt=""><div><h3>${t.name}</h3><p>${t.aboutTxt}</p>
      <p>${brandH()}</p><p><a href="${MK.site}" target="_blank" rel="noopener">🌐 ${t.mkSite}</a></p><p><button class="btn msgbtn" id="gContact">✉️ ${t.contact}</button></p></div></div>
    <h3>${t.creditsH}</h3>${D.animals.map((a) => `<p><b>${esc(a.en)}</b> — ${["img", "face", "snd", "vid"].filter((k) => a.src[k]).map((k) => `${{ img: "Photo", face: "Face photo", snd: "Sound", vid: "Video" }[k]}: ${a.src[k].page ? `<a href="${a.src[k].page}" target="_blank" rel="noopener">${esc(a.src[k].by)}</a>, ${esc(a.src[k].lic)}` : esc(a.src[k].by)}`).join(" · ")}</p>`).join("")}
    <p><b>Wadi Chess</b> — Piece faces and full-body figures: AI-generated with Google Gemini. Opening film: characters AI-generated with Google Gemini, animated with Claude; computer-made music and effects, with recorded and computer-generated voices.</p>
    <p>Media from Wikimedia Commons, Freesound and YouTube (Creative Commons and public-domain works). Pictures, sounds and clips were resized and trimmed for the game.</p></div>`, tools: homeTools() + tb("tSet", "gear", t.settings) });
    on("#tHome", () => mainMenu());
    on("#tSet", settings);
    on("#gContact", () => messageScreen(credits));
  }
  let swReg = null;
  function toast(html, btn, fn) {
    var _a;
    (_a = $(".toast")) == null ? void 0 : _a.remove();
    const d = document.createElement("div");
    d.className = "toast";
    d.innerHTML = `<span>${html}</span>${btn ? `<button class="btn" style="min-height:38px">${btn}</button>` : ""}`;
    document.body.append(d);
    if (btn) d.querySelector("button").onclick = fn;
    else setTimeout(() => d.remove(), 3500);
  }
  function offerUpdate(w) {
    toast(L().update, L().updateBtn, () => {
      w.postMessage("skip");
    });
  }
  async function checkUpdate(manual) {
    if (!swReg) return;
    try {
      await swReg.update();
    } catch (e) {
    }
    if (manual && !swReg.waiting && !swReg.installing) toast(L().upToDate);
  }
  if (false) {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
      swReg = reg;
      if (reg.waiting && navigator.serviceWorker.controller) offerUpdate(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const w = reg.installing;
        w == null ? void 0 : w.addEventListener("statechange", () => {
          if (w.state === "installed" && navigator.serviceWorker.controller) offerUpdate(w);
        });
      });
      setInterval(() => checkUpdate(), 30 * 60 * 1e3);
    }).catch(() => {
    });
    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!reloading) {
        reloading = true;
        location.reload();
      }
    });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopMusic();
      stopTalk();
      stopAnimal();
    } else {
      syncMusic();
      checkUpdate();
    }
  });
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => {
  };
  const KIT = { say, line, D, frame, tb, on, status, L, set, me, fx, ac, blip, record, persist, gamesMenu, mainMenu, homeTools, accountScreen, isFull: () => full, hush: (on2) => {
    if (on2) stopTalk();
    hushAmb(on2);
  } };
  window.__wadi = { db, me, solo, xo, detail, catalog, mainMenu, gamesMenu, signIn, settings, KIT };
  splash();
})();
;
(() => {
  "use strict";
  const RC = (i) => [i >> 3, i & 7], SQ = (r, c) => r * 8 + c, IN = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
  const KN = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]], KG = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  const DI = [[-1, -1], [-1, 1], [1, -1], [1, 1]], OR = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  let uid = 0;
  function initial() {
    const b = Array(64).fill(null), back = "rnbqkbnr";
    for (let c = 0; c < 8; c++) {
      b[SQ(0, c)] = { c: "b", t: back[c], id: ++uid };
      b[SQ(1, c)] = { c: "b", t: "p", id: ++uid };
      b[SQ(6, c)] = { c: "w", t: "p", id: ++uid };
      b[SQ(7, c)] = { c: "w", t: back[c], id: ++uid };
    }
    return { b, turn: "w", cr: { wK: 1, wQ: 1, bK: 1, bQ: 1 }, ep: -1, half: 0 };
  }
  const other = (c) => c === "w" ? "b" : "w";
  function attacked(b, sq, by) {
    const [r, c] = RC(sq);
    const pr = by === "w" ? r + 1 : r - 1;
    for (const dc of [-1, 1]) if (IN(pr, c + dc)) {
      const p = b[SQ(pr, c + dc)];
      if (p && p.c === by && p.t === "p") return true;
    }
    for (const [dr, dc] of KN) if (IN(r + dr, c + dc)) {
      const p = b[SQ(r + dr, c + dc)];
      if (p && p.c === by && p.t === "n") return true;
    }
    for (const [dr, dc] of KG) if (IN(r + dr, c + dc)) {
      const p = b[SQ(r + dr, c + dc)];
      if (p && p.c === by && p.t === "k") return true;
    }
    for (const [ds, ts] of [[DI, "bq"], [OR, "rq"]]) for (const [dr, dc] of ds) {
      let rr = r + dr, cc = c + dc;
      while (IN(rr, cc)) {
        const p = b[SQ(rr, cc)];
        if (p) {
          if (p.c === by && ts.includes(p.t)) return true;
          break;
        }
        rr += dr;
        cc += dc;
      }
    }
    return false;
  }
  const kingSq = (b, c) => b.findIndex((p) => p && p.c === c && p.t === "k");
  const inCheck = (st, c) => attacked(st.b, kingSq(st.b, c), other(c));
  function pseudo(st) {
    var _a, _b;
    const b = st.b, me = st.turn, out = [];
    const add = (f, t, extra) => out.push(Object.assign({ f, t, p: b[f], x: b[t], xs: t }, extra));
    for (let f = 0; f < 64; f++) {
      const p = b[f];
      if (!p || p.c !== me) continue;
      const [r, c] = RC(f);
      if (p.t === "p") {
        const d = me === "w" ? -1 : 1, last = me === "w" ? 0 : 7, start = me === "w" ? 6 : 1;
        const push = (t, extra) => {
          if (RC(t)[0] === last) for (const pr of "qrbn") add(f, t, { ...extra, pr });
          else add(f, t, extra);
        };
        if (IN(r + d, c) && !b[SQ(r + d, c)]) {
          push(SQ(r + d, c));
          if (r === start && !b[SQ(r + 2 * d, c)]) add(f, SQ(r + 2 * d, c), { dbl: 1 });
        }
        for (const dc of [-1, 1]) if (IN(r + d, c + dc)) {
          const t = SQ(r + d, c + dc), q = b[t];
          if (q && q.c !== me) push(t);
          else if (t === st.ep) {
            const xs = SQ(r, c + dc);
            out.push({ f, t, p, x: b[xs], xs, ep: 1 });
          }
        }
      } else if (p.t === "n" || p.t === "k") {
        for (const [dr, dc] of p.t === "n" ? KN : KG) if (IN(r + dr, c + dc)) {
          const t = SQ(r + dr, c + dc);
          if (!b[t] || b[t].c !== me) add(f, t);
        }
        if (p.t === "k") {
          const row = me === "w" ? 7 : 0;
          if (f === SQ(row, 4) && !attacked(b, f, other(me))) {
            if (st.cr[me + "K"] && !b[SQ(row, 5)] && !b[SQ(row, 6)] && ((_a = b[SQ(row, 7)]) == null ? void 0 : _a.t) === "r" && !attacked(b, SQ(row, 5), other(me)) && !attacked(b, SQ(row, 6), other(me))) add(f, SQ(row, 6), { cs: "K" });
            if (st.cr[me + "Q"] && !b[SQ(row, 3)] && !b[SQ(row, 2)] && !b[SQ(row, 1)] && ((_b = b[SQ(row, 0)]) == null ? void 0 : _b.t) === "r" && !attacked(b, SQ(row, 3), other(me)) && !attacked(b, SQ(row, 2), other(me))) add(f, SQ(row, 2), { cs: "Q" });
          }
        }
      } else for (const [dr, dc] of p.t === "b" ? DI : p.t === "r" ? OR : [...DI, ...OR]) {
        let rr = r + dr, cc = c + dc;
        while (IN(rr, cc)) {
          const t = SQ(rr, cc);
          if (b[t]) {
            if (b[t].c !== me) add(f, t);
            break;
          }
          add(f, t);
          rr += dr;
          cc += dc;
        }
      }
    }
    return out;
  }
  function apply(st, m) {
    const b = st.b.slice(), me = st.turn, cr = { ...st.cr };
    b[m.xs] = null;
    b[m.f] = null;
    b[m.t] = m.pr ? { ...m.p, t: m.pr } : m.p;
    if (m.cs) {
      const row = me === "w" ? 7 : 0, [rf, rt] = m.cs === "K" ? [7, 5] : [0, 3];
      b[SQ(row, rt)] = b[SQ(row, rf)];
      b[SQ(row, rf)] = null;
    }
    if (m.p.t === "k") {
      cr[me + "K"] = 0;
      cr[me + "Q"] = 0;
    }
    for (const [s, k] of [[63, "wK"], [56, "wQ"], [7, "bK"], [0, "bQ"]]) if (m.f === s || m.t === s) cr[k] = 0;
    return { b, turn: other(me), cr, ep: m.dbl ? (m.f + m.t) / 2 : -1, half: m.p.t === "p" || m.x ? 0 : st.half + 1 };
  }
  const legal = (st) => pseudo(st).filter((m) => {
    const n = apply(st, m);
    return !attacked(n.b, kingSq(n.b, st.turn), n.turn);
  });
  const keyOf = (st) => st.b.map((p) => p ? p.c === "w" ? p.t.toUpperCase() : p.t : ".").join("") + st.turn + Object.values(st.cr).join("") + st.ep;
  function insufficient(b) {
    const ps = b.filter((p) => p && p.t !== "k");
    if (!ps.length) return true;
    if (ps.length === 1 && "bn".includes(ps[0].t)) return true;
    return false;
  }
  function evaluate(st) {
    let s = 0;
    for (let i = 0; i < 64; i++) {
      const p = st.b[i];
      if (!p) continue;
      const [r, c] = RC(i);
      let v = VAL[p.t];
      const cen = 3.5 - Math.abs(c - 3.5) + (3.5 - Math.abs(r - 3.5));
      if (p.t === "p") v += (p.c === "w" ? 6 - r : r - 1) * 9 + (c > 1 && c < 6 ? 6 : 0);
      else if (p.t === "n" || p.t === "b") v += cen * 7;
      else if (p.t === "q") v += cen * 2;
      else if (p.t === "k") v += (p.c === "w" ? r === 7 : r === 0) ? 12 : -8;
      s += p.c === "w" ? v : -v;
    }
    return st.turn === "w" ? s : -s;
  }
  function order(ms) {
    return ms.sort((a, b) => (b.x ? VAL[b.x.t] * 10 - VAL[b.p.t] : 0) + (b.pr ? 800 : 0) - ((a.x ? VAL[a.x.t] * 10 - VAL[a.p.t] : 0) + (a.pr ? 800 : 0)));
  }
  function search(st, d, al, be, ply) {
    const ms = legal(st);
    if (!ms.length) return inCheck(st, st.turn) ? -1e5 + ply : 0;
    if (d === 0) return evaluate(st);
    let best = -1e9;
    for (const m of order(ms)) {
      const v = -search(apply(st, m), d - 1, -be, -al, ply + 1);
      if (v > best) best = v;
      if (v > al) al = v;
      if (al >= be) break;
    }
    return best;
  }
  function think(st, level) {
    const ms = order(legal(st));
    if (!ms.length) return null;
    const depth = level === 0 ? 1 : level === 1 ? 2 : 3;
    const scored = ms.map((m) => ({ m, v: -search(apply(st, m), depth - 1, -1e9, 1e9, 1) }));
    scored.sort((a, b) => b.v - a.v);
    if (level === 0) {
      const ok = scored.filter((s) => s.v >= scored[0].v - 150);
      return ok[Math.random() * ok.length | 0].m;
    }
    const top = scored.filter((s) => s.v >= scored[0].v - (level === 1 ? 25 : 5));
    return top[Math.random() * top.length | 0].m;
  }
  const W = {
    ar: {
      title: "شطرنج الوادي",
      day: "فريق النهار",
      night: "فريق الليل",
      two: "لاعبَين على نفس الجهاز",
      cpu: "ضد الكمبيوتر",
      online: "أونلاين مع صاحبك",
      soon: "قريباً",
      level: "المستوى",
      lv: ["سهل", "متوسط", "صعب"],
      side: "تلعب بـ",
      start: "يلّا نلعب",
      turn: (t) => `دور ${t}`,
      check: (t) => `كش! ملك ${t} في خطر`,
      thinking: "الكمبيوتر بيفكّر…",
      mate: (t) => `كش مات! فاز ${t}`,
      stale: "تعادل: مفيش حركة تنفع والملك مش في خطر",
      draw50: "تعادل: خمسين حركة من غير أكل",
      draw3: "تعادل: نفس الوضع اتكرر 3 مرات",
      drawMat: "تعادل: مفيش قطع تكفي للكش مات",
      undo: "رجوع خطوة",
      flip: "اقلب اللوحة",
      newG: "لعبة جديدة",
      promo: "السرقاط وصل للآخر! يتحوّل لإيه؟",
      youWin: "برافو! كسبت الكمبيوتر",
      youLose: "الكمبيوتر كسب المرة دي… جرّب تاني",
      again: "العب تاني",
      setup: "اختيار اللعبة",
      skip: "اضغط للتخطي",
      names: { k: "الملك: أسد", q: "الوزير: لبؤة", b: "الفيل: فيل", n: "الحصان: حصان", r: "الطابية: وحيد القرن", p: "العسكري: سرقاط" },
      help: "كل فريق عنده 16 حيوان. الأسد هو الملك: خطوة واحدة في أي اتجاه، ولازم تحميه. اللبؤة (الوزير) تجري في أي خط مستقيم أو مايل. الفيل يمشي مايل بس. وحيد القرن (الطابية) يندفع في خط مستقيم. الحصان يقفز على شكل حرف L ويعدّي فوق الحيوانات. السرقاط (العسكري) يمشي لقدّام خطوة (أو خطوتين أول مرة) وياكل مايل، ولو وصل للآخر يتحوّل لحيوان أكبر. اضغط على حيوانك تشوف النقط اللي يقدر يروحها، وبعدين اضغط على المربع. لو الأسد بتاع خصمك اتحاصر ومالوش مهرب: كش مات وتكسب!",
      locked: "شطرنج الوادي ضمن الاشتراك. سجّل دخولك بجوجل وافتح كل اللعبة."
    },
    en: {
      title: "Wadi Chess",
      day: "Team Day",
      night: "Team Night",
      two: "Two players, one device",
      cpu: "Against the computer",
      online: "Online with a friend",
      soon: "Coming soon",
      level: "Level",
      lv: ["Easy", "Medium", "Hard"],
      side: "You play",
      start: "Let's play",
      turn: (t) => `${t} to move`,
      check: (t) => `Check! ${t}'s king is in danger`,
      thinking: "The computer is thinking…",
      mate: (t) => `Checkmate! ${t} wins`,
      stale: "Draw: no legal move, and the king is not in check",
      draw50: "Draw: fifty moves without a capture",
      draw3: "Draw: the same position three times",
      drawMat: "Draw: not enough pieces to checkmate",
      undo: "Undo",
      flip: "Flip board",
      newG: "New game",
      promo: "The meerkat reached the end! What will it become?",
      youWin: "Well done! You beat the computer",
      youLose: "The computer won this time… try again",
      again: "Play again",
      setup: "Choose a game",
      skip: "Tap to skip",
      names: { k: "King: lion", q: "Queen: lioness", b: "Bishop: elephant", n: "Knight: horse", r: "Rook: rhino", p: "Pawn: meerkat" },
      help: "Each team has 16 animals. The lion is the king: one step any way, and you must keep it safe. The lioness (queen) runs any distance straight or diagonally. The elephant (bishop) walks diagonally. The rhino (rook) charges in straight lines. The horse (knight) jumps in an L and hops over animals. The meerkat (pawn) walks forward one square (two on its first move) and captures diagonally; at the far end it becomes a bigger animal. Tap your animal to see where it can go, then tap the square. Trap the other lion with no escape: checkmate, you win!",
      locked: "Wadi Chess is part of the subscription. Sign in with Google to open the whole game."
    }
  };
  window.WadiChess = function(K) {
    const lang = K.set().lang, T = W[lang], D = K.D, $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cv = D.cv || "1", art = (c, t, e) => `media/chess/${c}${t}_${e}.webp?v=${cv}`;
    const team = (c) => c === "w" ? T.day : T.night;
    if (!K.isFull()) {
      K.frame({ plates: [K.L().gamesT, T.title], body: `<div class="dlg" style="margin:8vh auto 0;max-width:520px"><h3>${T.title}</h3><div class="pad" style="text-align:center"><p style="font-size:20px">${T.locked}</p><div class="row" style="justify-content:center"><button class="btn primary" id="cOpen">${K.L().openAll}</button><button class="btn" id="cBack">${K.L().gamesMenu}</button></div></div></div>`, tools: K.homeTools() });
      K.on("#cOpen", () => K.accountScreen());
      K.on("#cBack", () => K.gamesMenu());
      K.on("#tHome", () => K.mainMenu());
      return;
    }
    const cfg = Object.assign({ mode: "cpu", level: 0, side: "w" }, K.me().chess || {});
    const SRC = { k: "lion", q: "lion", b: "elephant", n: "horse", r: "rhino" }, bufs = {};
    async function buf(id) {
      if (bufs[id] !== void 0) return bufs[id];
      const a = K.ac();
      if (!a) return null;
      bufs[id] = null;
      try {
        const r = await fetch(`media/snd/${id}.mp3?v=${D.mv[id] || 1}`);
        const b = await a.decodeAudioData(await r.arrayBuffer());
        const ch = b.getChannelData(0);
        let mx = 0;
        for (let i = 0; i < ch.length; i += 64) mx = Math.max(mx, Math.abs(ch[i]));
        let on = 0;
        for (let i = 0; i < ch.length; i += 64) if (Math.abs(ch[i]) > mx * 0.25) {
          on = i / b.sampleRate;
          break;
        }
        bufs[id] = { b, on: Math.max(0, on - 0.03) };
      } catch (e) {
      }
      return bufs[id];
    }
    Object.values(SRC).forEach(buf);
    async function voice(p, { dur = 1.1, loud = 1 } = {}) {
      const v = K.set().vol.animal * loud;
      if (!v) return;
      if (p.t === "p") {
        [2100, 2600, 2300].forEach((f, i) => K.blip(f * (p.c === "b" ? 0.85 : 1), 0.05, "sine", 1.4 * loud, i * 0.07, f * 0.2));
        return;
      }
      const s = await buf(SRC[p.t]), a = K.ac();
      if (!s || !a) return;
      const src = a.createBufferSource(), g = a.createGain();
      src.buffer = s.b;
      src.playbackRate.value = (p.t === "q" ? 1.28 : 1) * (p.c === "b" ? 0.9 : 1);
      const t = a.currentTime;
      g.gain.setValueAtTime(v, t);
      g.gain.setTargetAtTime(0, t + dur - 0.25, 0.08);
      src.connect(g).connect(a.destination);
      src.start(t, s.on, dur + 0.4);
    }
    const thud = () => {
      K.blip(90, 0.18, "sine", 2, 0, 40);
      K.blip(140, 0.08, "square", 0.6);
    };
    let st, hist, keys, over, sel, moves, busy, flip, lastMv, capt, els, timer;
    function reset() {
      uid = 0;
      st = initial();
      hist = [];
      keys = [keyOf(st)];
      over = null;
      sel = -1;
      moves = [];
      busy = false;
      lastMv = null;
      capt = { w: [], b: [] };
      flip = cfg.mode === "cpu" && cfg.side === "b";
    }
    const human = (c) => cfg.mode === "two" || c === cfg.side;
    function setup() {
      clearTimeout(timer);
      const seg = (name, opts, cur) => `<span class="seg" role="group">${opts.map(([v, l]) => `<button aria-pressed="${cur === v}" data-${name}="${v}">${l}</button>`).join("")}</span>`;
      K.frame({
        plates: [K.L().gamesT, T.title],
        body: `<div class="chset">
      <div class="armies"><img src="${art("w", "k", "body")}" alt=""><img src="${art("w", "q", "body")}" alt=""><span>⚔</span><img src="${art("b", "q", "body")}" alt=""><img src="${art("b", "k", "body")}" alt=""></div>
      <div class="modes"><button class="btn ${cfg.mode === "two" ? "primary" : ""}" data-mode="two">👥 ${T.two}</button><button class="btn ${cfg.mode === "cpu" ? "primary" : ""}" data-mode="cpu">💻 ${T.cpu}</button><button class="btn" disabled>🌐 ${T.online} · ${T.soon}</button></div>
      ${cfg.mode === "cpu" ? `<div class="opts"><span>${T.level}: ${seg("lv", T.lv.map((l, i) => [i, l]), cfg.level)}</span><span>${T.side}: ${seg("sd", [["w", "☀ " + T.day], ["b", "☾ " + T.night]], cfg.side)}</span></div>` : ""}
      <button class="btn primary big1" id="cGo">${T.start}</button>
      <div class="legend">${"kqbnrp".split("").map((t) => `<span><img src="${art("w", t, "n")}" alt="">${T.names[t]}</span>`).join("")}</div></div>`,
        tools: K.tb("tHelp", "help", K.L().help) + '<span class="grow"></span>' + K.tb("tGames", "grid", K.L().gamesMenu) + K.homeTools(),
        status: T.title
      });
      const save = () => {
        K.me().chess = { ...cfg };
        K.persist();
      };
      $$("[data-mode]").forEach((b) => b.onclick = () => {
        K.fx.click();
        cfg.mode = b.dataset.mode;
        save();
        setup();
      });
      $$("[data-lv]").forEach((b) => b.onclick = () => {
        K.fx.click();
        cfg.level = +b.dataset.lv;
        save();
        setup();
      });
      $$("[data-sd]").forEach((b) => b.onclick = () => {
        K.fx.click();
        cfg.side = b.dataset.sd;
        save();
        setup();
      });
      K.on("#cGo", () => {
        save();
        reset();
        draw();
        introVideo().then((fb) => fb ? royal() : null).then(() => opening(true));
      });
      K.on("#tHelp", () => K.status(T.help));
      K.on("#tGames", () => K.gamesMenu());
      K.on("#tHome", () => K.mainMenu());
    }
    const xy = (i) => {
      let [r, c] = RC(i);
      if (flip) {
        r = 7 - r;
        c = 7 - c;
      }
      return [c, r];
    };
    const place = (el, i) => {
      const [x, y] = xy(i);
      el.style.left = x * 12.5 + "%";
      el.style.top = y * 12.5 + "%";
    };
    const face = (el, e) => {
      const p = el._p;
      el.src = art(p.c, p.t, e);
    };
    function draw() {
      K.frame({
        scene: null,
        plates: [K.L().gamesT, T.title],
        body: `<div class="chess" dir="ltr">
        <div class="tray" id="trT"></div>
        <div class="cbw" id="cbw"><div class="cb" id="cb">${Array.from({ length: 64 }, (_, k) => {
          const r = k >> 3, c = k & 7;
          return `<button class="sq ${(r + c) % 2 ? "d" : "l"}" data-k="${k}" aria-label="${"abcdefgh"[c]}${8 - r}"></button>`;
        }).join("")}</div><div class="stars"></div><div class="pcs" id="pcs"></div></div>
        <div class="tray" id="trB"></div></div>`,
        tools: K.tb("tUndo", "renew", T.undo) + K.tb("tFlip", "globe", T.flip) + K.tb("tHelp", "help", K.L().help) + '<span class="grow"></span>' + K.tb("tNew", "grid", T.newG) + K.homeTools(),
        status: ""
      });
      $("#tUndo").innerHTML = "↶";
      $("#tFlip").innerHTML = "⇅";
      $("#tNew").innerHTML = "♞";
      els = {};
      const pcs = $("#pcs");
      st.b.forEach((p, i) => {
        if (!p) return;
        const el = document.createElement("img");
        el.className = "pc " + p.c;
        el.alt = "";
        el._p = p;
        el.style.animationDelay = (-Math.random() * 3).toFixed(2) + "s";
        face(el, "n");
        place(el, i);
        pcs.append(el);
        els[p.id] = el;
      });
      $$("#cb .sq").forEach((s) => s.onclick = () => tap(sqAt(+s.dataset.k)));
      K.on("#tUndo", undo);
      K.on("#tFlip", () => {
        if (busy) return;
        flip = !flip;
        relayout();
      });
      K.on("#tHelp", () => K.status(T.help));
      K.on("#tNew", () => setup());
      K.on("#tHome", () => {
        clearTimeout(timer);
        K.mainMenu();
      });
      relayout();
      sky();
      worries();
      life();
    }
    const sqAt = (k) => {
      let r = k >> 3, c = k & 7;
      if (flip) {
        r = 7 - r;
        c = 7 - c;
      }
      return SQ(r, c);
    };
    function relayout() {
      st.b.forEach((p, i) => {
        if (p && els[p.id]) place(els[p.id], i);
      });
      $$("#cb .sq").forEach((s) => {
        const i = sqAt(+s.dataset.k), [r, c] = RC(i);
        s.setAttribute("aria-label", "abcdefgh"[c] + (8 - r));
      });
      marks();
      trays();
    }
    function trays() {
      const h = (c) => capt[c].map((p) => `<img src="${art(p.c, p.t, "a")}" alt="">`).join("");
      const top = flip ? "w" : "b", bot = flip ? "b" : "w";
      $("#trT").innerHTML = `<span class="tw ${top}">${team(top)}</span>${h(top)}`;
      $("#trB").innerHTML = `<span class="tw ${bot}">${team(bot)}</span>${h(bot)}`;
    }
    function marks() {
      const k = (i) => $(`#cb .sq[data-k="${(() => {
        const [x, y] = xy(i);
        return y * 8 + x;
      })()}"]`);
      $$("#cb .sq").forEach((s) => s.className = s.className.replace(/ (sel|dot|cap|last|chk)/g, ""));
      if (lastMv) {
        k(lastMv.f).classList.add("last");
        k(lastMv.t).classList.add("last");
      }
      if (sel >= 0) {
        k(sel).classList.add("sel");
        moves.filter((m) => m.f === sel).forEach((m) => k(m.t).classList.add(m.x ? "cap" : "dot"));
      }
      if (!over && inCheck(st, st.turn)) k(kingSq(st.b, st.turn)).classList.add("chk");
    }
    function say() {
      if (over) {
        K.status(over.text);
        return;
      }
      const chk = inCheck(st, st.turn);
      K.status(`<span class="tdot ${st.turn}"></span> ${chk ? T.check(team(st.turn)) : !human(st.turn) ? T.thinking : T.turn(team(st.turn))}`);
    }
    function tap(i) {
      if (busy || over || !human(st.turn)) return;
      const p = st.b[i];
      if (sel >= 0) {
        const ms = moves.filter((m) => m.f === sel && m.t === i);
        if (ms.length) {
          if (ms[0].pr) return promote(ms);
          return go(ms[0]);
        }
      }
      const unsel = () => {
        if (sel >= 0 && st.b[sel]) {
          const e = els[st.b[sel].id];
          e.classList.remove("selp");
          face(e, e.classList.contains("worried") ? "a" : "n");
        }
      };
      if (p && p.c === st.turn) {
        unsel();
        sel = i;
        moves = legal(st);
        K.fx.click();
        face(els[p.id], "h");
        els[p.id].classList.add("selp");
      } else {
        unsel();
        sel = -1;
      }
      marks();
    }
    function promote(ms) {
      var _a;
      const c = st.turn;
      (_a = document.querySelector(".askbox")) == null ? void 0 : _a.remove();
      const o = document.createElement("div");
      o.className = "askbox";
      o.innerHTML = `<div class="dlg"><h3>${T.promo}</h3><div class="pad promo">${"qrbn".split("").map((t) => `<button class="btn" data-t="${t}"><img src="${art(c, t, "h")}" alt=""><span>${T.names[t]}</span></button>`).join("")}</div></div>`;
      document.body.append(o);
      o.querySelectorAll("[data-t]").forEach((b) => b.onclick = () => {
        K.fx.click();
        o.remove();
        go(ms.find((m) => m.pr === b.dataset.t));
      });
    }
    async function go(m) {
      busy = true;
      sel = -1;
      $$(".pc.selp,.pc.worried").forEach((e) => {
        e.classList.remove("selp", "worried");
        face(e, "n");
      });
      hist.push({ st, capt: { w: [...capt.w], b: [...capt.b] }, lastMv });
      const before = st;
      st = apply(st, m);
      keys.push(keyOf(st));
      lastMv = m;
      marks();
      await animateMove(before, m);
      if (m.x) {
        capt[m.p.c].push(m.x);
        trays();
      }
      const ms = legal(st), chk = inCheck(st, st.turn);
      if (!ms.length) over = chk ? { win: other(st.turn), text: T.mate(team(other(st.turn))) } : { text: T.stale };
      else if (st.half >= 100) over = { text: T.draw50 };
      else if (keys.filter((k) => k === keys[keys.length - 1]).length >= 3) over = { text: T.draw3 };
      else if (insufficient(st.b)) over = { text: T.drawMat };
      marks();
      say();
      sky();
      if (chk && !over) {
        bubble(kingSq(st.b, st.turn), lang === "ar" ? "كش!" : "Check!", "chkb");
        await roar(st.turn);
      }
      worries();
      busy = false;
      if (over) return finish();
      if (!human(st.turn)) timer = setTimeout(cpu, 350);
    }
    function cpu() {
      if (over) return;
      say();
      setTimeout(() => {
        const m = think(st, cfg.level);
        if (m) go(m);
      }, 60);
    }
    function undo() {
      var _a;
      if (busy || !hist.length) return;
      clearTimeout(timer);
      const back = () => {
        const h = hist.pop();
        st = h.st;
        capt = h.capt;
        lastMv = h.lastMv;
        keys.pop();
      };
      back();
      if (cfg.mode === "cpu") while (hist.length && !human(st.turn)) back();
      over = null;
      sel = -1;
      K.fx.click();
      (_a = document.querySelector(".chwin")) == null ? void 0 : _a.remove();
      draw();
      say();
      if (!human(st.turn)) timer = setTimeout(cpu, 350);
    }
    const sz = () => $("#cbw").getBoundingClientRect().width / 8;
    const bubble = (i, txt, cls = "") => {
      if (still) return;
      const [x, y] = xy(i), b = document.createElement("div");
      b.className = "bub " + cls;
      b.textContent = txt;
      Object.assign(b.style, { left: (x + 0.5) * 12.5 + "%", top: y * 12.5 + "%" });
      $("#cbw").append(b);
      b.animate([{ transform: "translate(-50%,-60%) scale(0)", opacity: 0 }, { transform: "translate(-50%,-110%) scale(1.15)", opacity: 1, offset: 0.25 }, { transform: "translate(-50%,-100%) scale(1)", opacity: 1, offset: 0.8 }, { transform: "translate(-50%,-130%) scale(.9)", opacity: 0 }], { duration: cls ? 1600 : 1200, easing: "ease-out" }).onfinish = () => b.remove();
    };
    const BOOM = { ar: ["بوم!", "هوب!", "طاخ!", "واو!"], en: ["POW!", "BAM!", "WHAM!", "BOOM!"] };
    function burst(i) {
      if (still) return;
      const [x, y] = xy(i), d = document.createElement("div");
      d.className = "burst";
      d.innerHTML = `<svg viewBox="-50 -50 100 100"><polygon points="${Array.from({ length: 24 }, (_, k) => {
        const r = k % 2 ? 24 : 48, a = k * Math.PI / 12;
        return (Math.cos(a) * r).toFixed(1) + "," + (Math.sin(a) * r).toFixed(1);
      }).join(" ")}" fill="#ffd23f" stroke="#e63946" stroke-width="4"/></svg><b>${BOOM[lang][Math.random() * 4 | 0]}</b>`;
      Object.assign(d.style, { left: (x + 0.5) * 12.5 + "%", top: (y + 0.5) * 12.5 + "%" });
      $("#cbw").append(d);
      d.animate([{ transform: "translate(-50%,-50%) scale(0) rotate(-30deg)" }, { transform: "translate(-50%,-50%) scale(1.25) rotate(8deg)", offset: 0.3 }, { transform: "translate(-50%,-50%) scale(1) rotate(0)", offset: 0.7, opacity: 1 }, { transform: "translate(-50%,-50%) scale(1.1)", opacity: 0 }], { duration: 950 }).onfinish = () => d.remove();
    }
    function prints(m) {
      if (still || m.p.t === "n") return;
      const [a, b] = xy(m.f), [c, d] = xy(m.t), n = Math.max(Math.abs(c - a), Math.abs(d - b)), ang = Math.atan2(d - b, c - a), deg = ang * 180 / Math.PI + 90;
      for (let k = 0; k < n; k++) {
        const f = (k + 0.5) / n, side = (k % 2 ? 1 : -1) * 0.13, e = document.createElement("i");
        e.className = "print " + m.p.t;
        e.textContent = m.p.t === "b" || m.p.t === "r" ? "●" : "🐾";
        Object.assign(e.style, { left: (a + (c - a) * f + 0.5 - side * Math.sin(ang)) * 12.5 + "%", top: (b + (d - b) * f + 0.5 + side * Math.cos(ang)) * 12.5 + "%", transform: `translate(-50%,-50%) rotate(${deg}deg)` });
        setTimeout(() => {
          const w = $("#cbw");
          if (!w) return;
          w.append(e);
          e.animate([{ opacity: 0 }, { opacity: 0.6, offset: 0.12 }, { opacity: 0 }], { duration: 2800 }).onfinish = () => e.remove();
        }, k * 110 + 80);
      }
    }
    function worries() {
      $$(".pc.worried").forEach((e) => {
        e.classList.remove("worried");
        if (!e.classList.contains("moving")) face(e, "n");
      });
      if (over || !human(st.turn)) return;
      const me = st.turn, op = other(me);
      st.b.forEach((p, i) => {
        if (!p || p.c !== me || p.t === "k") return;
        if (attacked(st.b, i, op) && (!attacked(st.b, i, me) || VAL[p.t] >= 500)) {
          const e = els[p.id];
          if (e) {
            e.classList.add("worried");
            face(e, "a");
          }
        }
      });
    }
    function sky() {
      const w = $("#cbw");
      if (!w) return;
      w.classList.toggle("night", st.turn === "b");
      w.classList.toggle("day", st.turn === "w");
    }
    let lifeT = 0;
    function life() {
      clearInterval(lifeT);
      if (still) return;
      let n = 0;
      lifeT = setInterval(() => {
        if (!$("#cbw")) {
          clearInterval(lifeT);
          return;
        }
        n++;
        if (!busy) {
          const idle = Object.values(els).filter((e2) => e2.isConnected && !/worried|selp|moving/.test(e2.className));
          const e = idle[Math.random() * idle.length | 0];
          if (e) {
            face(e, "h");
            e.animate([{ translate: "0 0" }, { translate: "0 -18%" }, { translate: "0 0" }, { translate: "0 -9%" }, { translate: "0 0" }], { duration: 700, easing: "ease-out" });
            setTimeout(() => {
              if (!/worried|selp|moving/.test(e.className)) face(e, "n");
            }, 1100);
          }
        }
        if (n % 5 === 0) visitor();
      }, 2e3);
    }
    function visitor() {
      const w = $("#cbw");
      if (!w) return;
      const b = document.createElement("i");
      b.className = "bfly";
      b.textContent = ["🦋", "🐦", "🐝", "🦋"][Math.random() * 4 | 0];
      const W2 = w.clientWidth, H = w.clientHeight, y0 = Math.random() * H * 0.8, dir = Math.random() < 0.5 ? 1 : -1, kf = [];
      for (let k = 0; k <= 12; k++) {
        const f = k / 12;
        kf.push({ transform: `translate(${dir > 0 ? -40 + f * (W2 + 80) : W2 + 40 - f * (W2 + 80)}px,${y0 + Math.sin(f * Math.PI * 3) * H * 0.07}px) scaleX(${dir > 0 ? -1 : 1})` });
      }
      w.append(b);
      b.animate(kf, { duration: 5500, easing: "linear" }).onfinish = () => b.remove();
    }
    function confetti(host) {
      if (still) return () => {
      };
      const cv2 = document.createElement("canvas");
      cv2.className = "conf";
      host.prepend(cv2);
      const g = cv2.getContext("2d"), W2 = cv2.width = innerWidth, H = cv2.height = innerHeight;
      const COL = ["#e9c46a", "#e76f51", "#2a9d8f", "#f4a261", "#8ab17d", "#e63946", "#457b9d", "#ffffff"];
      const P = Array.from({ length: 180 }, () => ({ x: Math.random() * W2, y: -20 - Math.random() * H * 0.8, vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 3, r: 4 + Math.random() * 5, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3, c: COL[Math.random() * COL.length | 0] }));
      let raf = 0;
      const step = () => {
        g.clearRect(0, 0, W2, H);
        for (const p of P) {
          p.x += p.vx + Math.sin(p.a) * 0.6;
          p.y += p.vy;
          p.a += p.va;
          if (p.y > H + 20) {
            p.y = -20;
            p.x = Math.random() * W2;
          }
          g.save();
          g.translate(p.x, p.y);
          g.rotate(p.a);
          g.fillStyle = p.c;
          g.fillRect(-p.r, -p.r / 2, p.r * 2, p.r * Math.abs(Math.cos(p.a)) + 1);
          g.restore();
        }
        raf = requestAnimationFrame(step);
      };
      step();
      return () => cancelAnimationFrame(raf);
    }
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    function dust(i, n = 6, big = 1) {
      if (still) return;
      const [x, y] = xy(i), s = sz(), L = $("#cbw");
      for (let k = 0; k < n; k++) {
        const d = document.createElement("i");
        d.className = "dust";
        const a = Math.random() * Math.PI * 2, r = s * (0.25 + Math.random() * 0.35) * big;
        Object.assign(d.style, { left: (x + 0.5) * 12.5 + "%", top: (y + 0.8) * 12.5 + "%", width: s * 0.32 * big + "px", height: s * 0.32 * big + "px" });
        L.append(d);
        d.animate([{ transform: "translate(-50%,-50%) scale(.3)", opacity: 0.9 }, { transform: `translate(calc(-50% + ${Math.cos(a) * r}px),calc(-50% + ${Math.sin(a) * r * 0.5 - s * 0.1}px)) scale(1.4)`, opacity: 0 }], { duration: 600 + Math.random() * 300, easing: "ease-out" }).onfinish = () => d.remove();
      }
    }
    function shake(k = 1) {
      if (still) return;
      $("#cbw").animate([0, 1, 2, 3, 4, 5].map((j) => ({ transform: `translate(${(j % 2 ? 1 : -1) * 3 * k}px,${(j % 3 - 1) * 2 * k}px)` })).concat([{ transform: "none" }]), { duration: 380 });
    }
    async function knock(el, vx, vy, how, by) {
      var _a;
      face(el, "a");
      if (still) {
        el.remove();
        return;
      }
      const s = sz();
      const tray = $(by === (flip ? "w" : "b") ? "#trT" : "#trB");
      if (how === "stomp") {
        await el.animate([{ transform: "none" }, { transform: "scale(1.15,.25) translateY(40%)", opacity: 1 }, { transform: "scale(1.2,.1) translateY(60%)", opacity: 0 }], { duration: 500, easing: "ease-in" }).finished;
      } else if (how === "bite") {
        await el.animate([{ transform: "rotate(0)" }, { transform: "rotate(-12deg)" }, { transform: "rotate(12deg)" }, { transform: "rotate(-8deg)" }, { transform: "translateY(30%) rotate(80deg)", opacity: 0 }], { duration: 600 }).finished;
      } else {
        const a = el.getBoundingClientRect(), t = tray.getBoundingClientRect(), last = (_a = tray.lastElementChild) == null ? void 0 : _a.getBoundingClientRect(), tx = (last ? last.right + 4 : t.left + 80) - a.left - a.width * 0.3, ty = t.top + t.height / 2 - a.top - a.height / 2, up = s * (how === "charge" ? 2.6 : 1.8);
        await el.animate([{ transform: "none" }, { transform: `translate(${vx >= 0 ? s * 0.4 : -s * 0.4}px,${-s * 0.4}px) rotate(${vx >= 0 ? 40 : -40}deg) scale(1.1)`, offset: 0.15 }, { transform: `translate(${tx * 0.5}px,${Math.min(ty, 0) * 0.5 - up}px) rotate(400deg) scale(.8)`, offset: 0.55 }, { transform: `translate(${tx}px,${ty}px) rotate(720deg) scale(.38)` }], { duration: 950, easing: "cubic-bezier(.25,.6,.4,1)" }).finished;
      }
      el.remove();
    }
    const dur0 = (m) => ({ p: 300, n: 700, b: 260, r: 150, q: 520, k: 650 })[m.p.t] * (["p", "b", "r"].includes(m.p.t) ? Math.max(1, Math.abs((m.t >> 3) - (m.f >> 3)), Math.abs((m.t & 7) - (m.f & 7))) : 1);
    async function animateMove(before, m) {
      const el = els[m.p.id], [fx0, fy0] = xy(m.f), [tx, ty] = xy(m.t), s = sz(), dx = (tx - fx0) * s, dy = (ty - fy0) * s, dist = Math.max(Math.abs(tx - fx0), Math.abs(ty - fy0));
      const victim = m.x && els[m.x.id];
      face(el, "h");
      el.classList.add("moving");
      place(el, m.t);
      prints(m);
      if (victim) {
        face(victim, "a");
        setTimeout(() => bubble(m.xs, "😱"), Math.max(0, dur0(m) * 0.35));
      }
      voice(m.p, { dur: m.p.t === "p" ? 0.4 : 1 });
      const from = `translate(${-dx}px,${-dy}px)`;
      let kf, dur, how = "fly";
      const t = m.p.t;
      if (still) {
        kf = [{ transform: from }, { transform: "none" }];
        dur = 200;
      } else if (t === "p") {
        dur = 300 * dist + 150;
        kf = [];
        const hops = dist;
        for (let h = 0; h <= hops * 2; h++) {
          const f = h / (hops * 2);
          kf.push({ transform: `translate(${-dx * (1 - f)}px,${-dy * (1 - f) + (h % 2 ? -s * 0.28 : 0)}px)` });
        }
        how = m.x ? "bite" : "fly";
      } else if (t === "n") {
        dur = 700;
        kf = [{ transform: from }, { transform: `translate(${-dx * 0.5}px,${-dy * 0.5 - s * 1.1}px) scale(1.3) rotate(${dx > 0 ? -12 : 12}deg)` }, { transform: "none" }];
        how = "fly";
      } else if (t === "b") {
        dur = 260 * dist + 200;
        kf = [];
        for (let h = 0; h <= dist * 2; h++) {
          const f = h / (dist * 2);
          kf.push({ transform: `translate(${-dx * (1 - f)}px,${-dy * (1 - f) + (h % 2 ? -s * 0.08 : 0)}px) rotate(${h % 2 ? 3 : -3}deg)` });
        }
        how = "stomp";
      } else if (t === "r") {
        dur = 150 * dist + 420;
        kf = [{ transform: from }, { transform: `translate(${-dx * 1.08}px,${-dy * 1.08}px) scaleX(.9)`, offset: 0.3 }, { transform: "translate(0,0) scale(1.05)", offset: 0.92, easing: "ease-in" }, { transform: "none" }];
        how = "charge";
      } else if (t === "q") {
        dur = 520;
        kf = [{ transform: from }, { transform: `${from} scale(1.1,.8)`, offset: 0.25 }, { transform: `translate(${-dx * 0.45}px,${-dy * 0.45 - s * 0.6}px) scale(1.15)`, offset: 0.6 }, { transform: "none" }];
        how = "fly";
      } else {
        dur = 650;
        kf = [{ transform: from }, { transform: `translate(${-dx * 0.5}px,${-dy * 0.5}px) rotate(-5deg)` }, { transform: "none" }];
        how = "fly";
      }
      if (t === "r" && !still) {
        const n = Math.max(2, dist);
        for (let k = 0; k < n; k++) setTimeout(() => dust(m.f + (m.t - m.f) / Math.max(1, dist) * Math.min(k, dist), 3, 0.8), 130 + k * 120);
      }
      const anim = el.animate(kf, { duration: dur, easing: t === "r" ? "linear" : "ease-in-out" });
      let castle = null;
      if (m.cs) {
        const row = m.p.c === "w" ? 7 : 0, [rf, rt] = m.cs === "K" ? [7, 5] : [0, 3], rk = before.b[SQ(row, rf)], re = els[rk.id];
        castle = wait(250).then(() => {
          const [a] = xy(SQ(row, rf)), [b] = xy(SQ(row, rt)), ddx = (b - a) * s;
          place(re, SQ(row, rt));
          face(re, "h");
          voice(rk, { dur: 0.8 });
          return re.animate([{ transform: `translateX(${-ddx}px)` }, { transform: `translateX(${-ddx * 1.1}px)`, offset: 0.25 }, { transform: "none" }], { duration: still ? 150 : 520, easing: "ease-in" }).finished.then(() => {
            face(re, "n");
            dust(SQ(row, rt), 5);
          });
        });
      }
      if (victim) {
        await wait(dur * 0.78);
        thud();
        burst(m.xs);
        setTimeout(() => bubble(m.t, ["😋", "💪", "😎", "🎉"][Math.random() * 4 | 0]), 500);
        const k = knock(victim, dx, dy, how, m.p.c);
        if (how === "charge") shake(1.2);
        await Promise.all([anim.finished, k]);
      } else await anim.finished;
      if (t === "b") {
        shake(0.8);
        dust(m.t, 6);
        thud();
      } else if (t === "n" || t === "q") dust(m.t, 5);
      if (castle) await castle;
      if (m.pr) {
        await morph(el, m);
      }
      el.classList.remove("moving");
      await wait(250);
      face(el, "n");
    }
    async function morph(el, m) {
      K.fx.good();
      if (!still) {
        dust(m.t, 10, 1.2);
        await el.animate([{ transform: "rotate(0) scale(1)" }, { transform: "rotate(360deg) scale(.6)" }, { transform: "rotate(720deg) scale(1.2)" }, { transform: "none" }], { duration: 900 }).finished;
      }
      el._p = st.b[m.t];
      face(el, "h");
      voice(el._p, { dur: 1 });
      await wait(500);
    }
    async function roar(c) {
      const k = st.b[kingSq(st.b, c)], el = els[k.id];
      face(el, "a");
      voice(k, { dur: 1.8, loud: 1.3 });
      shake(1.5);
      if (!still) {
        const [x, y] = xy(kingSq(st.b, c)), r = document.createElement("i");
        r.className = "ring";
        Object.assign(r.style, { left: (x + 0.5) * 12.5 + "%", top: (y + 0.5) * 12.5 + "%" });
        $("#cbw").append(r);
        r.animate([{ transform: "translate(-50%,-50%) scale(.3)", opacity: 1 }, { transform: "translate(-50%,-50%) scale(3)", opacity: 0 }], { duration: 900 }).onfinish = () => r.remove();
        await el.animate([{ transform: "scale(1)" }, { transform: "scale(1.35)" }, { transform: "scale(1.2) rotate(-4deg)" }, { transform: "scale(1.3) rotate(4deg)" }, { transform: "none" }], { duration: 900 }).finished;
      }
      await wait(300);
      face(el, "n");
    }
    function introVideo() {
      if (still) return Promise.resolve(false);
      return new Promise((res) => {
        const o = document.createElement("div");
        o.className = "intro";
        const nc = navigator.connection || {}, hd = Math.min(screen.width, screen.height) >= 700 && !nc.saveData && !/2g|3g/.test(nc.effectiveType || "");
        o.innerHTML = `<video playsinline preload="auto" src="media/chess/intro${hd ? "-hd" : ""}.mp4?v=${cv}"></video><div class="ailabel">${lang === "ar" ? "مشهد معمول بالذكاء الاصطناعي" : "AI-generated scene"}</div><button class="btn skipb">${lang === "ar" ? "تخطّي ⏭" : "Skip ⏭"}</button>`;
        document.body.append(o);
        K.hush(true);
        const v = o.querySelector("video");
        v.volume = Math.min(1, Math.max(0.2, K.set().vol.animal));
        let ok = false, fin = false;
        const end = (fb) => {
          if (fin) return;
          fin = true;
          clearTimeout(to);
          v.pause();
          K.hush(false);
          o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450 }).onfinish = () => {
            o.remove();
            res(fb);
          };
        };
        const to = setTimeout(() => {
          if (!ok) end(true);
        }, 9e3);
        v.addEventListener("playing", () => {
          ok = true;
        }, { once: true });
        v.addEventListener("ended", () => end(false));
        v.addEventListener("error", () => end(true));
        o.querySelector(".skipb").onclick = (e) => {
          e.stopPropagation();
          K.fx.click();
          end(false);
        };
        v.play().catch(() => {
          v.muted = true;
          v.play().catch(() => end(true));
        });
      });
    }
    function royal() {
      if (still) return Promise.resolve();
      const armies = cfg.mode === "cpu" ? [cfg.side] : ["b", "w"], W2 = innerWidth, H = innerHeight, o = document.createElement("div");
      o.className = "royal";
      o.innerHTML = `<div class="rtitle">${lang === "ar" ? "الاستعراض الملكي" : "The Royal Inspection"}</div><div class="skiphint">${T.skip}</div>`;
      document.body.append(o);
      let skip = false;
      o.addEventListener("click", () => {
        skip = true;
      });
      const bandH = H / armies.length, u = Math.min(bandH * 0.9, W2 * (W2 < H ? 0.85 : 0.62)), actors = [], kings = [], timers = [], later = (ms, f) => timers.push(setTimeout(() => {
        if (!skip) f();
      }, ms));
      const put = (c, t, x, base, h, z) => {
        const d = document.createElement("div");
        d.className = "actor";
        Object.assign(d.style, { left: x + "px", top: base + "px", zIndex: z });
        const im = document.createElement("img");
        im.src = art(c, t, "body");
        im.alt = "";
        im.style.height = h + "px";
        d.append(im);
        o.append(d);
        const a = { d, im, c, t, x, base, h };
        actors.push(a);
        return a;
      };
      armies.forEach((c, bi) => {
        const top = bi * bandH, band = document.createElement("div");
        band.className = "band " + (c === "w" ? "day" : "night");
        Object.assign(band.style, { top: top + "px", height: bandH + "px" });
        o.append(band);
        const slot = (i) => W2 * (0.08 + 0.84 * (i + 0.5) / 8), back = top + bandH - u * 0.4, front = top + bandH - u * 0.03, mid = top + bandH - u * 0.19;
        band.style.setProperty("--g", ((back - top) / bandH * 100).toFixed(1) + "%");
        ["r", "n", "b", "", "", "b", "n", "r"].forEach((t, i) => {
          if (t) put(c, t, slot(i), back, u * { r: 0.3, n: 0.36, b: 0.38 }[t], 2);
        });
        for (let i = 0; i < 8; i++) put(c, "p", slot(i), front, u * 0.27, 5);
        const kx = W2 + u * 0.3;
        kings.push({ k: put(c, "k", kx, mid, u * 0.46, 4), q: put(c, "q", kx + u * 0.34, mid, u * 0.4, 3), end: slot(4), endq: slot(3), slot });
      });
      return new Promise((done) => {
        const walk = 5200;
        kings.forEach((K2) => {
          for (const [a, to, dl] of [[K2.k, K2.end, 0], [K2.q, K2.endq, 250]]) {
            const dx = to - a.x, steps = 14, kf = [];
            for (let k = 0; k <= steps; k++) kf.push({ transform: `translate(${dx * k / steps}px,${k % 2 ? -a.h * 0.025 : 0}px) rotate(${k % 2 ? -1.5 : 1.5}deg)` });
            a.d.animate(kf, { duration: walk, delay: dl, easing: "linear", fill: "forwards" });
          }
          const speed = (K2.end - K2.k.x) / walk;
          actors.filter((a) => a.c === K2.k.c && a.t !== "k" && a.t !== "q").forEach((a) => {
            const at = (a.x - K2.k.x) / speed;
            if (at < 0 || at > walk) return;
            later(at, () => {
              if (a.t === "p") {
                a.im.animate([{ translate: "0 0", rotate: "0deg" }, { translate: "0 -22%", rotate: "-12deg" }, { translate: "0 -10%", rotate: "-12deg", offset: 0.6 }, { translate: "0 0", rotate: "0deg" }], { duration: 700 });
                if (Math.random() < 0.5) K.blip(2400, 0.05, "sine", 1, 0, 500);
              } else {
                a.im.animate([{ rotate: "0deg", scale: "1" }, { rotate: "-6deg", scale: "1.06" }, { rotate: "0deg", scale: "1" }], { duration: 800 });
                voice({ c: a.c, t: a.t }, { dur: 0.7, loud: 0.6 });
              }
            });
          });
        });
        later(walk + 400, () => {
          kings.forEach((K2) => {
            K2.k.im.animate([{ scale: "1" }, { scale: "1.35" }, { scale: "1.25" }], { duration: 700, fill: "forwards" });
            const r = document.createElement("i");
            r.className = "rring";
            Object.assign(r.style, { left: K2.end - K2.k.h * 0.18 + "px", top: K2.k.base - K2.k.h * 0.95 + "px" });
            o.append(r);
            r.animate([{ transform: "translate(-50%,-50%) scale(.2)", opacity: 1 }, { transform: "translate(-50%,-50%) scale(4)", opacity: 0 }], { duration: 1100 }).onfinish = () => r.remove();
          });
          voice({ c: armies[0], t: "k" }, { dur: 2, loud: 1.4 });
          o.animate([0, 1, 2, 3, 4, 5, 6, 7].map((j) => ({ transform: `translate(${(j % 2 ? 1 : -1) * 6}px,${(j % 3 - 1) * 4}px)` })).concat([{ transform: "none" }]), { duration: 600 });
          const sh = document.createElement("div");
          sh.className = "rshout";
          sh.style.top = armies.length > 1 ? "50%" : "22%";
          sh.textContent = lang === "ar" ? "إلى المعركة!" : "To battle!";
          o.append(sh);
          sh.animate([{ transform: "translate(-50%,-50%) scale(0)" }, { transform: "translate(-50%,-50%) scale(1.2)", offset: 0.4 }, { transform: "translate(-50%,-50%) scale(1)" }], { duration: 600, fill: "forwards" });
        });
        later(walk + 2300, () => {
          var _a;
          actors.forEach((a) => {
            const far = -(a.x + a.h * 1.2 + 40), dl = (a.t === "p" ? 500 : a.t === "r" ? 250 : 0) + Math.random() * 250, dur = a.t === "r" ? 900 : a.t === "p" ? 1100 : 1e3, kf = [];
            for (let k = 0; k <= 8; k++) kf.push({ transform: `translate(${far * k / 8}px,${k % 2 ? -a.h * 0.07 : 0}px)` });
            a.d.getAnimations().forEach((x) => {
              var _a2;
              return (_a2 = x.commitStyles) == null ? void 0 : _a2.call(x);
            });
            a.d.getAnimations().forEach((x) => x.cancel());
            a.d.animate(kf, { duration: dur, delay: dl, easing: "ease-in", fill: "forwards" });
            if (a.t === "r") setTimeout(() => {
              if (!o.isConnected) return;
              o.animate([0, 1, 2, 3, 4, 5].map((j) => ({ transform: `translate(${(j % 2 ? 1 : -1) * 5}px,${(j % 3 - 1) * 5}px)` })).concat([{ transform: "none" }]), { duration: 500 });
              thud();
            }, dl + 200);
          });
          (_a = o.querySelector(".rshout")) == null ? void 0 : _a.remove();
        });
        const end = () => {
          timers.forEach(clearTimeout);
          o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450 }).onfinish = () => {
            o.remove();
            done();
          };
        };
        const t = setTimeout(end, walk + 3900);
        o.addEventListener("click", () => {
          clearTimeout(t);
          end();
        }, { once: true });
      });
    }
    async function opening(after) {
      busy = true;
      say();
      let skip = false;
      const tapSkip = () => {
        skip = true;
      };
      const hint = document.createElement("div");
      hint.className = "skiphint";
      hint.textContent = T.skip;
      $("#cbw").append(hint);
      $("#cbw").addEventListener("click", tapSkip, { once: true, capture: true });
      if (!still) {
        const s = sz(), list = [];
        st.b.forEach((p, i) => {
          if (p) list.push([p, i]);
        });
        const anims = list.map(([p, i], n) => {
          const el = els[p.id], [x, y] = xy(i), fromY = (y < 4 ? -(y + 2) : 10 - y) * s, fromX = (3.5 - x) * s * 0.6;
          face(el, "h");
          const delay = after ? (p.t === "p" ? 750 : 0) + Math.abs(3.5 - x) * 60 + Math.random() * 100 : (p.t === "p" ? 0 : 500) + Math.abs(3.5 - x) * 80 + Math.random() * 120;
          return el.animate([{ transform: `translate(${fromX}px,${fromY}px)`, opacity: 0 }, { transform: `translate(${fromX * 0.5}px,${fromY * 0.5 - s * 0.3}px)`, opacity: 1, offset: 0.45 }, { transform: `translate(${fromX * 0.2}px,${fromY * 0.2}px)`, offset: 0.7 }, { transform: "translateY(-12%)", offset: 0.85 }, { transform: "none" }], { duration: 900, delay, easing: "ease-out", fill: "backwards" });
        });
        await Promise.race([Promise.all(anims.map((a) => a.finished)), new Promise((r) => {
          const t = setInterval(() => {
            if (skip) {
              clearInterval(t);
              r();
            }
          }, 50);
        })]);
        if (after && !skip) list.forEach(([p, i], n) => {
          if (p.t === "r") anims[n].finished.then(() => {
            shake(1.3);
            dust(i, 7, 1.1);
            thud();
          });
        });
        await Promise.race([Promise.all(anims.map((a) => a.finished)), new Promise((r) => {
          const t = setInterval(() => {
            if (skip) {
              clearInterval(t);
              r();
            }
          }, 50);
        })]);
        anims.forEach((a) => a.finish());
        if (!skip && !after) {
          const wave = [];
          st.b.forEach((p, i) => {
            if (p && p.t === "p") {
              const [x] = xy(i);
              wave.push(els[p.id].animate([{ translate: "0 0", rotate: "0deg" }, { translate: "0 -25%", rotate: "-10deg" }, { translate: "0 0", rotate: "0deg" }], { duration: 420, delay: x * 70 }));
            }
          });
          K.fx.good();
          await Promise.all(wave.map((a) => a.finished));
          for (const c of ["w", "b"]) {
            const k = st.b[kingSq(st.b, c)];
            face(els[k.id], "a");
            voice(k, { dur: 1.4 });
            els[k.id].animate([{ transform: "scale(1)" }, { transform: "scale(1.4)" }, { transform: "none" }], { duration: 700 });
            shake(1);
            await wait(650);
          }
        }
        Object.values(els).forEach((e) => face(e, "n"));
      }
      hint.remove();
      busy = false;
      say();
      if (!human(st.turn)) timer = setTimeout(cpu, 300);
    }
    async function finish() {
      var _a, _b;
      const w = over.win;
      if (w) {
        const lk = st.b[kingSq(st.b, other(w))], le = els[lk.id];
        face(le, "a");
        if (!still) le.animate([{ transform: "none" }, { transform: "rotate(-25deg) translateY(12%) scale(.85)", filter: "grayscale(.8)" }], { duration: 900, fill: "forwards" });
        const wk = st.b[kingSq(st.b, w)];
        voice(wk, { dur: 2, loud: 1.3 });
        Object.values(els).forEach((e) => {
          if (e._p.c === w && e.isConnected) {
            face(e, "h");
            if (!still) e.animate([{ transform: "none" }, { transform: "translateY(-22%)" }, { transform: "none" }], { duration: 450, iterations: 4, delay: Math.random() * 300 });
          }
        });
        await wait(1200);
      }
      const youWon = cfg.mode === "cpu" && w === cfg.side, youLost = cfg.mode === "cpu" && w && w !== cfg.side;
      if (cfg.mode === "cpu") K.record("chess", youWon ? cfg.level + 1 : 0);
      else K.record("chess", w ? 1 : 0);
      if (youLost) {
        K.fx.bad();
      } else if (w) K.fx.fanfare();
      else K.fx.win();
      if (youWon) (_a = K.say) == null ? void 0 : _a.call(K, K.line("chessWin"));
      else if (youLost) (_b = K.say) == null ? void 0 : _b.call(K, K.line("chessLose"));
      const o = document.createElement("div");
      o.className = "chwin";
      o.setAttribute("role", "status");
      const army = w || "w";
      o.innerHTML = `<div class="cup">${w ? `<div class="chparade">${"pnbkqbnr".split("").filter((t, i, a) => a.indexOf(t) === i).map((t, i) => `<img src="${art(army, t, "body")}" style="animation-delay:${i * 0.12}s" class="${t === "k" ? "king" : ""}" alt="">`).join("")}</div>` : ""}
      <h3>${youWon ? T.youWin : youLost ? T.youLose : over.text}</h3>${youWon || youLost ? `<p>${over.text}</p>` : ""}
      <div class="row" style="justify-content:center"><button class="btn primary" id="cAgain">${T.again}</button><button class="btn" id="cSetup">${T.setup}</button><button class="btn" id="cShut">✕</button></div></div>`;
      document.body.append(o);
      const stopC = w && !youLost ? confetti(o) : () => {
      };
      o.querySelectorAll("button").forEach((b) => b.addEventListener("click", stopC));
      o.querySelector("#cAgain").onclick = () => {
        K.fx.click();
        o.remove();
        reset();
        draw();
        opening();
      };
      o.querySelector("#cSetup").onclick = () => {
        K.fx.click();
        o.remove();
        setup();
      };
      o.querySelector("#cShut").onclick = () => {
        K.fx.click();
        o.remove();
      };
    }
    setup();
  };
  window.WadiChess.engine = { initial, legal, apply, inCheck, think, keyOf };
})();
