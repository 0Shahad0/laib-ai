export interface LevelTier {
  level: number;
  points: number;
  title: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  requiredPoints: number;
  category: "move" | "explore" | "classroom" | "impact";
}

export interface SponsorReward {
  id: string;
  sponsor: string;
  sponsorTag?: string;
  title: string;
  pointsRequired: number;
  category: string;
  details: string;
  howToUse: string;
}

export interface SocialImpactPartner {
  name: string;
  role: string;
  summary: string;
}

export const REWARDS_DISCLAIMER = "مكافآت مقترحة للعرض، وليست عروضًا معتمدة.";

export const LEVEL_TIERS: LevelTier[] = [
  { level: 1, points: 50, title: "البداية" },
  { level: 2, points: 100, title: "المستكشف" },
  { level: 3, points: 200, title: "صانع الأثر" },
  { level: 4, points: 350, title: "سفير التجارب" },
  { level: 5, points: 500, title: "أسطورة لَعِب" },
];

export const ACHIEVEMENT_BADGES: AchievementBadge[] = [
  { id: "first-step", title: "بداية نشطة", requiredPoints: 50, category: "move" },
  { id: "culture-seeker", title: "باحث الحكايات", requiredPoints: 100, category: "explore" },
  { id: "tactical-mind", title: "عقل تكتيكي", requiredPoints: 200, category: "classroom" },
  { id: "impact-maker", title: "صانع الأثر", requiredPoints: 350, category: "impact" },
  { id: "laib-legend", title: "أسطورة لَعِب", requiredPoints: 500, category: "impact" },
];

export const SPONSOR_REWARDS: SponsorReward[] = [
  {
    id: "culture-activity",
    sponsor: "بيت الثقافة",
    title: "المشاركة في نشاط ثقافي",
    pointsRequired: 100,
    category: "ثقافة",
    details: "مقعد للمشاركة في أحد الأنشطة الثقافية التفاعلية داخل بيت الثقافة.",
    howToUse: "يُعرض رمز المكافأة عند نقطة الاستقبال في بيت الثقافة (نموذج مقترح للعرض).",
  },
  {
    id: "daif-discount",
    sponsor: "ضيف",
    sponsorTag: "DAIF",
    title: "خصم على خدمة ضيافة",
    pointsRequired: 100,
    category: "ضيافة",
    details: "ميزة مقترحة تمنح خصمًا على إحدى خدمات الضيافة المختارة لدى ضيف.",
    howToUse: "يُفعّل الرمز عند حجز الخدمة ضمن المنصة (نموذج مقترح للعرض).",
  },
  {
    id: "arheb-discount",
    sponsor: "أرحب",
    sponsorTag: "ARHEB",
    title: "خصم على تجربة سياحية",
    pointsRequired: 150,
    category: "سياحة",
    details: "ميزة مقترحة لخصم على إحدى التجارب السياحية المحلية بالتعاون مع أرحب.",
    howToUse: "يُستخدم عند اختيار التجربة السياحية المؤهلة (نموذج مقترح للعرض).",
  },
  {
    id: "multiskills-course",
    sponsor: "Multi-Skills",
    sponsorTag: "متعددي المهارات",
    title: "خصم على دورة تدريبية",
    pointsRequired: 200,
    category: "تطوير مهارات",
    details: "فرصة مقترحة للحصول على خصم عند التسجيل في دورة تدريبية لدى Multi-Skills.",
    howToUse: "يُقدّم رمز الاستحقاق أثناء التسجيل في الدورة (نموذج مقترح للعرض).",
  },
  {
    id: "culture-workshop",
    sponsor: "بيت الثقافة",
    title: "حضور ورشة ثقافية",
    pointsRequired: 250,
    category: "ثقافة",
    details: "دعوة مقترحة لحضور ورشة ثقافية وإبداعية متخصصة في بيت الثقافة.",
    howToUse: "تأكيد الحضور عبر المنصة قبل موعد الورشة (نموذج مقترح للعرض).",
  },
  {
    id: "daif-package",
    sponsor: "ضيف",
    sponsorTag: "DAIF",
    title: "باقة ضيافة مميزة",
    pointsRequired: 300,
    category: "ضيافة",
    details: "باقة ضيافة مقترحة للمشاركين أصحاب المستويات المتقدمة.",
    howToUse: "تُستبدل عبر صفحة المكافآت بعد بلوغ النقاط المطلوبة (نموذج مقترح للعرض).",
  },
  {
    id: "hail-chamber-event",
    sponsor: "غرفة حائل",
    title: "حضور فعالية أو ورشة أعمال",
    pointsRequired: 300,
    category: "أعمال ومجتمع",
    details: "مقعد مقترح لحضور فعالية أو ورشة أعمال تنظمها غرفة حائل.",
    howToUse: "التسجيل المسبق عبر رمز المكافأة المقترح (نموذج مقترح للعرض).",
  },
  {
    id: "drone-media-discount",
    sponsor: "درون للدعاية والإعلان",
    title: "خصم على خدمة إعلانية أو تصميمية",
    pointsRequired: 350,
    category: "إبداع وتصميم",
    details: "ميزة مقترحة تمنح خصمًا على خدمة تصميمية أو إعلانية لدى درون للدعاية والإعلان.",
    howToUse: "يُعرض رمز المكافأة عند طلب الخدمة (نموذج مقترح للعرض).",
  },
  {
    id: "multiskills-workshop",
    sponsor: "Multi-Skills",
    sponsorTag: "متعددي المهارات",
    title: "حضور ورشة تطوير مهارات",
    pointsRequired: 400,
    category: "تطوير مهارات",
    details: "مقعد مقترح لحضور ورشة تطبيقية في تطوير المهارات المهنية والشخصية.",
    howToUse: "يُفعّل الرمز عند تأكيد الحضور في الورشة (نموذج مقترح للعرض).",
  },
  {
    id: "arheb-premium",
    sponsor: "أرحب",
    sponsorTag: "ARHEB",
    title: "تجربة سياحية مميزة",
    pointsRequired: 500,
    category: "سياحة",
    details: "أعلى مكافأة مقترحة تفتح تجربة سياحية متكاملة بالتعاون مع أرحب.",
    howToUse: "يُنسّق الحجز بعد بلوغ مستوى أسطورة لَعِب (نموذج مقترح للعرض).",
  },
];

export const SOCIAL_IMPACT_PARTNER: SocialImpactPartner = {
  name: "صندوق دعم الجمعيات",
  role: "شريك أثر مجتمعي مقترح",
  summary: "تمكين المبادرات المجتمعية والثقافية وربط مشاركة المستخدمين ببرامج ذات أثر مستدام.",
};

export interface LevelProgress {
  currentLevel: LevelTier | null;
  nextLevel: LevelTier | null;
  progressPercent: number;
  pointsToNext: number;
}

export function calculateLevelProgress(points: number): LevelProgress {
  const safePoints = Math.max(0, Math.floor(points));
  let currentLevel: LevelTier | null = null;
  let nextLevel: LevelTier | null = null;

  for (const tier of LEVEL_TIERS) {
    if (safePoints >= tier.points) {
      currentLevel = tier;
    } else if (!nextLevel) {
      nextLevel = tier;
    }
  }

  if (!nextLevel) {
    return { currentLevel, nextLevel: null, progressPercent: 100, pointsToNext: 0 };
  }

  const floorPoints = currentLevel ? currentLevel.points : 0;
  const span = nextLevel.points - floorPoints;
  const progressPercent = span > 0 ? Math.min(100, Math.round(((safePoints - floorPoints) / span) * 100)) : 100;

  return {
    currentLevel,
    nextLevel,
    progressPercent,
    pointsToNext: Math.max(0, nextLevel.points - safePoints),
  };
}