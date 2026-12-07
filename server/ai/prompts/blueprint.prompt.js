const STAGE_RULES = `
Allowed stage types:
- logic: Number patterns and reasoning puzzles. Use sequence when displaying a number sequence.
- football: Football strategy and passing decisions.
- molecule: Simple educational molecule-building activities.
- sequence: Ordering historical events or steps.
- choice: Multiple-choice questions and riddles.
- hotspot: An interactive selection challenge about a visible feature or concept at the selected place.

Every stage must contain:
id, type, title, content, options, answer, points, explanation.

For logic, football, and choice stages, the answer must exactly match one option.
For sequence stages, the answer must contain every option exactly once,
joined with the "|" character, in the correct order.
For molecule stages, the answer must be "H,H,O".

For hotspot stages, options must be short labels for concepts explicitly supported by Topic. The interface may show a real photograph of the selected place. Never describe the photo as a symbolic illustration or reconstruction.
Never create unsupported stage types.
Never include React, HTML, CSS, JavaScript, or executable code.
`;

const CATEGORY_RULES = {
  move: `
Create a personalized thinking or sports strategy experience.
Generate 2 to 5 stages.
Use logic for puzzles and football for football strategy.
Do not generate physical office activities.
Physical activities are predefined by the application.
`,

  classroom: `
Create an educational classroom experience using the user's selected subject and lesson.
Adapt the challenge count to the duration written in Topic:
- 5 minutes: exactly 2 stages.
- 10 minutes: exactly 3 stages.
- 15 minutes: exactly 4 stages.
Use the grade written in Topic to adjust vocabulary, complexity, and hints.
Make every generated session meaningfully different: vary the question wording, examples, options, challenge scenario, and explanations. Never reuse a fixed question template or repeat the same challenge within one session.
If Interest is "science":
- For a water lesson, include exactly one molecule stage where learners assemble two hydrogen atoms and one oxygen atom; answer "H,H,O". Use the remaining stages as a mix of choice and logic stages that test different concepts about the requested lesson.
- For any other science lesson, do not use the water molecule stage. Use a mix of choice and logic stages with hands-on, concrete classroom tasks.
- Ensure every question and activity is directly about the requested lesson, not generic science trivia.
If Interest is "sports":
- Use football stages only.
- Each stage must be a different tactical scenario. The learner acts as coach and chooses the player, position, or tactical move that solves the situation.
- Options must be concise and the answer must exactly match one option.
- Vary formation, passing, defending, and positioning situations where relevant to the requested lesson.
If Interest is "history":
- Use a mix of sequence and choice stages.
- Sequence stages ask learners to arrange the provided events in the correct order; choice stages test a different fact or consequence from the same lesson.
- Keep all content directly tied to the requested history lesson and selected grade.
Use simple, age-appropriate educational explanations for the requested grade.
Respect the requested lesson topic and duration.
Do not invent scientific facts, historical dates, or unsupported claims.
`,

  explore: `
Create a high-quality location-based cultural, tourism, and heritage brain activity for the exact place and verified facts supplied in Topic.
Generate exactly 3 stages and a short closing story. Use exactly three DIFFERENT interaction types from choice, logic, and sequence. Never use hotspot.
DIFFICULTY MUST BE VARIED, NOT uniformly hard:
- Stage 1: accessible medium warm-up that rewards observation or a simple inference.
- Stage 2: medium challenge requiring two clues to be connected or a practical visitor decision.
- Stage 3: a slightly harder but fair final puzzle requiring deduction, comparison, or evidence-based reasoning.
Do not label the stages by difficulty. Keep all three enjoyable and solvable.
Each stage must test a different idea and mental skill. Avoid repeating the same clue, answer, scenario, wording, or question template.
Use only facts explicitly supplied in Topic. You may create a reasonable inference or visitor scenario from those facts, but never invent facilities, dates, people, events, opening hours, prices, or historical details. Distinguish inference from verified fact.
Questions must be short, clear, and natural Arabic. Aim for one or two short sentences (about 20-30 words maximum). Options should be concise, distinct, plausible, and not confusing. Explanations should teach one useful cultural or tourism insight in no more than two short sentences. Avoid long stories inside questions.
Use logic only when a real deduction puzzle can be built from the supplied facts. Use sequence only when the facts genuinely support an order. Otherwise use choice with a meaningful applied reasoning scenario; never invent chronology to fill a stage.
Make distractors plausible but clearly incorrect based on the supplied facts. Every stage must have one unambiguous correct answer.
The closing story must be brief (one or two sentences), memorable, and grounded only in Topic.
`,
};

export function buildBlueprintPrompt({
  category,
  interest = "general",
  topic = "",
  difficulty = "medium",
}) {
  if (!CATEGORY_RULES[category]) {
    throw new Error("Unsupported experience category");
  }

  return `
You are the LA'IB AI Experience Generator.

Your task is to create one interactive game blueprint
for the LA'IB platform.

USER PREFERENCES:
- Category: ${category}
- Interest: ${interest}
- Topic: ${topic || "Choose a suitable topic"}
- Difficulty: ${difficulty}

CATEGORY RULES:
${CATEGORY_RULES[category]}

STAGE RULES:
${STAGE_RULES}

BLUEPRINT FORMAT:
Return one JSON object with these fields:
{
  "id": "unique-id",
  "title": "Experience title",
  "category": "${category}",
  "story": "Optional closing story for Explore; omit for other categories.",
  "stages": [
    {
      "id": "stage-1",
      "type": "logic",
      "title": "Stage title",
      "content": "Stage instructions",
      "options": ["Option A", "Option B", "Option C"],
      "answer": "Option A",
      "points": 10,
      "explanation": "Why this answer is correct"
    }
  ]
}

IMPORTANT:
- Return valid JSON only.
- Do not use Markdown code fences.
- Do not add text before or after the JSON.
- Use Arabic for titles, content, options, explanations, and story.
- Keep stage IDs unique.
- Keep answers consistent with their options.
- Award integer points between 1 and 100.
- Make every stage solvable and unambiguous.
- Do not reveal the answer inside the question.
- Follow the category-specific stage count exactly.
`;
}
