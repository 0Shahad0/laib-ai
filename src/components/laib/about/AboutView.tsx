import {
  Activity, UsersRound,
  BookOpen,
  Compass,
  Cpu,
  FileCode2,
  Flame,
  Gamepad2,
  MapPin,
  Sparkles,
  UserCheck,
  ArrowLeft,
} from "lucide-react";

const PROBLEM_CARDS = [
  {
    icon: Activity,
    accent: "text-move bg-move/15 border-move/30",
    title: "روتين العمل وقلة الحركة",
    tag: "الحركة",
  },
  {
    icon: BookOpen,
    accent: "text-classroom bg-classroom/15 border-classroom/30",
    title: "دروس تقليدية تحدّ من مشاركة الطلاب",
    tag: "التعلّم",
  },
  {
    icon: MapPin,
    accent: "text-explore bg-explore/15 border-explore/30",
    title: "زيارات ثقافية تفتقر للتفاعل",
    tag: "الاستكشاف",
  },
  {icon:UsersRound,accent:"text-sky-400 bg-sky-400/10 border-sky-400/30",title:"منافسات لا تناسب جميع الأعمار والاهتمامات",tag:"التواصل الاجتماعي"},
];

const ARCHITECTURE_STEPS = [
  { labelEn: "User Context", labelAr: "سياق المستخدم", icon: UserCheck, tone: "border-border text-foreground" },
  { labelEn: "OpenAI AI", labelAr: "توليد ذكي", icon: Sparkles, tone: "border-classroom/50 text-classroom" },
  { labelEn: "Game Blueprint", labelAr: "مخطط التجربة", icon: FileCode2, tone: "border-explore/50 text-explore" },
  { labelEn: "Experience Engine", labelAr: "محرك لَعِب", icon: Cpu, tone: "border-move/60 text-move laib-glow-lime" },
  { labelEn: "Playable Experience", labelAr: "تجربة تفاعلية", icon: Gamepad2, tone: "border-move bg-move/15 text-move" },
];

const EXPECTED_IMPACT = [
  { icon: Activity, label: "حركة أكثر", accent: "text-move bg-move/15" },
  { icon: BookOpen, label: "تعلّم تفاعلي", accent: "text-classroom bg-classroom/15" },
  { icon: Compass, label: "اكتشاف ثقافي", accent: "text-explore bg-explore/15" },
  { icon: UsersRound, label: "تفاعل اجتماعي", accent: "text-sky-400 bg-sky-400/10" },
];

export function AboutView() {
  return (
    <section className="laib-about mx-auto w-full max-w-5xl space-y-10">
      {/* Problem Statement */}
      <div className="about-intro space-y-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-semibold text-muted-foreground">
          عن لَعِب · LA’IB AI
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          ألعاب مخصصة <span className="text-move">بالذكاء الاصطناعي</span>
        </h1>

        <p className="about-description">لَعِب منصة سعودية تحوّل الروتين اليومي والدروس والزيارات الثقافية والجمعات إلى ألعاب تفاعلية مخصصة، باستخدام الذكاء الاصطناعي لتوليد تحديات تناسب المستخدم واهتماماته</p><h2 className="about-problem-heading text-xl font-bold">ما التحديات التي نعالجها؟</h2><div className="about-problem-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEM_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="about-problem-card laib-panel flex flex-col items-center text-center transition-transform hover:-translate-y-0.5"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${card.accent}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="mt-4 text-xs font-semibold text-muted-foreground">{card.tag}</span>
                <h2 className="about-problem-copy text-foreground">{card.title}</h2>
              </div>
            );
          })}
        </div>
      </div>

      {/* Solution Reveal + Architecture Flow */}
      <div className="about-solution laib-panel space-y-6 p-6 sm:p-8">
        <div className="text-center">
          <span className="text-xs font-semibold text-move">الحل · LA&apos;IB ENGINE</span>
          <h2 className="about-solution-title font-bold text-foreground">
            محرك ذكي واحد <span className="text-move">لأربعة مسارات</span>
          </h2>
        </div>

        <p className="about-description about-solution-description">يحدد المستخدم نوع التجربة وتفضيلاته، ثم يولّد OpenAI محتوى التحديات ويحوّله محرك لَعِب إلى أنشطة قابلة للعب مع نتائج ونقاط حسب الأداء</p>
        {/* Visual Architecture Diagram */}
        <div className="flex flex-col items-stretch justify-between gap-2.5 lg:flex-row lg:items-center">
          {ARCHITECTURE_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.labelEn} className="flex flex-1 flex-col items-center gap-2.5 lg:flex-row">
                <div
                  className={`flex w-full flex-1 flex-col items-center justify-center rounded-2xl border bg-background/80 p-4 text-center ${step.tone}`}
                >
                  <Icon className="h-6 w-6" />
                  <div className="mt-2.5 font-display text-xs font-bold tracking-wide">{step.labelEn}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{step.labelAr}</div>
                </div>
                {index < ARCHITECTURE_STEPS.length - 1 && (
                  <ArrowLeft className="h-4 w-4 shrink-0 rotate-90 text-muted-foreground/70 lg:rotate-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* Three Experience Worlds */}
        <div className="grid gap-3 pt-1 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-move/35 bg-move/8 px-4 py-3 text-center">
            <div className="font-display text-sm font-bold text-move">LA&apos;IB Move</div>
            <div className="mt-0.5 text-xs text-muted-foreground">للموظفين والأفراد: استراحات حركية وألغاز وتحديات رياضية</div>
          </div>
          <div className="rounded-xl border border-classroom/35 bg-classroom/8 px-4 py-3 text-center">
            <div className="font-display text-sm font-bold text-classroom">LA&apos;IB Classroom</div>
            <div className="mt-0.5 text-xs text-muted-foreground">للمعلمين والطلاب: تحويل الدروس إلى ألعاب صفية</div>
          </div>
          <div className="rounded-xl border border-explore/35 bg-explore/8 px-4 py-3 text-center">
            <div className="font-display text-sm font-bold text-explore">LA&apos;IB Explore</div>
            <div className="mt-0.5 text-xs text-muted-foreground">للزوار والسياح: مغامرات ثقافية في معالم حائل</div>
          </div>
          <div className="rounded-xl border border-sky-400/35 bg-sky-400/10 px-4 py-3 text-center"><div className="font-display text-sm font-bold text-sky-400">LA&apos;IB Together</div><div className="mt-0.5 text-xs text-muted-foreground">للأصدقاء والعائلات: منافسات فرق مخصصة على شاشة واحدة</div></div>
        </div>
      </div>

      {/* Expected Impact */}
      <div className="space-y-4">
        <div className="text-center">
          <span className="text-xs font-semibold text-muted-foreground">الأثر المتوقّع</span>
        </div>
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {EXPECTED_IMPACT.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="laib-panel flex flex-col items-center p-5 text-center">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-3 text-base font-bold text-foreground">{item.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}