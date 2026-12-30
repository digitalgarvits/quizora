import type { IeltsListeningTest } from "@/types/ielts-listening";

/**
 * Clean built-in SVG exhibition floor plan (original artwork)
 * encoded as a data URL so Part 2 Map Labelling works out of the box.
 */
export const SAMPLE_FLOOR_PLAN_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
  <rect width="640" height="420" fill="#F8FAFC" rx="12"/>
  <rect x="24" y="24" width="592" height="372" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" rx="8"/>
  <text x="320" y="54" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#172033">HARBOUR EXHIBITION HALL — FLOOR PLAN</text>
  <!-- North Corridor -->
  <rect x="52" y="76" width="120" height="80" fill="#EFF3FC" stroke="#3157C8" stroke-width="2" rx="6"/>
  <text x="112" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#3157C8">A</text>
  <rect x="202" y="76" width="236" height="68" fill="#EFF3FC" stroke="#3157C8" stroke-width="2" rx="6"/>
  <text x="320" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#3157C8">B</text>
  <rect x="468" y="76" width="120" height="80" fill="#EFF3FC" stroke="#3157C8" stroke-width="2" rx="6"/>
  <text x="528" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#3157C8">C</text>
  <!-- Central Walkway -->
  <rect x="192" y="168" width="256" height="72" fill="#F1F5F9" stroke="#94A3B8" stroke-dasharray="6 4" stroke-width="1.5" rx="6"/>
  <text x="320" y="209" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="600" fill="#475569">CENTRAL COURTYARD</text>
  <!-- Side Zones -->
  <rect x="52" y="182" width="110" height="92" fill="#ECFDF5" stroke="#16A36A" stroke-width="2" rx="6"/>
  <text x="107" y="236" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#16A36A">D</text>
  <rect x="478" y="182" width="110" height="92" fill="#ECFDF5" stroke="#16A36A" stroke-width="2" rx="6"/>
  <text x="533" y="236" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#16A36A">E</text>
  <!-- South Entry -->
  <rect x="52" y="302" width="150" height="66" fill="#FFFBEB" stroke="#E5A12B" stroke-width="2" rx="6"/>
  <text x="127" y="342" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#B45309">F</text>
  <rect x="245" y="328" width="150" height="50" fill="#172033" rx="6"/>
  <text x="320" y="358" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF">MAIN ENTRANCE</text>
  <rect x="438" y="302" width="150" height="66" fill="#FFFBEB" stroke="#E5A12B" stroke-width="2" rx="6"/>
  <text x="513" y="342" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#B45309">G</text>
</svg>
`)}`;

/**
 * Original IELTS Academic Listening 4-Part practice test demonstrating:
 * - Part 1: Form Completion (Fill in the Blanks)
 * - Part 2: Floor Plan / Map Labelling (with Picture) + Multi-Answer MCQ
 * - Part 3: Single MCQ + Matching
 * - Part 4: Lecture Note Completion (Fill in the Blanks)
 */
export const SAMPLE_IELTS_LISTENING_TESTS: IeltsListeningTest[] = [
  {
    id: "ielts-listen-cam-style-1",
    title: "IELTS Academic Listening Mock — Test 04 (Cambridge Format)",
    code: "IELTS-L-04",
    module: "Academic",
    durationMinutes: 30,
    allowReplay: true,
    status: "Published",
    createdAt: "2026-12-20T09:00:00Z",
    updatedAt: "2026-12-22T09:00:00Z",
    parts: [
      {
        id: "part-1",
        partNumber: 1,
        title: "Town Community Library Survey",
        context: "A dialogue between a resident and a survey researcher about local library services.",
        blocks: [
          {
            id: "b-1",
            type: "fill_blanks",
            title: "Questions 1–5 · Visitor Survey Form",
            instruction: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",
            blanks: [
              {
                id: "bl-1",
                questionNumber: 1,
                labelBefore: "Visitor's surname:",
                labelAfter: "",
                correctAnswers: ["Henderson"],
              },
              {
                id: "bl-2",
                questionNumber: 2,
                labelBefore: "Preferred visit day:",
                labelAfter: "mornings",
                correctAnswers: ["Saturday", "Saturdays"],
              },
              {
                id: "bl-3",
                questionNumber: 3,
                labelBefore: "Most used service: quiet",
                labelAfter: "area on the second floor",
                correctAnswers: ["study", "reading"],
              },
              {
                id: "bl-4",
                questionNumber: 4,
                labelBefore: "Average number of books borrowed per month:",
                labelAfter: "",
                correctAnswers: ["6", "six"],
              },
              {
                id: "bl-5",
                questionNumber: 5,
                labelBefore: "Suggested addition: more charging points near the",
                labelAfter: "",
                correctAnswers: ["window", "windows"],
              },
            ],
          },
        ],
      },
      {
        id: "part-2",
        partNumber: 2,
        title: "Annual Trade & Design Exhibition",
        context: "An audio guide describing the Harbour Exhibition Hall layout and visitor highlights.",
        blocks: [
          {
            id: "b-2",
            type: "map_labelling",
            title: "Questions 6–9 · Exhibition Hall Map Labelling",
            instruction: "Label the map below. Choose the correct letter, A–G, next to Questions 6–9.",
            imageUrl: SAMPLE_FLOOR_PLAN_SVG,
            imageCaption: "Harbour Exhibition Hall Floor Plan (Demo SVG — Institutes can upload any PNG/JPG map)",
            optionBox: [
              { letter: "A", text: "North-west corner hall" },
              { letter: "B", text: "North central gallery" },
              { letter: "C", text: "North-east corner hall" },
              { letter: "D", text: "West wing beside courtyard" },
              { letter: "E", text: "East wing beside courtyard" },
              { letter: "F", text: "South-west beside entrance" },
              { letter: "G", text: "South-east beside entrance" },
            ],
            labels: [
              { id: "lb-6", questionNumber: 6, label: "Information Desk", correctLetter: "F" },
              { id: "lb-7", questionNumber: 7, label: "Keynote Lecture Theatre", correctLetter: "B" },
              { id: "lb-8", questionNumber: 8, label: "Refreshment Café", correctLetter: "E" },
              { id: "lb-9", questionNumber: 9, label: "Cloakroom & Lockers", correctLetter: "G" },
            ],
          },
          {
            id: "b-3",
            type: "mcq_multi",
            title: "Questions 10–11 · Multiple Choice (Choose TWO)",
            instruction: "Which TWO features are free for all registered exhibition visitors?",
            mcqs: [
              {
                id: "mcq-10",
                questionNumber: 10,
                prompt: "Select TWO letters (A–E) that are included with a standard visitor pass:",
                options: [
                  { letter: "A", text: "Printed exhibition catalogue" },
                  { letter: "B", text: "Guided morning architecture tour" },
                  { letter: "C", text: "Private parking reservation" },
                  { letter: "D", text: "High-speed Wi-Fi access" },
                  { letter: "E", text: "Evening networking dinner" },
                ],
                correctLetters: ["B", "D"],
              },
            ],
          },
        ],
      },
      {
        id: "part-3",
        partNumber: 3,
        title: "University Presentation on Eco-Homes",
        context: "Two students discuss design choices and research findings for their sustainability project.",
        blocks: [
          {
            id: "b-4",
            type: "mcq_single",
            title: "Questions 11–12 · Multiple Choice",
            instruction: "Choose the correct letter, A, B or C.",
            mcqs: [
              {
                id: "mcq-11",
                questionNumber: 11,
                prompt: "What surprised the students most during their first site visit?",
                options: [
                  { letter: "A", text: "How quickly recycled timber panels were installed" },
                  { letter: "B", text: "How loud the indoor ventilation system sounded" },
                  { letter: "C", text: "How expensive rainwater tanks were to maintain" },
                ],
                correctLetters: ["A"],
              },
              {
                id: "mcq-12",
                questionNumber: 12,
                prompt: "Which chart should they place first in their final presentation?",
                options: [
                  { letter: "A", text: "Annual heating cost comparisons" },
                  { letter: "B", text: "Construction timelines by region" },
                  { letter: "C", text: "Homeowner survey ratings" },
                ],
                correctLetters: ["A"],
              },
            ],
          },
          {
            id: "b-5",
            type: "matching",
            title: "Questions 13–15 · Matching Opinions",
            instruction: "What opinion do the students share about each housing feature? Choose the correct letter, A–E.",
            optionBox: [
              { letter: "A", text: "Best suited for cold climates" },
              { letter: "B", text: "Needs stronger government incentives" },
              { letter: "C", text: "Easy to retrofit in older flats" },
              { letter: "D", text: "Still too costly for first-time buyers" },
              { letter: "E", text: "Reduces summer cooling loads effectively" },
            ],
            labels: [
              { id: "mt-13", questionNumber: 13, label: "Green rooftop gardens", correctLetter: "E" },
              { id: "mt-14", questionNumber: 14, label: "Triple-glazed windows", correctLetter: "A" },
              { id: "mt-15", questionNumber: 15, label: "Smart LED lighting systems", correctLetter: "C" },
            ],
          },
        ],
      },
      {
        id: "part-4",
        partNumber: 4,
        title: "Academic Lecture: Soundscapes in Recovery Wards",
        context: "A monologue lecture summarising recent research on acoustic environments and patient comfort.",
        blocks: [
          {
            id: "b-6",
            type: "fill_blanks",
            title: "Questions 16–20 · Lecture Notes",
            instruction: "Complete the notes below. Write ONE WORD ONLY for each answer.",
            blanks: [
              {
                id: "bl-16",
                questionNumber: 16,
                labelBefore: "Early hospital studies focused mainly on reducing",
                labelAfter: "levels overnight.",
                correctAnswers: ["noise"],
              },
              {
                id: "bl-17",
                questionNumber: 17,
                labelBefore: "Slow instrumental playlists helped lower patients' perceived",
                labelAfter: "before surgery.",
                correctAnswers: ["stress", "anxiety"],
              },
              {
                id: "bl-18",
                questionNumber: 18,
                labelBefore: "Participants preferred gentle",
                labelAfter: "rather than vocal tracks during rest.",
                correctAnswers: ["piano", "guitar"],
              },
              {
                id: "bl-19",
                questionNumber: 19,
                labelBefore: "Allowing patients to select their own audio increased overall",
                labelAfter: "",
                correctAnswers: ["comfort", "satisfaction"],
              },
              {
                id: "bl-20",
                questionNumber: 20,
                labelBefore: "Researchers recommend longer trials covering post-discharge",
                labelAfter: "",
                correctAnswers: ["sleep", "recovery"],
              },
            ],
          },
        ],
      },
    ],
  },
];
