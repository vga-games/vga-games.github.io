export type VoiceEffectCategory = "age" | "female" | "character" | "environment" | "creative";

export type VoiceEffectFilterMode =
  | "none"
  | "podcast"
  | "warm"
  | "bright"
  | "cinematic"
  | "asmr"
  | "whisper"
  | "cathedral"
  | "stage_mic"
  | "megaphone"
  | "walkie"
  | "telephone"
  | "radio"
  | "lofi"
  | "underwater"
  | "behind_wall"
  | "feminine";

export type VoiceEffectPresetId =
  | "original"
  | "toddler"
  | "girl"
  | "boy"
  | "teen_girl"
  | "teen_boy"
  | "young_woman"
  | "mature_man"
  | "elderly"
  | "news_anchor"
  | "storyteller"
  | "cinematic_trailer"
  | "giant"
  | "monster"
  | "cartoon"
  | "chipmunk"
  | "whisper"
  | "robot"
  | "studio_mic"
  | "asmr_close"
  | "masjid_dome"
  | "hall_echo"
  | "stage_mic"
  | "telephone"
  | "radio"
  | "behind_wall"
  | "alien"
  | "ghost_ethereal"
  | "megaphone"
  | "walkie_talkie"
  | "cassette_lofi"
  | "choir_double"
  | "underwater"
  | "woman_soft"
  | "woman_bright"
  | "woman_mature"
  | "woman_alto"
  | "grandmother"
  | "mother_lullaby"
  | "female_anchor"
  | "female_storyteller"
  | "female_teacher"
  | "female_whisper"
  | "princess_cartoon"
  | "female_choir"
  | "custom";

export interface VoiceEffectSettings {
  presetId: VoiceEffectPresetId;
  pitchSemitones: number; // -8 to +8
  formantTilt: number; // -1 to +1 (-1 = heavy/deep chest, +1 = childlike/bright tract)
  speed: number; // 0.75 to 1.35
  echoWet: number; // 0 to 0.85
  chorusMix: number; // 0 to 1
  distortionDrive: number; // 0 to 1
  vibratoDepth: number; // 0 to 1 (tremolo / aged waver)
  robotMix: number; // 0 to 1
  robotFreqHz: number; // 30 to 120
  filterMode: VoiceEffectFilterMode;
}

export interface VoiceEffectPreset {
  id: VoiceEffectPresetId;
  category: VoiceEffectCategory;
  label: string;
  ageOrTag: string;
  description: string;
  settings: VoiceEffectSettings;
}

const DEFAULT_FX_EXTRAS = {
  chorusMix: 0,
  distortionDrive: 0,
};

export const VOICE_EFFECT_PRESETS: VoiceEffectPreset[] = [
  // 1. العمر والجنس (Age & Gender)
  {
    id: "original",
    category: "age",
    label: "الأصل (بدون تعديل)",
    ageOrTag: "الصوت الطبيعي",
    description: "إبقاء التسجيل الأصلي كما هو دون تغيير",
    settings: {
      presetId: "original",
      pitchSemitones: 0,
      formantTilt: 0,
      speed: 1,
      echoWet: 0,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "none",
    },
  },
  {
    id: "toddler",
    category: "age",
    label: "طفل صغير جداً",
    ageOrTag: "٤–٥ سنوات",
    description: "طبقة مرتفعة وبريئة مع خفة في النبرة",
    settings: {
      presetId: "toddler",
      pitchSemitones: 6.5,
      formantTilt: 0.75,
      speed: 1.04,
      echoWet: 0,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "bright",
    },
  },
  {
    id: "girl",
    category: "age",
    label: "بنت صغيرة",
    ageOrTag: "٧–٩ سنوات",
    description: "تنعيم لطيف وإشراق صوتي طفولي",
    settings: {
      presetId: "girl",
      pitchSemitones: 4.8,
      formantTilt: 0.55,
      speed: 1.02,
      echoWet: 0,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "bright",
    },
  },
  {
    id: "boy",
    category: "age",
    label: "صبي / فتى",
    ageOrTag: "٩–١٢ سنة",
    description: "صوت فتي حيوي ومتوسط الحدة",
    settings: {
      presetId: "boy",
      pitchSemitones: 3.2,
      formantTilt: 0.35,
      speed: 1.03,
      echoWet: 0,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "none",
    },
  },
  {
    id: "teen_girl",
    category: "age",
    label: "فتاة يافعة",
    ageOrTag: "١٤–١٧ سنة",
    description: "نبرة شبابية نشيطة ومشرقة",
    settings: {
      presetId: "teen_girl",
      pitchSemitones: 3.5,
      formantTilt: 0.38,
      speed: 1.04,
      echoWet: 0.03,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "bright",
    },
  },
  {
    id: "teen_boy",
    category: "age",
    label: "شاب يافع",
    ageOrTag: "١٦–٢٠ سنة",
    description: "انخفاض خفيف في الطبقة مع حيوية واضحة",
    settings: {
      presetId: "teen_boy",
      pitchSemitones: -1.5,
      formantTilt: -0.22,
      speed: 1.02,
      echoWet: 0.02,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "podcast",
    },
  },
  {
    id: "young_woman",
    category: "age",
    label: "شابة / سيدة ناعمة",
    ageOrTag: "٢٠–٣٠ سنة",
    description: "رفع متزن للطبقة مع نعومة واستقرار",
    settings: {
      presetId: "young_woman",
      pitchSemitones: 2.5,
      formantTilt: 0.3,
      speed: 1,
      echoWet: 0.04,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "bright",
    },
  },
  {
    id: "mature_man",
    category: "age",
    label: "رجل عميق ووقور",
    ageOrTag: "٣٥–٥٠ سنة",
    description: "تغليظ واضح مع رنين صدري دافئ",
    settings: {
      presetId: "mature_man",
      pitchSemitones: -4.2,
      formantTilt: -0.65,
      speed: 0.97,
      echoWet: 0.06,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "warm",
    },
  },
  {
    id: "elderly",
    category: "age",
    label: "كبير في السن / حكيم",
    ageOrTag: "+٦٥ سنة",
    description: "إيقاع أهدأ مع اهتزاز طبيعي خفيف ونبرة دافئة",
    settings: {
      presetId: "elderly",
      pitchSemitones: -2.5,
      formantTilt: -0.35,
      speed: 0.9,
      echoWet: 0.05,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0.45,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "warm",
    },
  },

  // 2. شخصيات وأداء (Characters & Performance)
  // 2. أصوات نسائية (Female voices) — مناسبة أيضاً لتحويل صوت رجالي إلى نسائي
  {
    id: "woman_soft",
    category: "female",
    label: "سيدة هادئة ناعمة",
    ageOrTag: "٢٥–٣٥ سنة",
    description: "صوت نسائي دافئ ومريح بنبرة ناعمة وإيقاع هادئ",
    settings: {
      presetId: "woman_soft",
      pitchSemitones: 3.4,
      formantTilt: 0.38,
      speed: 0.98,
      echoWet: 0.04,
      chorusMix: 0,
      distortionDrive: 0,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "feminine",
    },
  },
  {
    id: "woman_bright",
    category: "female",
    label: "شابة مشرقة",
    ageOrTag: "١٨–٢٥ سنة",
    description: "نبرة شبابية مرحة وواضحة مع إشراق لطيف",
    settings: {
      presetId: "woman_bright",
      pitchSemitones: 4.4,
      formantTilt: 0.5,
      speed: 1.03,
      echoWet: 0.02,
      chorusMix: 0,
      distortionDrive: 0,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "feminine",
    },
  },
  {
    id: "woman_mature",
    category: "female",
    label: "سيدة ناضجة واثقة",
    ageOrTag: "٣٥–٥٠ سنة",
    description: "صوت نسائي متزن وعميق قليلاً بثقة وهدوء",
    settings: {
      presetId: "woman_mature",
      pitchSemitones: 2.6,
      formantTilt: 0.25,
      speed: 0.98,
      echoWet: 0.03,
      chorusMix: 0,
      distortionDrive: 0,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "podcast",
    },
  },
  {
    id: "woman_alto",
    category: "female",
    label: "صوت نسائي عميق (ألتو)",
    ageOrTag: "طبقة منخفضة",
    description: "صوت أنثوي رخيم وعميق بطبقة منخفضة ودافئة",
    settings: {
      presetId: "woman_alto",
      pitchSemitones: 1.8,
      formantTilt: 0.15,
      speed: 0.98,
      echoWet: 0.04,
      chorusMix: 0,
      distortionDrive: 0,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "warm",
    },
  },
  {
    id: "grandmother",
    category: "female",
    label: "جدة حنونة",
    ageOrTag: "+٦٥ سنة",
    description: "صوت جدة دافئ بإيقاع متأنٍ واهتزاز خفيف طبيعي",
    settings: {
      presetId: "grandmother",
      pitchSemitones: 2.2,
      formantTilt: 0.2,
      speed: 0.92,
      echoWet: 0.05,
      chorusMix: 0,
      distortionDrive: 0,
      vibratoDepth: 0.35,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "warm",
    },
  },
  {
    id: "mother_lullaby",
    category: "female",
    label: "أم تهدهد",
    ageOrTag: "حنان وهدوء",
    description: "صوت أم حنون وهادئ مناسب لقصص ما قبل النوم",
    settings: {
      presetId: "mother_lullaby",
      pitchSemitones: 3.0,
      formantTilt: 0.32,
      speed: 0.9,
      echoWet: 0.08,
      chorusMix: 0,
      distortionDrive: 0,
      vibratoDepth: 0.08,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "feminine",
    },
  },
  {
    id: "female_anchor",
    category: "female",
    label: "مذيعة أخبار",
    ageOrTag: "إلقاء وإعلام",
    description: "إلقاء نسائي رسمي واضح بنبرة إذاعية متزنة",
    settings: {
      presetId: "female_anchor",
      pitchSemitones: 2.8,
      formantTilt: 0.3,
      speed: 1.0,
      echoWet: 0.02,
      chorusMix: 0,
      distortionDrive: 0,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "podcast",
    },
  },
  {
    id: "female_storyteller",
    category: "female",
    label: "راوية حكايات",
    ageOrTag: "قصص وروايات",
    description: "راوية دافئة معبّرة بإيقاع قصصي وصدى خفيف",
    settings: {
      presetId: "female_storyteller",
      pitchSemitones: 3.2,
      formantTilt: 0.35,
      speed: 0.95,
      echoWet: 0.07,
      chorusMix: 0,
      distortionDrive: 0,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "feminine",
    },
  },
  {
    id: "female_teacher",
    category: "female",
    label: "معلّمة واضحة",
    ageOrTag: "تعليم وشرح",
    description: "نطق نسائي واضح وصبور مناسب للشرح والدروس",
    settings: {
      presetId: "female_teacher",
      pitchSemitones: 3.4,
      formantTilt: 0.38,
      speed: 0.97,
      echoWet: 0.02,
      chorusMix: 0,
      distortionDrive: 0,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "podcast",
    },
  },
  {
    id: "female_whisper",
    category: "female",
    label: "همس نسائي",
    ageOrTag: "تأثير درامي",
    description: "همس أنثوي ناعم وقريب بطابع غامض",
    settings: {
      presetId: "female_whisper",
      pitchSemitones: 3.8,
      formantTilt: 0.45,
      speed: 0.97,
      echoWet: 0.03,
      chorusMix: 0,
      distortionDrive: 0,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "whisper",
    },
  },
  {
    id: "princess_cartoon",
    category: "female",
    label: "أميرة كرتونية",
    ageOrTag: "رسوم متحركة",
    description: "صوت أميرة حالمة مرتفع ومشرق للرسوم المتحركة",
    settings: {
      presetId: "princess_cartoon",
      pitchSemitones: 5.6,
      formantTilt: 0.72,
      speed: 1.04,
      echoWet: 0.06,
      chorusMix: 0,
      distortionDrive: 0,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "bright",
    },
  },
  {
    id: "female_choir",
    category: "female",
    label: "كورال نسائي",
    ageOrTag: "جوقة متناغمة",
    description: "طبقات نسائية متداخلة كالكورال مع صدى دافئ",
    settings: {
      presetId: "female_choir",
      pitchSemitones: 3.6,
      formantTilt: 0.4,
      speed: 0.98,
      echoWet: 0.3,
      chorusMix: 0.8,
      distortionDrive: 0,
      vibratoDepth: 0.1,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "feminine",
    },
  },
  {
    id: "news_anchor",
    category: "character",
    label: "مذيع أخبار رسمي",
    ageOrTag: "إلقاء وإعلام",
    description: "رخامة إذاعية واضحة وضبط استوديو احترافي",
    settings: {
      presetId: "news_anchor",
      pitchSemitones: -1.8,
      formantTilt: -0.28,
      speed: 0.98,
      echoWet: 0.04,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "podcast",
    },
  },
  {
    id: "storyteller",
    category: "character",
    label: "راوي حكايات دافئ",
    ageOrTag: "قصص وروايات",
    description: "سرعة متأنية ودفء حنون يليق بالسرد القصصي",
    settings: {
      presetId: "storyteller",
      pitchSemitones: -1,
      formantTilt: -0.2,
      speed: 0.93,
      echoWet: 0.14,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "warm",
    },
  },
  {
    id: "cinematic_trailer",
    category: "character",
    label: "صوت سينمائي ملحمي",
    ageOrTag: "إعلانات وأفلام",
    description: "جهارة درامية عميقة مع حضور فخم واتساع مهيب",
    settings: {
      presetId: "cinematic_trailer",
      pitchSemitones: -4.8,
      formantTilt: -0.75,
      speed: 0.91,
      echoWet: 0.28,
      chorusMix: 0.18,
      distortionDrive: 0.12,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "cinematic",
    },
  },
  {
    id: "giant",
    category: "character",
    label: "عملاق ضخم",
    ageOrTag: "شخصية خيالية",
    description: "صوت جهوري ثقيل للغاية مع اتساع مكاني",
    settings: {
      presetId: "giant",
      pitchSemitones: -7,
      formantTilt: -0.95,
      speed: 0.88,
      echoWet: 0.25,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "warm",
    },
  },
  {
    id: "monster",
    category: "character",
    label: "وحش غاضب",
    ageOrTag: "فانتازيا وألعاب",
    description: "تغليظ خشن مع بحة إلكترونية وصدى كهفي",
    settings: {
      presetId: "monster",
      pitchSemitones: -6.2,
      formantTilt: -0.88,
      speed: 0.9,
      echoWet: 0.34,
      chorusMix: 0.25,
      distortionDrive: 0.52,
      vibratoDepth: 0,
      robotMix: 0.28,
      robotFreqHz: 36,
      filterMode: "warm",
    },
  },
  {
    id: "cartoon",
    category: "character",
    label: "شخصية كرتونية",
    ageOrTag: "رسوم متحركة",
    description: "صوت سريع ومرح ومرتفع النبرة",
    settings: {
      presetId: "cartoon",
      pitchSemitones: 7.2,
      formantTilt: 0.85,
      speed: 1.1,
      echoWet: 0,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "bright",
    },
  },
  {
    id: "chipmunk",
    category: "character",
    label: "سنجاب مرح وسريع",
    ageOrTag: "كوميدي",
    description: "طبقة عالية جداً وإيقاع متسارع ومبهج",
    settings: {
      presetId: "chipmunk",
      pitchSemitones: 8,
      formantTilt: 0.95,
      speed: 1.18,
      echoWet: 0,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "bright",
    },
  },
  {
    id: "whisper",
    category: "character",
    label: "همس غامض",
    ageOrTag: "تأثير درامي",
    description: "تخفيف الترددات الثقيلة وإبراز الهمس الهادئ",
    settings: {
      presetId: "whisper",
      pitchSemitones: 0.5,
      formantTilt: 0.4,
      speed: 0.95,
      echoWet: 0.2,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "whisper",
    },
  },
  {
    id: "robot",
    category: "character",
    label: "روبوت آلي",
    ageOrTag: "تأثير إلكتروني",
    description: "تعديل موجي آلي مع رنين معدني",
    settings: {
      presetId: "robot",
      pitchSemitones: -1,
      formantTilt: 0,
      speed: 1,
      echoWet: 0.14,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0.85,
      robotFreqHz: 58,
      filterMode: "none",
    },
  },

  // 3. المكان والبث (Environment & Broadcast)
  {
    id: "studio_mic",
    category: "environment",
    label: "مايكروفون بودكاست",
    ageOrTag: "جودة استوديو",
    description: "تعزيز دفء الصوت ووضوحه مع ضغط احترافي",
    settings: {
      presetId: "studio_mic",
      pitchSemitones: 0,
      formantTilt: -0.15,
      speed: 1,
      echoWet: 0.04,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "podcast",
    },
  },
  {
    id: "asmr_close",
    category: "environment",
    label: "قريب وحميمي (ASMR)",
    ageOrTag: "مايكروفون قريب",
    description: "إبراز تفاصيل النبرة القريبة مع دفء هادئ جداً",
    settings: {
      presetId: "asmr_close",
      pitchSemitones: 0,
      formantTilt: -0.1,
      speed: 0.94,
      echoWet: 0.03,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "asmr",
    },
  },
  {
    id: "masjid_dome",
    category: "environment",
    label: "قبة واسعة ومحراب",
    ageOrTag: "صدى روحاني رحب",
    description: "صدى معماري طويل وممتد يحاكي القباب الواسعة",
    settings: {
      presetId: "masjid_dome",
      pitchSemitones: -0.5,
      formantTilt: -0.15,
      speed: 0.94,
      echoWet: 0.62,
      chorusMix: 0.12,
      distortionDrive: 0,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "cathedral",
    },
  },
  {
    id: "hall_echo",
    category: "environment",
    label: "قاعة واسعة وصدى",
    ageOrTag: "مؤثر مكاني",
    description: "صدى متدرج يحاكي المسارح والقاعات الكبيرة",
    settings: {
      presetId: "hall_echo",
      pitchSemitones: 0,
      formantTilt: 0,
      speed: 1,
      echoWet: 0.5,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "none",
    },
  },
  {
    id: "stage_mic",
    category: "environment",
    label: "منصة مسرح وحفل",
    ageOrTag: "إلقاء حي",
    description: "حضور صوتي بارز مع صدى مسرحي متوازن",
    settings: {
      presetId: "stage_mic",
      pitchSemitones: 0,
      formantTilt: -0.05,
      speed: 1,
      echoWet: 0.4,
      chorusMix: 0.16,
      distortionDrive: 0.08,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "stage_mic",
    },
  },
  {
    id: "telephone",
    category: "environment",
    label: "مكالمة هاتفية",
    ageOrTag: "بث ضيق",
    description: "ترشيح ترددات الهاتف الكلاسيكية",
    settings: {
      presetId: "telephone",
      pitchSemitones: 0,
      formantTilt: 0,
      speed: 1,
      echoWet: 0,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "telephone",
    },
  },
  {
    id: "radio",
    category: "environment",
    label: "راديو قديم",
    ageOrTag: "طابع إذاعي",
    description: "دفء إذاعي كلاسيكي متوسّط الترددات",
    settings: {
      presetId: "radio",
      pitchSemitones: -0.5,
      formantTilt: -0.1,
      speed: 1,
      echoWet: 0.1,
      chorusMix: 0,
      distortionDrive: 0.22,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "radio",
    },
  },
  {
    id: "behind_wall",
    category: "environment",
    label: "من خلف جدار",
    ageOrTag: "غرفة مجاورة",
    description: "صوت مكتوم خافت وكأنه قادم من غرفة أخرى",
    settings: {
      presetId: "behind_wall",
      pitchSemitones: -0.5,
      formantTilt: -0.3,
      speed: 1,
      echoWet: 0.24,
      ...DEFAULT_FX_EXTRAS,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "behind_wall",
    },
  },

  // 4. إبداعي ومؤثرات (Creative & Effects)
  {
    id: "alien",
    category: "creative",
    label: "كائن فضائي",
    ageOrTag: "خيال علمي",
    description: "تموّج مزدوج مع صدى فضائي غامض",
    settings: {
      presetId: "alien",
      pitchSemitones: -2,
      formantTilt: 0.2,
      speed: 0.96,
      echoWet: 0.38,
      chorusMix: 0.35,
      distortionDrive: 0,
      vibratoDepth: 0.7,
      robotMix: 0.55,
      robotFreqHz: 34,
      filterMode: "none",
    },
  },
  {
    id: "ghost_ethereal",
    category: "creative",
    label: "صوت طيفي حالم",
    ageOrTag: "مؤثر خيالي",
    description: "مضاعفة هوائية حالمة مع صدى طويل متلاشٍ",
    settings: {
      presetId: "ghost_ethereal",
      pitchSemitones: 1.5,
      formantTilt: 0.15,
      speed: 0.9,
      echoWet: 0.65,
      chorusMix: 0.65,
      distortionDrive: 0,
      vibratoDepth: 0.28,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "cathedral",
    },
  },
  {
    id: "megaphone",
    category: "creative",
    label: "مكبر صوت (بوق)",
    ageOrTag: "نداء وإعلان",
    description: "حدة رنانة قوية مع صدى الشوارع والساحات",
    settings: {
      presetId: "megaphone",
      pitchSemitones: 0,
      formantTilt: 0.1,
      speed: 1,
      echoWet: 0.22,
      chorusMix: 0,
      distortionDrive: 0.38,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "megaphone",
    },
  },
  {
    id: "walkie_talkie",
    category: "creative",
    label: "جهاز لاسلكي",
    ageOrTag: "ووكي توكي",
    description: "ترددات اتصال ضيقة مع خشونة إرسال واضحة",
    settings: {
      presetId: "walkie_talkie",
      pitchSemitones: 0.5,
      formantTilt: 0,
      speed: 1.02,
      echoWet: 0.05,
      chorusMix: 0,
      distortionDrive: 0.48,
      vibratoDepth: 0,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "walkie",
    },
  },
  {
    id: "cassette_lofi",
    category: "creative",
    label: "شريط كاسيت قديم",
    ageOrTag: "طابع لو-فاي",
    description: "دفء عتيق مع اهتزاز الشريط الخفيف ونعومة الترددات",
    settings: {
      presetId: "cassette_lofi",
      pitchSemitones: -0.5,
      formantTilt: -0.1,
      speed: 0.97,
      echoWet: 0.14,
      chorusMix: 0.15,
      distortionDrive: 0.2,
      vibratoDepth: 0.2,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "lofi",
    },
  },
  {
    id: "choir_double",
    category: "creative",
    label: "تعدد أصوات / كورال",
    ageOrTag: "جوقة متناغمة",
    description: "مضاعفة الصوت إلى طبقات متداخلة مع صدى دافئ",
    settings: {
      presetId: "choir_double",
      pitchSemitones: 0,
      formantTilt: 0,
      speed: 0.98,
      echoWet: 0.36,
      chorusMix: 0.85,
      distortionDrive: 0,
      vibratoDepth: 0.12,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "warm",
    },
  },
  {
    id: "underwater",
    category: "creative",
    label: "تحت الماء",
    ageOrTag: "مؤثر مائي",
    description: "تموج مائي عميق مع خنق الترددات العالية",
    settings: {
      presetId: "underwater",
      pitchSemitones: -1,
      formantTilt: -0.3,
      speed: 0.94,
      echoWet: 0.3,
      chorusMix: 0.3,
      distortionDrive: 0,
      vibratoDepth: 0.36,
      robotMix: 0,
      robotFreqHz: 55,
      filterMode: "underwater",
    },
  },
];

function wsolaStretchChannel(
  input: Float32Array,
  sampleRate: number,
  stretchFactor: number
): Float32Array {
  if (Math.abs(stretchFactor - 1) < 0.01 || input.length < 2048) {
    return input;
  }

  const windowSize = Math.max(512, Math.round(sampleRate * 0.04) & ~1);
  const half = windowSize / 2;
  const searchRadius = Math.max(64, Math.round(sampleRate * 0.008));

  const hann = new Float32Array(windowSize);
  for (let i = 0; i < windowSize; i++) {
    hann[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (windowSize - 1)));
  }

  const outLength = Math.max(windowSize, Math.round(input.length * stretchFactor));
  const output = new Float32Array(outLength);
  const norm = new Float32Array(outLength);

  const synthesisHop = half;
  const analysisHop = synthesisHop / stretchFactor;

  let outPos = 0;
  let nominalInPos = 0;
  let prevInPos = 0;

  while (outPos + windowSize <= outLength) {
    const center = Math.round(nominalInPos);
    let bestInPos = Math.max(0, Math.min(input.length - windowSize, center));

    if (outPos > 0) {
      const targetStart = prevInPos + synthesisHop;
      if (targetStart + windowSize <= input.length) {
        let bestCorr = -Infinity;
        const minShift = Math.max(0, center - searchRadius);
        const maxShift = Math.min(input.length - windowSize, center + searchRadius);

        for (let cand = minShift; cand <= maxShift; cand += 4) {
          let corr = 0;
          for (let k = 0; k < half; k += 4) {
            corr += input[cand + k] * input[targetStart + k];
          }
          if (corr > bestCorr) {
            bestCorr = corr;
            bestInPos = cand;
          }
        }
      }
    }

    for (let i = 0; i < windowSize; i++) {
      const w = hann[i];
      output[outPos + i] += input[bestInPos + i] * w;
      norm[outPos + i] += w;
    }

    prevInPos = bestInPos;
    outPos += synthesisHop;
    nominalInPos += analysisHop;
    if (nominalInPos + windowSize >= input.length) {
      break;
    }
  }

  for (let i = 0; i < outLength; i++) {
    if (norm[i] > 1e-4) {
      output[i] /= norm[i];
    }
  }

  return output;
}

function createSoftClipCurve(amount: number): Float32Array<ArrayBuffer> {
  const samples = 2048;
  const buffer = new ArrayBuffer(samples * Float32Array.BYTES_PER_ELEMENT);
  const curve = new Float32Array(buffer);
  const k = Math.max(1, amount);
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    curve[i] = ((1 + k) * x) / (1 + k * Math.abs(x));
  }
  return curve;
}

function createReverbImpulse(
  ctx: BaseAudioContext,
  durationSec: number,
  decay: number
): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const impulse = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = impulse.getChannelData(0);
  for (let i = 0; i < length; i++) {
    const env = Math.pow(1 - i / length, decay);
    data[i] = (Math.random() * 2 - 1) * env;
  }
  return impulse;
}

export function encodeAudioBufferToWavBlob(buffer: AudioBuffer): Blob {
  const numChannels = Math.min(2, buffer.numberOfChannels);
  const sampleRate = buffer.sampleRate;
  const length = buffer.length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = length * blockAlign;
  const wav = new ArrayBuffer(44 + dataSize);
  const view = new DataView(wav);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, dataSize, true);

  const channels: Float32Array[] = [];
  for (let c = 0; c < numChannels; c++) {
    channels.push(buffer.getChannelData(c));
  }

  let offset = 44;
  for (let i = 0; i < length; i++) {
    for (let c = 0; c < numChannels; c++) {
      const sample = Math.max(-1, Math.min(1, channels[c][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([wav], { type: "audio/wav" });
}

export async function decodeAudioBlob(blob: Blob): Promise<AudioBuffer> {
  const arrayBuffer = await blob.arrayBuffer();
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();
  try {
    return await ctx.decodeAudioData(arrayBuffer);
  } finally {
    await ctx.close();
  }
}

export async function processVoiceBufferLocally(
  sourceBuffer: AudioBuffer,
  settings: VoiceEffectSettings
): Promise<{ blob: Blob; url: string; durationSec: number }> {
  const sampleRate = sourceBuffer.sampleRate;
  const pitchFactor = Math.pow(2, settings.pitchSemitones / 12);
  const playbackRate = pitchFactor * settings.speed;

  const monoInput = new Float32Array(sourceBuffer.length);
  for (let c = 0; c < sourceBuffer.numberOfChannels; c++) {
    const chData = sourceBuffer.getChannelData(c);
    for (let i = 0; i < sourceBuffer.length; i++) {
      monoInput[i] += chData[i] / sourceBuffer.numberOfChannels;
    }
  }

  const stretched = wsolaStretchChannel(monoInput, sampleRate, pitchFactor);
  const isCathedral = settings.filterMode === "cathedral";
  const tailSeconds =
    settings.echoWet > 0.01 ? (isCathedral ? 2.4 : 1.25) : 0.08;
  const baseDurationSec = stretched.length / sampleRate / playbackRate;
  const totalOutFrames = Math.max(1, Math.ceil((baseDurationSec + tailSeconds) * sampleRate));

  const offline = new OfflineAudioContext(1, totalOutFrames, sampleRate);

  const workBuffer = offline.createBuffer(1, stretched.length, sampleRate);
  workBuffer.copyToChannel(new Float32Array(stretched), 0);

  const source = offline.createBufferSource();
  source.buffer = workBuffer;
  source.playbackRate.value = playbackRate;

  let currentNode: AudioNode = source;

  // Formant / Vocal-Tract Age Resonance EQ
  if (Math.abs(settings.formantTilt) > 0.02) {
    const lowEq = offline.createBiquadFilter();
    lowEq.type = "lowshelf";
    lowEq.frequency.value = 260;
    lowEq.gain.value = -settings.formantTilt * 5.5;

    const midFormant = offline.createBiquadFilter();
    midFormant.type = "peaking";
    midFormant.frequency.value = settings.formantTilt > 0 ? 2200 : 480;
    midFormant.Q.value = 1.1;
    midFormant.gain.value = Math.abs(settings.formantTilt) * 4.5;

    currentNode.connect(lowEq);
    lowEq.connect(midFormant);
    currentNode = midFormant;
  }

  // Tone / Environment Filter stage
  if (settings.filterMode === "warm") {
    const lowShelf = offline.createBiquadFilter();
    lowShelf.type = "lowshelf";
    lowShelf.frequency.value = 180;
    lowShelf.gain.value = 4.5;
    const lp = offline.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 4800;
    currentNode.connect(lowShelf);
    lowShelf.connect(lp);
    currentNode = lp;
  } else if (settings.filterMode === "feminine") {
    // Feminine tone: trims chest resonance and adds clarity and air, which
    // helps a lot when turning a male recording into a female voice.
    const hp = offline.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 130;
    const chestCut = offline.createBiquadFilter();
    chestCut.type = "peaking";
    chestCut.frequency.value = 260;
    chestCut.Q.value = 1.0;
    chestCut.gain.value = -4;
    const presence = offline.createBiquadFilter();
    presence.type = "peaking";
    presence.frequency.value = 3000;
    presence.Q.value = 0.9;
    presence.gain.value = 2.5;
    const air = offline.createBiquadFilter();
    air.type = "highshelf";
    air.frequency.value = 7000;
    air.gain.value = 3;
    currentNode.connect(hp);
    hp.connect(chestCut);
    chestCut.connect(presence);
    presence.connect(air);
    currentNode = air;
  } else if (settings.filterMode === "bright") {
    const highShelf = offline.createBiquadFilter();
    highShelf.type = "highshelf";
    highShelf.frequency.value = 2400;
    highShelf.gain.value = 3.5;
    currentNode.connect(highShelf);
    currentNode = highShelf;
  } else if (settings.filterMode === "podcast") {
    const hp = offline.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 85;
    const warm = offline.createBiquadFilter();
    warm.type = "lowshelf";
    warm.frequency.value = 140;
    warm.gain.value = 3.5;
    const clarity = offline.createBiquadFilter();
    clarity.type = "peaking";
    clarity.frequency.value = 3200;
    clarity.Q.value = 1.0;
    clarity.gain.value = 3.0;
    currentNode.connect(hp);
    hp.connect(warm);
    warm.connect(clarity);
    currentNode = clarity;
  } else if (settings.filterMode === "cinematic") {
    const hp = offline.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 55;
    const subWarm = offline.createBiquadFilter();
    subWarm.type = "lowshelf";
    subWarm.frequency.value = 95;
    subWarm.gain.value = 5.5;
    const mudCut = offline.createBiquadFilter();
    mudCut.type = "peaking";
    mudCut.frequency.value = 280;
    mudCut.Q.value = 1.2;
    mudCut.gain.value = -2.2;
    const air = offline.createBiquadFilter();
    air.type = "highshelf";
    air.frequency.value = 4200;
    air.gain.value = 4.0;
    currentNode.connect(hp);
    hp.connect(subWarm);
    subWarm.connect(mudCut);
    mudCut.connect(air);
    currentNode = air;
  } else if (settings.filterMode === "asmr") {
    const hp = offline.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 70;
    const closeWarm = offline.createBiquadFilter();
    closeWarm.type = "lowshelf";
    closeWarm.frequency.value = 135;
    closeWarm.gain.value = 4.2;
    const silk = offline.createBiquadFilter();
    silk.type = "highshelf";
    silk.frequency.value = 5000;
    silk.gain.value = 4.8;
    currentNode.connect(hp);
    hp.connect(closeWarm);
    closeWarm.connect(silk);
    currentNode = silk;
  } else if (settings.filterMode === "whisper") {
    const hp = offline.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 520;
    const air = offline.createBiquadFilter();
    air.type = "highshelf";
    air.frequency.value = 2800;
    air.gain.value = 5.0;
    currentNode.connect(hp);
    hp.connect(air);
    currentNode = air;
  } else if (settings.filterMode === "cathedral" || settings.filterMode === "stage_mic") {
    const hp = offline.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 90;
    const presence = offline.createBiquadFilter();
    presence.type = "highshelf";
    presence.frequency.value = 2900;
    presence.gain.value = 2.6;
    currentNode.connect(hp);
    hp.connect(presence);
    currentNode = presence;
  } else if (settings.filterMode === "megaphone") {
    const hp = offline.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 540;
    const horn = offline.createBiquadFilter();
    horn.type = "peaking";
    horn.frequency.value = 1450;
    horn.Q.value = 1.3;
    horn.gain.value = 7.0;
    const lp = offline.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 3300;
    const shaper = offline.createWaveShaper();
    shaper.curve = createSoftClipCurve(4.0);
    currentNode.connect(hp);
    hp.connect(horn);
    horn.connect(lp);
    lp.connect(shaper);
    currentNode = shaper;
  } else if (settings.filterMode === "walkie") {
    const hp = offline.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 650;
    const mid = offline.createBiquadFilter();
    mid.type = "peaking";
    mid.frequency.value = 1700;
    mid.Q.value = 1.6;
    mid.gain.value = 6.0;
    const lp = offline.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 2400;
    const shaper = offline.createWaveShaper();
    shaper.curve = createSoftClipCurve(5.0);
    currentNode.connect(hp);
    hp.connect(mid);
    mid.connect(lp);
    lp.connect(shaper);
    currentNode = shaper;
  } else if (settings.filterMode === "telephone") {
    const hp = offline.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 380;
    const lp = offline.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 3000;
    const shaper = offline.createWaveShaper();
    shaper.curve = createSoftClipCurve(2.5);
    currentNode.connect(hp);
    hp.connect(lp);
    lp.connect(shaper);
    currentNode = shaper;
  } else if (settings.filterMode === "radio") {
    const hp = offline.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 480;
    const lp = offline.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 2500;
    const peak = offline.createBiquadFilter();
    peak.type = "peaking";
    peak.frequency.value = 1250;
    peak.Q.value = 1.4;
    peak.gain.value = 4.5;
    const shaper = offline.createWaveShaper();
    shaper.curve = createSoftClipCurve(3.5);
    currentNode.connect(hp);
    hp.connect(lp);
    lp.connect(peak);
    peak.connect(shaper);
    currentNode = shaper;
  } else if (settings.filterMode === "lofi") {
    const hp = offline.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 180;
    const mid = offline.createBiquadFilter();
    mid.type = "peaking";
    mid.frequency.value = 780;
    mid.Q.value = 1.0;
    mid.gain.value = 2.8;
    const lp = offline.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 3100;
    currentNode.connect(hp);
    hp.connect(mid);
    mid.connect(lp);
    currentNode = lp;
  } else if (settings.filterMode === "underwater") {
    const bump = offline.createBiquadFilter();
    bump.type = "peaking";
    bump.frequency.value = 230;
    bump.Q.value = 1.8;
    bump.gain.value = 4.2;
    const lp = offline.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 440;
    lp.Q.value = 2.2;
    currentNode.connect(bump);
    bump.connect(lp);
    currentNode = lp;
  } else if (settings.filterMode === "behind_wall") {
    const thump = offline.createBiquadFilter();
    thump.type = "peaking";
    thump.frequency.value = 170;
    thump.Q.value = 1.1;
    thump.gain.value = 2.5;
    const lp = offline.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 320;
    lp.Q.value = 0.9;
    currentNode.connect(thump);
    thump.connect(lp);
    currentNode = lp;
  }

  // Grit / Distortion Drive stage
  if (settings.distortionDrive > 0.01) {
    const shaper = offline.createWaveShaper();
    shaper.curve = createSoftClipCurve(1 + settings.distortionDrive * 10);
    shaper.oversample = "2x";

    const trimGain = offline.createGain();
    trimGain.gain.value = 1 / (1 + settings.distortionDrive * 0.42);

    currentNode.connect(shaper);
    shaper.connect(trimGain);
    currentNode = trimGain;
  }

  // Aged / Alien Vibrato-Tremolo stage
  if (settings.vibratoDepth > 0.02) {
    const vibGain = offline.createGain();
    const depth = settings.vibratoDepth * 0.28;
    vibGain.gain.value = 1 - depth;

    const lfo = offline.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 5.6;

    const lfoAmp = offline.createGain();
    lfoAmp.gain.value = depth;

    lfo.connect(lfoAmp);
    lfoAmp.connect(vibGain.gain);
    lfo.start(0);

    currentNode.connect(vibGain);
    currentNode = vibGain;
  }

  // Robot Ring/Amplitude Modulation stage
  if (settings.robotMix > 0.01) {
    const robotGain = offline.createGain();
    robotGain.gain.value = 1 - settings.robotMix * 0.55;

    const osc = offline.createOscillator();
    osc.type = "sine";
    osc.frequency.value = settings.robotFreqHz;

    const modDepth = offline.createGain();
    modDepth.gain.value = settings.robotMix * 0.55;

    osc.connect(modDepth);
    modDepth.connect(robotGain.gain);
    osc.start(0);

    currentNode.connect(robotGain);
    currentNode = robotGain;
  }

  // Chorus / Multi-Voice Ensemble stage
  if (settings.chorusMix > 0.01) {
    const chorusOut = offline.createGain();
    const chorusDry = offline.createGain();
    chorusDry.gain.value = 1 - settings.chorusMix * 0.25;
    currentNode.connect(chorusDry);
    chorusDry.connect(chorusOut);

    const delayA = offline.createDelay(0.1);
    delayA.delayTime.value = 0.018;
    const lfoA = offline.createOscillator();
    lfoA.type = "sine";
    lfoA.frequency.value = 1.15;
    const depthA = offline.createGain();
    depthA.gain.value = 0.0045;
    lfoA.connect(depthA);
    depthA.connect(delayA.delayTime);
    lfoA.start(0);

    const delayB = offline.createDelay(0.1);
    delayB.delayTime.value = 0.031;
    const lfoB = offline.createOscillator();
    lfoB.type = "sine";
    lfoB.frequency.value = 1.7;
    const depthB = offline.createGain();
    depthB.gain.value = 0.0055;
    lfoB.connect(depthB);
    depthB.connect(delayB.delayTime);
    lfoB.start(0);

    const chorusWet = offline.createGain();
    chorusWet.gain.value = settings.chorusMix * 0.55;

    currentNode.connect(delayA);
    currentNode.connect(delayB);
    delayA.connect(chorusWet);
    delayB.connect(chorusWet);
    chorusWet.connect(chorusOut);

    currentNode = chorusOut;
  }

  // Dry + Echo/Reverb stage
  const masterGain = offline.createGain();
  masterGain.gain.value = 0.92;

  const dryGain = offline.createGain();
  dryGain.gain.value = 1 - settings.echoWet * 0.3;
  currentNode.connect(dryGain);
  dryGain.connect(masterGain);

  if (settings.echoWet > 0.01) {
    const delay = offline.createDelay(1.0);
    delay.delayTime.value = isCathedral ? 0.28 : 0.21;
    const feedback = offline.createGain();
    feedback.gain.value = Math.min(0.48, settings.echoWet * (isCathedral ? 0.68 : 0.6));

    const convolver = offline.createConvolver();
    convolver.buffer = createReverbImpulse(
      offline,
      isCathedral ? 2.2 : settings.filterMode === "stage_mic" ? 1.35 : 1.0,
      isCathedral ? 1.85 : 2.4
    );

    const wetGain = offline.createGain();
    wetGain.gain.value = settings.echoWet;

    currentNode.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(convolver);
    convolver.connect(wetGain);
    wetGain.connect(masterGain);
  }

  const limiter = offline.createDynamicsCompressor();
  limiter.threshold.value = -3;
  limiter.ratio.value = 8;
  masterGain.connect(limiter);
  limiter.connect(offline.destination);

  source.start(0);
  const rendered = await offline.startRendering();
  const blob = encodeAudioBufferToWavBlob(rendered);
  const url = URL.createObjectURL(blob);

  return {
    blob,
    url,
    durationSec: Number(rendered.duration.toFixed(2)),
  };
}
