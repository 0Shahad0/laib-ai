import type { Challenge, ChallengeAnswer } from "./types";

/** Normalises Arabic text so small spelling differences (hamza, taa marbuta, diacritics) still match. */
export function normalizeArabic(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[إأآا]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/^ال/, "")
    .replace(/\s+/g, " ");
}

export function isAnswerCorrect(challenge: Challenge, answer: ChallengeAnswer): boolean {
  switch (challenge.kind) {
    case "multiple-choice":
    case "pattern":
      return answer.kind === "option" && answer.index === challenge.correctIndex;
    case "riddle": {
      if (answer.kind !== "text") return false;
      const given = normalizeArabic(answer.value);
      if (!given) return false;
      return challenge.acceptedAnswers.some((a) => normalizeArabic(a) === given);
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
