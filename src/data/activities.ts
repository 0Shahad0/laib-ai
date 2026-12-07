export type ActivityType = "heel-raises" | "shoulder-relax" | "sit-to-stand" | "arm-stretch";

export interface ActivityConfig {
  id: ActivityType;
  order: number;
  title: string;
  guideLabel: string;
  instruction: string;
  cue: string;
  safetyNote: string;
  durationSeconds: number;
}

export const ACTIVITIES: ActivityConfig[] = [
  {
    id: "heel-raises",
    order: 1,
    title: "حركة القدمين",
    guideLabel: "دليل حركي · حركة القدمين",
    instruction: "اجلس بثبات، ضع القدمين على الأرض، وارفع الكعبين برفق ثم أعدهما بوتيرة مريحة.",
    cue: "تنفّس بهدوء، تحرّك على مهل.",
    safetyNote: "أبقِ مقدمة القدمين ثابتة على الأرض وتوقف عند أي انزعاج.",
    durationSeconds: 75,
  },
  {
    id: "shoulder-relax",
    order: 2,
    title: "راحة الكتفين",
    guideLabel: "دليل حركي · راحة الكتفين",
    instruction: "اجلس بظهر مستقيم، ارفع الكتفين بلطف للأعلى ثم أرخِهما ببطء مع إبقاء الرقبة مسترخية.",
    cue: "ارفع بلطف، وأرخِ الكتفين مع الزفير.",
    safetyNote: "حافظ على الرقبة في وضع محايد دون شدّ أو إمالة.",
    durationSeconds: 60,
  },
  {
    id: "sit-to-stand",
    order: 3,
    title: "وقفة جديدة",
    guideLabel: "دليل حركي · وقفة جديدة",
    instruction: "انهض ببطء وتحكّم من الكرسي حتى الوقوف الكامل، ثم عُد للجلوس بثبات وتوازن.",
    cue: "حركة متزنة دون استعجال.",
    safetyNote: "استخدم كرسياً ثابتاً وتأكّد من ثبات القدمين قبل النهوض.",
    durationSeconds: 75,
  },
  {
    id: "arm-stretch",
    order: 4,
    title: "تمدد لطيف",
    guideLabel: "دليل حركي · تمدد لطيف",
    instruction: "وأنت جالس، مُدّ ذراعيك للأمام بلطف بمستوى الكتفين ثم أرخِهما بهدوء.",
    cue: "تمدّد مريح دون شدّ زائد.",
    safetyNote: "تجنّب قفل المرفقين وتوقّف عند أول شعور بالشدّ.",
    durationSeconds: 60,
  },
];

export function getActivityById(id: ActivityType): ActivityConfig {
  return ACTIVITIES.find((item) => item.id === id) ?? ACTIVITIES[0]!;
}