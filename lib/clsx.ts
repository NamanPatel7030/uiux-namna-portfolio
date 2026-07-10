/**
 * Tiny conditional className joiner. Avoids pulling in the full
 * `clsx` package since the portfolio only ever needs the basics.
 */
export function clsx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}