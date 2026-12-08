import type { Challenge, ChallengeAnswer } from "./types";

/** Normalises Arabic text so small spelling differences (hamza, taa marbuta, diacritics) still match. */
export function normalizeArabic(value: string): string {
  return value.normalize("NFKC").toLowerCase()
    .replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640\u200b-\u200f\u202a-\u202e\u2060\ufeff]/g, "")
    .replace(/[إأآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي")
    .replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-0x660))
    .replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-0x6f0))
    .replace(/[\p{P}]/gu," ").trim().replace(/\s+/g," ");
}
function variants(value:string): Set<string> {
  const clean=normalizeArabic(value);
  const bare=clean.replace(/^(?:(?:الاجابه|الجواب|الحل)\s*(?:هو|هي)?\s+|(?:هو|هي)\s+)/,"");
  const forms=new Set<string>();
  for(const s of [clean,bare]){
    if(!s)continue;
    forms.add(s);
    forms.add(s.split(" ").map(w=>w.startsWith("ال")&&w.length>3?w.slice(2):w).join(" "));
  }
  return forms;
}
export function matchesRiddle(given:string, accepted:string[]):boolean {
  const input=variants(given);
  if(!input.size)return false;
  return accepted.some(answer=>[...variants(answer)].some(v=>input.has(v)));
}

export function isAnswerCorrect(challenge: Challenge, answer: ChallengeAnswer): boolean {
  switch (challenge.kind) {
    case "multiple-choice":
    case "pattern":
      return answer.kind === "option" && answer.index === challenge.correctIndex;
    case "riddle": {
      if (answer.kind !== "text") return false;
      return matchesRiddle(answer.value, challenge.acceptedAnswers);
    }
    case "ordering":
      return (
        answer.kind === "order" &&
        answer.items.length === challenge.correctOrder.length &&
        answer.items.every((item, i) => item === challenge.correctOrder[i])
      );
    case "true-false":
      return answer.kind === "boolean" && answer.value === challenge.answer;
    case "host-judged":
      return answer.kind === "host" && answer.accepted;
  }
}

export function describeCorrectAnswer(challenge: Challenge): string {
  switch (challenge.kind) {
    case "multiple-choice":
    case "pattern":
      return challenge.options[challenge.correctIndex] ?? "";
    case "riddle":
      return challenge.acceptedAnswers[0] ?? "";
    case "ordering":
      return challenge.correctOrder.join(" ← ");
    case "true-false":
      return challenge.answer ? "صح" : "خطأ";
    case "host-judged":
      return "تحدٍّ يحكم فيه المضيف";
  }
}
