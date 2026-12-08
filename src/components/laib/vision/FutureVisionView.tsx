import {
  BarChart3,
  Gamepad2,
  Zap,
  Crown,
  Check,
  Building2,
  Compass,
  GraduationCap,
  Handshake,
  Landmark,
  MapPinned,
  Network,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";

const SUBSCRIPTION_SEGMENTS = [
  { label: "الأفراد", icon: Users },
  { label: "المدارس", icon: GraduationCap },
  { label: "الشركات", icon: Building2 },
  { label: "المؤسسات الثقافية", icon: Landmark },
  { label: "الوجهات السياحية", icon: MapPinned },
];

const PLANS = [
  { name: "لَعِب المجاني", tag: "LA’IB FREE", price: 0, count: "3 تجارب مجانية", duration: "مرة واحدة", icon: Gamepad2, accent: "text-muted-foreground", border: "border-border", features: ["الوصول لجميع المسارات", "التخصيص بالذكاء الاصطناعي", "جمع النقاط والمكافآت"] },
  { name: "لَعِب العادي", tag: "LA’IB STANDARD", price: 19, count: "30 تجربة", duration: "صلاحية 30 يومًا", icon: Zap, accent: "text-move", border: "border-move/60", features: ["الوصول لجميع المسارات", "التخصيص بالذكاء الاصطناعي", "جمع النقاط والمكافآت"] },
  { name: "لَعِب بلس", tag: "LA’IB PLUS", price: 39, count: "100 تجربة", duration: "صلاحية 30 يومًا", icon: Crown, accent: "text-classroom", border: "border-classroom/60", features: ["الوصول لجميع المسارات", "التخصيص بالذكاء الاصطناعي", "جمع النقاط والمكافآت"] },
];

const IMPACT_INSIGHTS = [
  "مؤشرات المشاركة والتفاعل",
  "النشاط البدني اليومي",
  "التفاعل التعليمي",
  "الوعي الثقافي",
];

const POTENTIAL_BENEFICIARIES = [
  "وزارة الرياضة",
  "المؤسسات التعليمية",
  "المؤسسات الثقافية",
  "البرامج المجتمعية",
];

const SMART_TOURISM_STOPS = [
  { step: "01", title: "قصر القشلة", tag: "معلم تراثي" },
  { step: "02", title: "المتاحف", tag: "جولات تفاعلية" },
  { step: "03", title: "المواقع التراثية", tag: "قصص مكانية" },
  { step: "04", title: "الوجهات السياحية", tag: "مغامرات ذكية" },
  { step: "05", title: "الفعاليات الثقافية", tag: "تحديات حيّة" },
];

const ECOSYSTEM_NODES = [
  { label: "العافية", color: "border-move/40 text-move" },
  { label: "التعليم", color: "border-classroom/40 text-classroom" },
  { label: "الثقافة", color: "border-explore/40 text-explore" },
  { label: "السياحة", color: "border-explore/40 text-explore" },
  { label: "المكافآت", color: "border-move/40 text-move" },
  { label: "التحليلات", color: "border-classroom/40 text-classroom" },
];

export function FutureVisionView() {
  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      {/* Header */}
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-move/35 bg-move/10 px-3.5 py-1 text-xs font-semibold text-move">
          <Sparkles className="h-3.5 w-3.5" />
          خطط مستقبلية مقترحة
        </span>
        <h1 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
          خارطة الطريق المستقبلية لمنصة <span className="text-move">لَعِب</span>
        </h1>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {/* Pillar 1: Financial Sustainability */}
        <div className="laib-panel flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-move/15 text-move">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-foreground">الاستدامة المالية</h2>
              </div>
              <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] text-muted-foreground">
                خطة مستقبلية
              </span>
            </div>

            <p className="mt-3 text-xs text-muted-foreground">
              نموذج اشتراك مقترح يتيح جميع المسارات للجميع، ويختلف فقط في عدد التجارب ومدة الصلاحية.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {SUBSCRIPTION_SEGMENTS.map((seg) => {
                const Icon = seg.icon;
                return (
                  <div
                    key={seg.label}
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/70 px-3 py-2 text-xs font-semibold text-foreground"
                  >
                    <Icon className="h-3.5 w-3.5 text-move" />
                    {seg.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pillar 2: Impact Measurement */}
        <div className="laib-panel flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-classroom/15 text-classroom">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-foreground">قياس الأثر</h2>
              </div>
              <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] text-muted-foreground">
                خطة مستقبلية
              </span>
            </div>

            <p className="mt-3 text-xs text-muted-foreground">
              رؤى مجمّعة ومجهولة الهوية لدعم القرار وتطوير البرامج
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {IMPACT_INSIGHTS.map((insight) => (
                <div
                  key={insight}
                  className="rounded-xl border border-border bg-background/70 px-3 py-2 text-xs font-medium text-foreground"
                >
                  {insight}
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
              <span className="font-semibold text-foreground">جهات مستفيدة محتملة:</span>
              {POTENTIAL_BENEFICIARIES.map((b) => (
                <span key={b} className="rounded-md bg-background px-2 py-0.5">
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-classroom/30 bg-classroom/8 px-3 py-2 text-[11px] text-foreground/90">
            <ShieldCheck className="h-4 w-4 shrink-0 text-classroom" />
            <span>تتطلب التحليلات موافقة صريحة وحماية كاملة للخصوصية</span>
          </div>
        </div>
      </div>

      {/* Pillar 3: Smart Tourism Expansion Roadmap */}
      <div className="laib-panel p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-explore/15 text-explore">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">السياحة الذكية</h2>
              <p className="text-xs text-muted-foreground">توسّع مستقبلي لمسار LA&apos;IB Explore</p>
            </div>
          </div>
          <span className="rounded-full border border-explore/30 bg-explore/10 px-2.5 py-0.5 text-[11px] font-semibold text-explore">
            خارطة توسّع مستقبلية
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-5">
          {SMART_TOURISM_STOPS.map((stop) => (
            <div
              key={stop.step}
              className="relative rounded-2xl border border-explore/25 bg-background/80 p-4 text-center"
            >
              <div className="font-display text-xs font-bold text-explore">{stop.step}</div>
              <div className="mt-1.5 text-sm font-bold text-foreground">{stop.title}</div>
              <div className="mt-1 text-[11px] text-muted-foreground">{stop.tag}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pillar 4: Partnership Ecosystem Hub */}
      <div className="laib-panel p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-move/15 text-move">
              <Handshake className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">منظومة الشراكات</h2>
              <p className="text-xs text-muted-foreground">تكامل القطاعات عبر محرك LA&apos;IB AI (رؤية مستقبلية)</p>
            </div>
          </div>
          <Network className="h-5 w-5 text-muted-foreground" />
        </div>

        <div className="mt-5 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 rounded-2xl border border-move bg-move/15 px-6 py-3 font-display text-base font-bold text-move laib-glow-lime">
            <Trophy className="h-5 w-5" />
            LA&apos;IB AI HUB
          </div>

          <div className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {ECOSYSTEM_NODES.map((node) => (
              <div
                key={node.label}
                className={`rounded-xl border bg-background/80 px-3 py-3 text-center text-sm font-bold ${node.color}`}
              >
                {node.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Proposed subscription plans */}
      <div className="laib-panel p-5 sm:p-7">
        <div className="text-center">
          <span className="text-xs font-semibold tracking-wide text-move">LA’IB PLANS</span>
          <h2 className="mt-2 text-2xl font-bold text-foreground">باقات لَعِب</h2>
          <p className="mt-2 text-sm text-muted-foreground">نفس المميزات في جميع الباقات، والاختلاف في عدد التجارب والمدة فقط</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {PLANS.map(plan => {
            const Icon = plan.icon;
            return (
              <article key={plan.tag} className={`flex flex-col rounded-2xl border bg-background/70 p-5 ${plan.border}`}>
                <Icon className={`h-8 w-8 ${plan.accent}`} aria-hidden="true" />
                <span className="mt-4 text-xs font-semibold tracking-wide text-muted-foreground">{plan.tag}</span>
                <h3 className={`mt-1 text-xl font-bold ${plan.accent}`}>{plan.name}</h3>
                <div className="mt-4 flex flex-wrap items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-sm text-foreground">ريال</span>
                  {plan.price > 0 && <span className="text-xs text-muted-foreground">/ 30 يومًا</span>}
                </div>
                <div className="mt-4 space-y-2 border-t border-border pt-4">
                  {[plan.count, plan.duration, ...plan.features].map(feature => (
                    <div key={feature} className="flex items-start gap-2 text-sm leading-relaxed text-foreground">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${plan.accent}`} aria-hidden="true" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-5 rounded-xl border border-border bg-background/60 p-4 text-center text-xs leading-relaxed text-muted-foreground">
          يبدأ المستخدم بثلاث تجارب مجانية عبر أي من المسارات الأربعة (Move وClassroom وExplore وTogether)، ثم يختار الباقة المناسبة عند انتهاء الرصيد. كل تجربة جديدة تُحسب مرة واحدة، ولا يُخصم الرصيد عند فشل التوليد.
          <p className="mt-2">باقات وأسعار مقترحة للإطلاق التجاري المستقبلي. يتطلب تفعيلها حسابات مستخدمين وقاعدة بيانات وربط الدفع. لا توجد قيود على التجارب أو مدفوعات في النسخة الحالية.</p>
        </div>
      </div>
    </section>
  );
}