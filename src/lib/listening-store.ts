import type { IeltsListeningTest } from "@/types/ielts-listening";
import { SAMPLE_IELTS_LISTENING_TESTS } from "@/data/ielts-listening";

const LISTENING_STORAGE_KEY = "quizora_ielts_listening_tests_v1";

export function loadListeningTests(): IeltsListeningTest[] {
  if (typeof window === "undefined") return SAMPLE_IELTS_LISTENING_TESTS;
  try {
    const raw = window.localStorage.getItem(LISTENING_STORAGE_KEY);
    if (!raw) return SAMPLE_IELTS_LISTENING_TESTS;
    const parsed = JSON.parse(raw) as IeltsListeningTest[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : SAMPLE_IELTS_LISTENING_TESTS;
  } catch {
    return SAMPLE_IELTS_LISTENING_TESTS;
  }
}

export function saveListeningTests(tests: IeltsListeningTest[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LISTENING_STORAGE_KEY, JSON.stringify(tests));
  } catch {
    // Handle storage quota limits gracefully
  }
}

export function getListeningTestById(id: string): IeltsListeningTest | undefined {
  return loadListeningTests().find((t) => t.id === id);
}
