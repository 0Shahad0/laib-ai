const STAGE_RULES = `
Allowed stage types:
- logic: Number patterns and reasoning puzzles. Use sequence when displaying a number sequence.
- football: Football strategy and passing decisions.
- molecule: Simple educational molecule-building activities.
- sequence: Ordering historical events or steps.
- choice: Multiple-choice questions and riddles.

Every stage must contain:
id, type, title, content, options, answer, points, explanation.

For logic, football, and choice stages, the answer must exactly match one option.
For sequence stages, the answer must contain every option exactly once,
joined with the "|" character, in the correct order.
For molecule stages, the answer must be "H,H,O".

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
If Interest is "science":
- Generate 1 to 3 stages.
- Use molecule stages only.
- Each stage must be a hands-on atom-assembly challenge about the requested science lesson.
- For water, ask learners to assemble exactly two hydrogen atoms and one oxygen atom; answer must be "H,H,O".
- Keep every activity focused on the requested science lesson.
If Interest is "sports":
- Generate 2 to 4 stages.
- Use football stages only.
- Each stage must present a football tactics challenge where the learner acts as the coach and chooses which player or position solves the situation.
- Options must be concise player labels or tactical choices; the answer must exactly match one option.
- Keep the challenge appropriate to the selected grade and requested sports lesson.
If Interest is "history":
- Generate 2 to 4 stages.
- Use sequence stages only.
- Each stage must ask learners to arrange the provided historical events or steps in the correct order.
- Keep every activity focused on the requested history lesson.
Use simple, age-appropriate educational explanations for the requested grade.
Respect the requested lesson topic.
Do not invent scientific facts, historical dates, or unsupported claims.
`,

  explore: `
Create a fictional cultural treasure adventure.
Generate exactly 3 stages.
Use choice stages only.
Each stage represents one treasure chest.
Keep the adventure fictional.
Do not claim that fictional riddles or objects are real facts about Bayt Althaqafa.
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
Return one JSON object with exactly these fields:
{
  "id": "unique-id",
  "title": "Experience title",
  "category": "${category}",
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
- Use Arabic for titles, content, options, and explanations.
- Keep stage IDs unique.
- Keep answers consistent with their options.
- Award integer points between 1 and 100.
- Make every stage solvable and unambiguous.
- Do not reveal the answer inside the question.
- Follow the category-specific stage count exactly.
`;
}