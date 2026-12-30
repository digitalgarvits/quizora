/**
 * Minimal, dependency-free class name utility for Tailwind CSS components.
 */
export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}
