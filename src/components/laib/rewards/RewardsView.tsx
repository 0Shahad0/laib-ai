import { useState } from "react";
import { Award, CheckCircle2, HeartHandshake, Info, Lock, Sparkles, Unlock, ChevronDown, Building2 } from "lucide-react";
import {
  ACHIEVEMENT_BADGES,
  LEVEL_TIERS,
  REWARDS_DISCLAIMER,
  SOCIAL_IMPACT_PARTNER,
  SPONSOR_REWARDS,
  calculateLevelProgress,
  type SponsorReward,
} from "../../../data/rewards-data";
import {partnerLogos} from "../../../data/partner-logos";
import { Dialog,DialogContent,DialogDescription,DialogHeader,DialogTitle } from "./RewardDialog";

export interface RewardsViewProps {
  points: number;
}

export function RewardsView({ points }: RewardsViewProps) {
  const [expanded,setExpanded]=useState<string[]>([]);
  const groups=Array.from(new Set(SPONSOR_REWARDS.map(r=>r.sponsor))).map(name=>({name,rewards:SPONSOR_REWARDS.filter(r=>r.sponsor===name).sort((a,b)=>a.pointsRequired-b.pointsRequired)}));
  const [selectedReward, setSelectedReward] = useState<SponsorReward | null>(null);
  const { currentLevel, nextLevel, progressPercent, pointsToNext } = calculateLevelProgress(points);

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      {/* Balance & Level Progress */}
      <div className="laib-panel relative overflow-hidden p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold text-move">رصيد نقاط لَعِب</span>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-display text-5xl font-bold tracking-tight text-move sm:text-6xl">
                {points}
              </span>
              <span className="text-sm font-medium text-muted-foreground">نقطة</span>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-move/30 bg-background/80 px-4 py-3">
            <Award className="h-6 w-6 text-move" />
            <div>
              <div className="text-xs text-muted-foreground">المستوى الحالي</div>
              <div className="text-base font-bold text-foreground">
                {currentLevel ? currentLevel.title : "ما قبل البداية"}
              </div>
            </div>
          </div>
        </div>

        {/* Progress toward next level */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {nextLevel
                ? `متبقي ${pointsToNext} نقطة للوصول إلى مستوى «${nextLevel.title}»`
                : "وصلت إلى أعلى مستوى: أسطورة لَعِب"}
            </span>
            <span className="font-display font-semibold text-move">{progressPercent}%</span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-background">
            <div
              className="h-full rounded-full bg-move transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* 5 Level Milestones */}
          <div className="mt-4 grid grid-cols-5 gap-1.5 text-center">
            {LEVEL_TIERS.map((tier) => {
              const reached = points >= tier.points;
              return (
                <div
                  key={tier.level}
                  className={`rounded-lg border px-1.5 py-2 text-[11px] transition-colors ${
                    reached
                      ? "border-move/45 bg-move/12 text-foreground"
                      : "border-border bg-background/50 text-muted-foreground"
                  }`}
                >
                  <div className={`font-display font-bold ${reached ? "text-move" : ""}`}>{tier.points}</div>
                  <div className="mt-0.5 truncate font-medium">{tier.title}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-foreground">شارات الإنجاز</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {ACHIEVEMENT_BADGES.map((badge) => {
            const unlocked = points >= badge.requiredPoints;
            return (
              <div
                key={badge.id}
                className={`flex flex-col items-center rounded-2xl border p-4 text-center transition-all ${
                  unlocked
                    ? "border-move/40 bg-surface laib-glow-lime"
                    : "border-border bg-surface/50 opacity-55"
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    unlocked ? "bg-move/15 text-move" : "bg-background text-muted-foreground"
                  }`}
                >
                  {unlocked ? <Sparkles className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                </div>
                <div className="mt-2.5 text-xs font-bold text-foreground">{badge.title}</div>
                <div className="mt-0.5 font-display text-[11px] text-muted-foreground">
                  {badge.requiredPoints} نقطة
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sponsor Rewards Grid */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-foreground">مكافآت الشركاء المقترحة</h2>
          <span className="text-xs text-muted-foreground">اختر شريكًا لعرض خدماته والنقاط المطلوبة</span>
        </div>

        <div className="partner-grid">
          {groups.map(({name,rewards})=>{const open=expanded.includes(name);const logo=partnerLogos[name];const id="partner-"+rewards[0].id;return <article className="partner-card" key={name}>
            <button type="button" className="partner-toggle" aria-expanded={open} aria-controls={id} onClick={()=>setExpanded(old=>open?old.filter(n=>n!==name):[...old,name])}>
              <div className="partner-logo-wrap">{logo?<img src={logo} alt={name}/>:<Building2 size={44} aria-hidden="true"/>}</div>
              <h3>{name}</h3><span className="partner-toggle-caption">عرض الخدمات <ChevronDown size={16} className={open?"is-open":""}/></span>
            </button>
            <div id={id} hidden={!open} className="partner-services">
              {rewards.map(reward=>{const unlocked=points>=reward.pointsRequired;return <button type="button" className="partner-service" key={reward.id} onClick={()=>setSelectedReward(reward)}>
                <span className="partner-service-title">{reward.title}</span><span className="partner-service-points">{reward.pointsRequired} نقطة</span>
                <span className={unlocked?"partner-eligible":"partner-locked"}>{unlocked?<Unlock size={13}/>:<Lock size={13}/>} {unlocked?"مؤهل بالنقاط":"مقفلة"}</span><span className="partner-details"><Info size={13}/> التفاصيل</span>
              </button>})}
            </div>
          </article>})}
        </div>
      </div>

      {/* Social Impact Partner */}
      <div className="laib-panel flex flex-col gap-4 border-classroom/35 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-classroom/15 text-classroom">
            <img src={partnerLogos[SOCIAL_IMPACT_PARTNER.name]} alt="" className="h-9 w-9 object-contain"/>
          </div>
          <div>
            <span className="text-xs font-semibold text-classroom">{SOCIAL_IMPACT_PARTNER.role}</span>
            <h3 className="text-base font-bold text-foreground">{SOCIAL_IMPACT_PARTNER.name}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{SOCIAL_IMPACT_PARTNER.summary}</p>
          </div>
        </div>
      </div>

      {/* Mandatory Disclaimer */}
      <div className="rounded-xl border border-border bg-background/70 px-4 py-3 text-center text-xs font-medium text-muted-foreground">
        {REWARDS_DISCLAIMER}
      </div>

      {/* Functional Reward Info Dialog */}
      <Dialog open={Boolean(selectedReward)} onOpenChange={(open) => !open && setSelectedReward(null)}>
        <DialogContent className="border-border bg-surface text-right sm:max-w-md" dir="rtl">
          {selectedReward && (
            <>
              <DialogHeader className="text-right">
                <div className="text-xs font-semibold text-explore">
                  {selectedReward.sponsor}
                  {selectedReward.sponsorTag ? ` · ${selectedReward.sponsorTag}` : ""}
                </div>
                <DialogTitle className="mt-1 text-xl font-bold text-foreground">
                  {selectedReward.title}
                </DialogTitle>
                <DialogDescription className="pt-1 text-sm text-muted-foreground">
                  {selectedReward.details}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-2 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-border bg-background/70 px-4 py-3 text-sm">
                  <span className="text-muted-foreground">النقاط المطلوبة</span>
                  <span className="font-display font-bold text-move">
                    {selectedReward.pointsRequired} نقطة
                  </span>
                </div>

                <div className="rounded-xl border border-border bg-background/70 px-4 py-3 text-xs text-muted-foreground">
                  <div className="font-semibold text-foreground">آلية الاستفادة المقترحة</div>
                  <p className="mt-1">{selectedReward.howToUse}</p>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  {points >= selectedReward.pointsRequired ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-move">
                      <CheckCircle2 className="h-4 w-4" />
                      رصيدك الحالي يؤهلك لهذه المكافأة المقترحة
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Lock className="h-4 w-4" />
                      تحتاج إلى {selectedReward.pointsRequired - points} نقطة إضافية لفتحها
                    </span>
                  )}
                </div>

                <p className="border-t border-border pt-3 text-[11px] text-muted-foreground">
                  {REWARDS_DISCLAIMER}
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}