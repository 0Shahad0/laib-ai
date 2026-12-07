import { ArrowUpLeft } from "lucide-react";
import { TEAM_MEMBERS } from "../../../data/team-data";

export function TeamView() {
  return (
    <section className="mx-auto w-full max-w-4xl space-y-8">
      <div className="text-center">
        <span className="font-display text-xs font-semibold tracking-widest text-move uppercase">
          TEAM · LA&apos;IB AI
        </span>
        <h1 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
          فريق <span className="text-move">لَعِب</span>
        </h1>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {TEAM_MEMBERS.map((member) => {
          const isLime = member.accent === "lime";
          return (
            <article
              key={member.id}
              className={`group overflow-hidden rounded-3xl border bg-surface transition-all duration-300 hover:-translate-y-1 ${
                isLime
                  ? "border-move/35 hover:border-move/70 laib-glow-lime"
                  : "border-classroom/35 hover:border-classroom/70 laib-glow-violet"
              }`}
            >
              {/* Portrait Area */}
              <div className="relative aspect-square w-full overflow-hidden bg-background">
                <img
                  src={member.portrait}
                  alt={member.name}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />

                <span
                  className={`absolute top-4 right-4 rounded-full border bg-background/75 px-3 py-1 font-display text-[11px] font-semibold tracking-wider backdrop-blur-sm ${
                    isLime
                      ? "border-move/40 text-move"
                      : "border-classroom/40 text-classroom"
                  }`}
                >
                  {member.code}
                </span>
              </div>

              {/* Card Footer — Portrait, Name, Role, LinkedIn */}
              <div className="flex items-end justify-between gap-4 p-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{member.name}</h2>
                  <p
                    className={`mt-1 font-display text-sm font-medium ${
                      isLime ? "text-move" : "text-classroom"
                    }`}
                    dir="ltr"
                  >
                    {member.role}
                  </p>
                </div>

                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn — ${member.name}`}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-4 py-2.5 font-display text-xs font-bold transition-all ${
                    isLime
                      ? "border-move/50 bg-move text-move-foreground hover:opacity-90"
                      : "border-classroom/50 bg-classroom text-classroom-foreground hover:opacity-90"
                  }`}
                >
                  <span>LinkedIn</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}