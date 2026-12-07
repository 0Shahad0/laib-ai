import {ExperienceFeedback} from '../Feedback';
import { getScoreFeedback } from '../../../mocks/session';
import {useAssistantContext} from '../assistant/context'
import { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, ArrowLeft, Trophy } from "lucide-react";
import {
  FOOTBALL_SCENARIOS,
  type FootballScenario,
  type TacticalOption,
} from "../../../data/football-scenarios";

export interface FootballStrategyPitchProps {
  scenarios?: FootballScenario[];
  onComplete?: (score: number, total: number) => void;
  onRestart?: () => void;
}

function buildPolylinePath(points: Array<{ x: number; y: number }>): string {
  if (points.length < 2) return "";
  const [first, ...rest] = points;
  if (!first) return "";
  if (rest.length === 1) {
    const p1 = rest[0]!;
    return `M ${first.x} ${first.y} L ${p1.x} ${p1.y}`;
  }
  if (rest.length === 2) {
    const [ctrl, end] = rest;
    return `M ${first.x} ${first.y} Q ${ctrl!.x} ${ctrl!.y} ${end!.x} ${end!.y}`;
  }
  return `M ${first.x} ${first.y} ${rest.map((p) => `L ${p.x} ${p.y}`).join(" ")}`;
}

export function FootballStrategyPitch({
  scenarios = FOOTBALL_SCENARIOS,
  onComplete,
  onRestart,
}: FootballStrategyPitchProps) {
  const [stageIndex, setStageIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [solvedStages, setSolvedStages] = useState<Record<string, boolean>>({});
  const [failedAttempts, setFailedAttempts] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  const scenario = scenarios[stageIndex] ?? scenarios[0]!;
  const selectedOption: TacticalOption | undefined = scenario.options.find(
    (opt) => opt.id === selectedOptionId,
  );

  const solvedCount = Object.values(solvedStages).filter(Boolean).length;
  const firstTrySolvedCount = scenarios.filter((item) => solvedStages[item.id] && !failedAttempts[item.id]).length;
  useAssistantContext('football',{stage:stageIndex+1,total:scenarios.length,category:scenario?.category||'',status:finished?'finished':solvedStages[scenario.id]?'solved':selectedOption?'retry':'playing',solvedCount,firstTrySolvedCount});

  const handleSelectOption = (option: TacticalOption) => {
    if (solvedStages[scenario.id]) return;
    setSelectedOptionId(option.id);
    if (option.isCorrect) {
      setSolvedStages((prev) => ({ ...prev, [scenario.id]: true }));
    } else {
      setFailedAttempts((prev) => ({ ...prev, [scenario.id]: true }));
    }
  };

  const handleNext = () => {
    if (!solvedStages[scenario.id]) return;
    if (stageIndex + 1 < scenarios.length) {
      setStageIndex(stageIndex + 1);
      setSelectedOptionId(null);
    } else {
      setFinished(true);
      onComplete?.(firstTrySolvedCount, scenarios.length);
    }
  };

  const handleRestart = () => {
    onRestart?.();
    setStageIndex(0);
    setSelectedOptionId(null);
    setSolvedStages({});
    setFailedAttempts({});
    setFinished(false);
  };

  if (finished) {
    const finalScore = firstTrySolvedCount * 10;
    const finalTotal = scenarios.length * 10;
    const resultMessage = getScoreFeedback(finalScore, finalTotal);
    return (
      <div className="laib-panel mx-auto max-w-3xl p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-move/15 text-move laib-glow-lime">
          <Trophy className="h-8 w-8" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-foreground">{resultMessage.headline}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{resultMessage.message}</p>
        <p className="mt-2 text-sm text-muted-foreground">اكتمل التحدي التكتيكي عبر {scenarios.length} مواقف كروية.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          قراءة ميدانية ذكية عبر {scenarios.length} مواقف كروية مختلفة.
        </p>
        <div className="mt-5 font-display text-4xl font-bold text-move">
          {finalScore} من {finalTotal} نقطة
        </div>
        <button
          type="button"
          onClick={handleRestart}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-move px-6 py-3 text-sm font-bold text-move-foreground transition-transform hover:scale-[1.02]"
        >
          <RotateCcw className="h-4 w-4" />
          إعادة السيناريوهات
        </button>
        <ExperienceFeedback/>
      </div>
    );
  }

  const pathD = selectedOption ? buildPolylinePath(selectedOption.trajectory) : "";
  const endPoint = selectedOption?.trajectory[selectedOption.trajectory.length - 1];

  return (
    <section className="mx-auto w-full max-w-5xl space-y-5">
      {/* Stage progress bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {scenarios.map((item, idx) => {
            const isActive = idx === stageIndex;
            const isSolved = Boolean(solvedStages[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                disabled={true}
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? "border-move bg-move/15 text-move"
                    : isSolved
                      ? "border-move/40 bg-surface text-foreground"
                      : "border-border bg-surface text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="font-display">0{item.stage}</span>
                <span>{item.category}</span>
              </button>
            );
          })}
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          المرحلة {scenario.stage} من {scenarios.length}
        </span>
      </div>

      <div className="laib-panel p-5 sm:p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-semibold text-move">{scenario.category}</span>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">{scenario.title}</h2>
          </div>
          <p className="text-sm text-muted-foreground">{scenario.prompt}</p>
        </div>

        {/* Interactive SVG Pitch */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-background p-2 sm:p-3">
          <svg
            viewBox="0 0 1000 600"
            className="h-auto w-full select-none"
            role="img"
            aria-label={`ملعب تكتيكي: ${scenario.title}`}
          >
            <defs>
              <linearGradient id="laib-turf" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0f2922" />
                <stop offset="100%" stopColor="#0a1c19" />
              </linearGradient>
              <marker
                id="arrow-good"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#C4F82A" />
              </marker>
              <marker
                id="arrow-bad"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#F87171" />
              </marker>
            </defs>

            {/* Turf & mowing bands */}
            <rect x="20" y="20" width="960" height="560" rx="18" fill="url(#laib-turf)" />
            {[0, 2, 4, 6, 8].map((band) => (
              <rect
                key={band}
                x={20 + band * 96}
                y="20"
                width="96"
                height="560"
                fill="#ffffff"
                opacity="0.025"
              />
            ))}

            {/* Pitch lines */}
            <g stroke="#e2e8f0" strokeOpacity="0.24" strokeWidth="2.5" fill="none">
              <rect x="44" y="42" width="912" height="516" rx="4" />
              <line x1="500" y1="42" x2="500" y2="558" />
              <circle cx="500" cy="300" r="76" />
              <circle cx="500" cy="300" r="4" fill="#e2e8f0" fillOpacity="0.4" />
              {/* Left penalty area */}
              <rect x="44" y="162" width="142" height="276" />
              <rect x="44" y="228" width="52" height="144" />
              <rect x="28" y="262" width="16" height="76" stroke="#C4F82A" strokeOpacity="0.55" />
              {/* Right penalty area */}
              <rect x="814" y="162" width="142" height="276" />
              <rect x="904" y="228" width="52" height="144" />
              <rect x="956" y="262" width="16" height="76" stroke="#C4F82A" strokeOpacity="0.55" />
            </g>

            {/* Preview subtle option hints before selection */}
            {!selectedOption &&
              scenario.options.map((opt) => (
                <path
                  key={opt.id}
                  d={buildPolylinePath(opt.trajectory)}
                  fill="none"
                  stroke="#C4F82A"
                  strokeOpacity="0.16"
                  strokeWidth="3"
                  strokeDasharray="8 10"
                />
              ))}

            {/* Active animated trajectory */}
            {selectedOption && pathD && (
              <g>
                <path
                  d={pathD}
                  fill="none"
                  stroke={selectedOption.isCorrect ? "#C4F82A" : "#F87171"}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="12 10"
                  markerEnd={selectedOption.isCorrect ? "url(#arrow-good)" : "url(#arrow-bad)"}
                  style={{ animation: "laib-dash 0.9s linear infinite" }}
                />
                {endPoint && (
                  <circle
                    cx={endPoint.x}
                    cy={endPoint.y}
                    r="14"
                    fill={selectedOption.isCorrect ? "#C4F82A" : "#F87171"}
                    fillOpacity="0.22"
                  />
                )}
              </g>
            )}

            {/* Players */}
            {scenario.players.map((player) => {
              const isAlly = player.team === "ally";
              const isTarget = selectedOption?.targetPlayerId === player.id;
              return (
                <g key={player.id} transform={`translate(${player.x}, ${player.y})`}>
                  {player.hasBall && (
                    <circle
                      r="30"
                      fill="none"
                      stroke="#C4F82A"
                      strokeWidth="2.5"
                      strokeOpacity="0.65"
                      style={{ animation: "laib-pulse-ring 1.8s ease-in-out infinite", transformOrigin: "0 0" }}
                    />
                  )}
                  {isTarget && (
                    <circle
                      r="29"
                      fill="none"
                      stroke={selectedOption?.isCorrect ? "#C4F82A" : "#F87171"}
                      strokeWidth="3"
                    />
                  )}
                  <circle
                    r="21"
                    fill={isAlly ? "#C4F82A" : "#1E293B"}
                    stroke={isAlly ? "#0B0F19" : "#F87171"}
                    strokeWidth="3"
                  />
                  <text
                    y="6"
                    textAnchor="middle"
                    fill={isAlly ? "#0B0F19" : "#F8FAFC"}
                    fontSize="16"
                    fontWeight="700"
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    {player.number}
                  </text>
                  <text
                    y="38"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="13"
                    fontWeight="500"
                  >
                    {player.role}
                  </text>
                  {player.hasBall && (
                    <circle cx="19" cy="-16" r="7" fill="#ffffff" stroke="#0B0F19" strokeWidth="2" />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-move" /> فريقك
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-destructive bg-surface" /> الخصم
          </span>
        </div>

        {/* Tactical Choices */}
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {scenario.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            const stateClass = !isSelected
              ? "border-border bg-background/60 hover:border-move/50"
              : option.isCorrect
                ? "border-move bg-move/15 laib-glow-lime"
                : "border-destructive bg-destructive/10";

            return (
              <button
                key={option.id}
                type="button"
                disabled={Boolean(solvedStages[scenario.id])} onClick={() => handleSelectOption(option)}
                className={`rounded-xl border p-4 text-right transition-all ${stateClass}`}
              >
                <div className="text-sm font-bold text-foreground">{option.label}</div>
                
              </button>
            );
          })}
        </div>

        {/* Visual Feedback */}
        {selectedOption && (
          <div
            className={`mt-5 flex flex-col items-start justify-between gap-4 rounded-xl border p-4 sm:flex-row sm:items-center ${
              selectedOption.isCorrect
                ? "border-move/50 bg-move/10"
                : "border-destructive/50 bg-destructive/10"
            }`}
          >
            <div className="flex items-start gap-3">
              {selectedOption.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-move" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
              )}
              <div><p className="text-sm font-medium text-foreground">{selectedOption.feedback}</p>{selectedOption.isCorrect && failedAttempts[scenario.id] && <p className="mt-2 text-xs font-semibold text-destructive">إجابة صحيحة، لكن سبق أن أخطأت في هذا السيناريو؛ لذلك لن تُحتسب نقاطه.</p>}{selectedOption.isCorrect && !failedAttempts[scenario.id] && <p className="mt-2 text-xs font-semibold text-move">إجابة صحيحة من أول محاولة! ستُحتسب 10 نقاط.</p>}</div>
            </div>

            {selectedOption.isCorrect ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-move px-5 py-2.5 text-sm font-bold text-move-foreground transition-transform hover:scale-[1.02]"
              >
                {stageIndex + 1 < scenarios.length ? "السيناريو التالي" : "عرض النتيجة"}
                <ArrowLeft className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSelectedOptionId(null)}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground hover:border-move/40"
              >
                جرّب خيارًا آخر
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}