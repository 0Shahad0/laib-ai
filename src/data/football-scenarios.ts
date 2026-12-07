export interface PitchPlayer {
  id: string;
  number: number;
  team: "ally" | "opponent";
  x: number; // 0..1000 SVG pitch coords
  y: number; // 0..600 SVG pitch coords
  hasBall?: boolean;
  role: string;
}

export interface TacticalOption {
  id: string;
  label: string;
  shortHint: string;
  isCorrect: boolean;
  feedback: string;
  trajectory: Array<{ x: number; y: number }>;
  targetPlayerId?: string;
}

export interface FootballScenario {
  id: string;
  stage: number;
  category: string;
  title: string;
  prompt: string;
  players: PitchPlayer[];
  options: TacticalOption[];
}

export const FOOTBALL_SCENARIOS: FootballScenario[] = [
  {
    id: "open-passing-lane",
    stage: 1,
    category: "تمريرة ذكية",
    title: "فتح مسار التمرير",
    prompt: "الوسط مغلق بمدافعين. اختر التمريرة التي تكسر الضغط وتصل للاعب الحر.",
    players: [
      { id: "a1", number: 6, team: "ally", x: 310, y: 310, hasBall: true, role: "محور" },
      { id: "a2", number: 10, team: "ally", x: 540, y: 295, role: "صانع ألعاب" },
      { id: "a3", number: 7, team: "ally", x: 640, y: 120, role: "جناح أيمن" },
      { id: "a4", number: 9, team: "ally", x: 760, y: 330, role: "مهاجم" },
      { id: "o1", number: 4, team: "opponent", x: 430, y: 295, role: "مدافع" },
      { id: "o2", number: 5, team: "opponent", x: 520, y: 350, role: "مدافع" },
      { id: "o3", number: 3, team: "opponent", x: 670, y: 245, role: "ظهير" },
    ],
    options: [
      {
        id: "opt-wing",
        label: "تمريرة قطرية للجناح الحر (#7)",
        shortHint: "مساحة مفتوحة على الطرف",
        isCorrect: true,
        feedback: "اختيار ممتاز! التمريرة القطرية تجاوزت الضغط وفتحت مساحة سريعة على الطرف.",
        trajectory: [
          { x: 310, y: 310 },
          { x: 470, y: 175 },
          { x: 640, y: 120 },
        ],
        targetPlayerId: "a3",
      },
      {
        id: "opt-center",
        label: "تمريرة مباشرة للعمق (#10)",
        shortHint: "مسار مغلق بالمدافع #4",
        isCorrect: false,
        feedback: "المدافع #4 يغلق خط التمرير المباشر للعمق، ما يعرّض الكرة للقطع.",
        trajectory: [
          { x: 310, y: 310 },
          { x: 430, y: 298 },
        ],
        targetPlayerId: "a2",
      },
      {
        id: "opt-long",
        label: "كرة طويلة للمهاجم (#9)",
        shortHint: "مراقب من مدافعين",
        isCorrect: false,
        feedback: "المهاجم محاصر بين المدافعين؛ التمريرة الطويلة تمنح الخصم الأفضلية.",
        trajectory: [
          { x: 310, y: 310 },
          { x: 550, y: 260 },
          { x: 760, y: 330 },
        ],
        targetPlayerId: "a4",
      },
    ],
  },
  {
    id: "create-scoring-chance",
    stage: 2,
    category: "صناعة هدف",
    title: "استغلال المساحة أمام المرمى",
    prompt: "الكرة على الطرف قرب منطقة الجزاء. كيف تصنع أخطر فرصة للتسجيل؟",
    players: [
      { id: "a1", number: 11, team: "ally", x: 730, y: 475, hasBall: true, role: "جناح أيسر" },
      { id: "a2", number: 9, team: "ally", x: 845, y: 270, role: "مهاجم" },
      { id: "a3", number: 8, team: "ally", x: 765, y: 290, role: "وسط متقدم" },
      { id: "o1", number: 2, team: "opponent", x: 785, y: 430, role: "ظهير" },
      { id: "o2", number: 5, team: "opponent", x: 855, y: 300, role: "قلب دفاع" },
      { id: "o3", number: 1, team: "opponent", x: 935, y: 300, role: "حارس" },
    ],
    options: [
      {
        id: "opt-cutback",
        label: "تمريرة عرضية أرضية للقادم من الخلف (#8)",
        shortHint: "زاوية تسديد مفتوحة بالكامل",
        isCorrect: true,
        feedback: "قرار حاسم! اللاعب #8 ينطلق دون رقابة أمام المرمى بزاوية تسديد مثالية.",
        trajectory: [
          { x: 730, y: 475 },
          { x: 750, y: 380 },
          { x: 765, y: 290 },
          { x: 945, y: 270 },
        ],
        targetPlayerId: "a3",
      },
      {
        id: "opt-tight-shot",
        label: "تسديد مباشر من الزاوية الضيقة",
        shortHint: "الحارس والظهير يغلقان الزاوية",
        isCorrect: false,
        feedback: "الزاوية ضيقة والظهير #2 يعترض خط التسديد بسهولة.",
        trajectory: [
          { x: 730, y: 475 },
          { x: 810, y: 410 },
          { x: 935, y: 315 },
        ],
      },
      {
        id: "opt-high-cross",
        label: "عرضية عالية للمهاجم (#9)",
        shortHint: "رقابة لصيقة من #5 والحارس",
        isCorrect: false,
        feedback: "المهاجم تحت رقابة لصيقة قريبة من الحارس، ما يقلل خطورة العرضية.",
        trajectory: [
          { x: 730, y: 475 },
          { x: 830, y: 390 },
          { x: 845, y: 270 },
        ],
        targetPlayerId: "a2",
      },
    ],
  },
  {
    id: "defensive-response",
    stage: 3,
    category: "تنظيم دفاعي",
    title: "إغلاق الهجمة المرتدة",
    prompt: "الخصم ينطلق بهجمة مرتدة سريعة 2 ضد 2. ما الاستجابة الدفاعية الأصح؟",
    players: [
      { id: "o1", number: 10, team: "opponent", x: 560, y: 310, hasBall: true, role: "حامل الكرة" },
      { id: "o2", number: 7, team: "opponent", x: 470, y: 155, role: "مهاجم منطلق" },
      { id: "a1", number: 4, team: "ally", x: 420, y: 300, role: "مدافع أول" },
      { id: "a2", number: 5, team: "ally", x: 350, y: 225, role: "مدافع مساند" },
      { id: "a3", number: 1, team: "ally", x: 110, y: 300, role: "حارس" },
    ],
    options: [
      {
        id: "opt-contain",
        label: "تأخير حامل الكرة وإغلاق ممر التمرير للطرف",
        shortHint: "دفع الخصم للخارج لحين عودة الوسط",
        isCorrect: true,
        feedback: "قراءة دفاعية ذكية! التمركز المائل يبطئ المرتدة ويقطع التمريرة الخطرة للاعب #7.",
        trajectory: [
          { x: 420, y: 300 },
          { x: 465, y: 255 },
          { x: 470, y: 205 },
        ],
        targetPlayerId: "a1",
      },
      {
        id: "opt-rush",
        label: "اندفاع مباشر لقطع الكرة من #10",
        shortHint: "يترك ظهر الدفاع مكشوفاً",
        isCorrect: false,
        feedback: "الاندفاع يكشف العمق ويتيح تمريرة بينية سهلة للاعب #7 في انفراد تام.",
        trajectory: [
          { x: 420, y: 300 },
          { x: 540, y: 305 },
        ],
        targetPlayerId: "o1",
      },
      {
        id: "opt-drop-deep",
        label: "التراجع الكامل لخط منطقة الجزاء",
        shortHint: "يمنح مساحة تسديد حرة من العمق",
        isCorrect: false,
        feedback: "التراجع المفرط يمنح حامل الكرة وقتاً ومساحة للتسديد المباشر دون ضغط.",
        trajectory: [
          { x: 420, y: 300 },
          { x: 240, y: 300 },
        ],
      },
    ],
  },
];