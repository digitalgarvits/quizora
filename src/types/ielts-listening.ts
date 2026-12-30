export type ListeningBlockType =
  | "fill_blanks"
  | "mcq_single"
  | "mcq_multi"
  | "map_labelling"
  | "matching";

export interface BlankFieldItem {
  id: string;
  questionNumber: number;
  labelBefore: string;
  labelAfter?: string;
  correctAnswers: string[]; // supports synonyms e.g. ["centre", "center"]
}

export interface McqOption {
  letter: string; // "A", "B", "C", "D", "E"
  text: string;
}

export interface McqQuestionItem {
  id: string;
  questionNumber: number;
  prompt: string;
  options: McqOption[];
  correctLetters: string[]; // 1 for mcq_single, 2+ for mcq_multi
  imageUrl?: string;
}

export interface LabelQuestionItem {
  id: string;
  questionNumber: number;
  label: string;
  correctLetter: string;
}

export interface ListeningBlock {
  id: string;
  type: ListeningBlockType;
  title: string;
  instruction: string;
  // Shared optional visual (for map/diagram labelling, table, or MCQ picture)
  imageUrl?: string;
  imageCaption?: string;
  // Shared option box for map_labelling / matching
  optionBox?: McqOption[];
  // Block payloads
  blanks?: BlankFieldItem[];
  mcqs?: McqQuestionItem[];
  labels?: LabelQuestionItem[];
}

export interface ListeningPart {
  id: string;
  partNumber: 1 | 2 | 3 | 4;
  title: string;
  context: string;
  audioUrl?: string;
  audioFileName?: string;
  blocks: ListeningBlock[];
}

export interface IeltsListeningTest {
  id: string;
  title: string;
  code: string;
  module: "Academic" | "General Training";
  durationMinutes: number;
  fullAudioUrl?: string;
  fullAudioFileName?: string;
  allowReplay: boolean;
  status: "Published" | "Draft";
  parts: ListeningPart[];
  assignedBatchIds?: string[];
  assignedStudentIds?: string[];
  createdAt: string;
  updatedAt: string;
}

export type ListeningAnswerMap = Record<number, string>; // questionNumber -> text or "A" or "A,C"

export function estimateIeltsBand(correct: number, total: number): number {
  if (total <= 0) return 0;
  const scaled = (correct / total) * 40;
  if (scaled >= 39) return 9.0;
  if (scaled >= 37) return 8.5;
  if (scaled >= 35) return 8.0;
  if (scaled >= 32) return 7.5;
  if (scaled >= 30) return 7.0;
  if (scaled >= 26) return 6.5;
  if (scaled >= 23) return 6.0;
  if (scaled >= 18) return 5.5;
  if (scaled >= 16) return 5.0;
  if (scaled >= 13) return 4.5;
  if (scaled >= 10) return 4.0;
  if (scaled >= 6) return 3.5;
  return 3.0;
}

export function getTestQuestionNumbers(test: IeltsListeningTest): number[] {
  const nums: number[] = [];
  test.parts.forEach((p) => {
    p.blocks.forEach((b) => {
      b.blanks?.forEach((bl) => nums.push(bl.questionNumber));
      b.mcqs?.forEach((m) => nums.push(m.questionNumber));
      b.labels?.forEach((l) => nums.push(l.questionNumber));
    });
  });
  return Array.from(new Set(nums)).sort((a, b) => a - b);
}

export interface GradedQuestionResult {
  questionNumber: number;
  partNumber: number;
  type: ListeningBlockType;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
}

export function gradeListeningTest(
  test: IeltsListeningTest,
  answers: ListeningAnswerMap
): {
  results: GradedQuestionResult[];
  correctCount: number;
  totalCount: number;
  percentage: number;
  estimatedBand: number;
} {
  const results: GradedQuestionResult[] = [];

  test.parts.forEach((part) => {
    part.blocks.forEach((block) => {
      if (block.type === "fill_blanks" && block.blanks) {
        block.blanks.forEach((b) => {
          const userVal = (answers[b.questionNumber] ?? "").trim();
          const normUser = userVal.toLowerCase().replace(/\s+/g, " ");
          const isCorrect =
            normUser.length > 0 &&
            b.correctAnswers.some(
              (acc) => acc.trim().toLowerCase().replace(/\s+/g, " ") === normUser
            );
          results.push({
            questionNumber: b.questionNumber,
            partNumber: part.partNumber,
            type: block.type,
            prompt: `${b.labelBefore} ______ ${b.labelAfter || ""}`.trim(),
            userAnswer: userVal || "(No answer)",
            correctAnswer: b.correctAnswers.join(" / "),
            isCorrect,
          });
        });
      }

      if ((block.type === "mcq_single" || block.type === "mcq_multi") && block.mcqs) {
        block.mcqs.forEach((m) => {
          const raw = (answers[m.questionNumber] ?? "").trim().toUpperCase();
          const userSet = raw
            ? raw
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
                .sort()
            : [];
          const expectedSet = [...m.correctLetters].map((s) => s.toUpperCase()).sort();
          const isCorrect =
            userSet.length === expectedSet.length &&
            userSet.every((val, i) => val === expectedSet[i]);

          results.push({
            questionNumber: m.questionNumber,
            partNumber: part.partNumber,
            type: block.type,
            prompt: m.prompt,
            userAnswer: userSet.length ? userSet.join(", ") : "(No answer)",
            correctAnswer: expectedSet.join(", "),
            isCorrect,
          });
        });
      }

      if ((block.type === "map_labelling" || block.type === "matching") && block.labels) {
        block.labels.forEach((l) => {
          const userVal = (answers[l.questionNumber] ?? "").trim().toUpperCase();
          const isCorrect = userVal === l.correctLetter.toUpperCase();
          results.push({
            questionNumber: l.questionNumber,
            partNumber: part.partNumber,
            type: block.type,
            prompt: l.label,
            userAnswer: userVal || "(No answer)",
            correctAnswer: l.correctLetter.toUpperCase(),
            isCorrect,
          });
        });
      }
    });
  });

  const sorted = results.sort((a, b) => a.questionNumber - b.questionNumber);
  const correctCount = sorted.filter((r) => r.isCorrect).length;
  const totalCount = sorted.length;
  const percentage = totalCount ? Number(((correctCount / totalCount) * 100).toFixed(1)) : 0;
  const estimatedBand = estimateIeltsBand(correctCount, totalCount);

  return { results, correctCount, totalCount, percentage, estimatedBand };
}
