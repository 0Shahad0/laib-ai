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
If Interest is "math":
- Create mathematical thinking activities directly about the requested lesson, not sports or generic trivia.
- Use a varied mix of logic and choice stages. Use short calculations, number patterns, estimation, spatial reasoning, or practical word problems only when they fit the lesson and grade.
- Each stage must test a different mathematical skill; avoid repeating the same operation or question pattern.
- Make learners reason, compare, calculate, or discover a pattern rather than simply recall a definition.
- Keep numbers and wording clear, age-appropriate, and solvable without a calculator unless the lesson explicitly requires one.
- Ensure every problem has exactly one correct answer, and the answer exactly matches one option.
If Interest is "history":
- Use a mix of sequence and choice stages.
- Sequence stages ask learners to arrange the provided events in the correct order; choice stages test a different fact or consequence from the same lesson.
- Keep all content directly tied to the requested history lesson and selected grade.
Use simple, age-appropriate educational explanations for the requested grade.
Respect the requested lesson topic and duration.
Do not invent scientific facts, historical dates, or unsupported claims.
`,

  explore: `
Create a short, high-quality cultural and tourism brain game about the exact place and facts in Topic.
Return exactly 3 stages and a very short closing story.
Use a varied mix of choice, logic, and sequence where each format genuinely fits the facts. Do not force a format that would create inaccurate or artificial questions. Never use hotspot.
DIFFICULTY: stage 1 easy-to-medium, stage 2 medium, stage 3 challenging but fair. Difficulty must progress gently; do not make every stage hard.
Each stage must assess a DIFFERENT skill: for example, observation, connecting clues, practical visitor judgment, deduction, or distinguishing fact from assumption. No repeated question patterns, clues, answers, or scenarios.
Write concise, clear, natural Arabic. Strict length limits:
- title: 2-5 words.
- content: one short sentence, maximum 18 Arabic words.
- options: 3 or 4 short options, ideally 2-5 words each.
- explanation: one useful sentence, maximum 18 Arabic words.
- story: one short closing sentence, maximum 20 words.
Make the activity engaging and mentally stimulating, not a basic recall quiz. Include at least one reasoning puzzle and one useful cultural or visitor insight when the facts allow.
Use ONLY facts explicitly supplied in Topic. Scenarios and deductions may be created from those facts, but never invent facilities, dates, people, events, opening hours, prices, or historical details. Clearly avoid presenting assumptions as facts.
Every question must have one unambiguous correct answer. Distractors should be plausible, distinct, and clearly wrong from the supplied facts.
Keep the complete JSON compact. Do not add introductory text or lengthy narrative.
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
