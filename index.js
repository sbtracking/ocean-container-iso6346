import prefixes from "./prefixes.json" with { type: "json" };

const CONTAINER_RE = /^([A-Z]{3})([UJZ])(\d{6})(\d)$/;

function charValue(ch) {
  if (ch >= "0" && ch <= "9") return Number(ch);
  const code = ch.charCodeAt(0) - 65; // A = 0
  let value = 10 + code;
  if (value >= 11) value += 1;
  if (value >= 22) value += 1;
  if (value >= 33) value += 1;
  return value;
}

/**
 * Compute the ISO 6346 check digit for a 10-character container prefix + serial.
 * @param {string} first10
 * @returns {number | null}
 */
export function computeCheckDigit(first10) {
  const clean = String(first10 ?? "").trim().toUpperCase();
  if (!/^[A-Z]{3}[UJZ]\d{6}$/.test(clean)) return null;
  let sum = 0;
  for (let i = 0; i < 10; i += 1) {
    sum += charValue(clean[i]) * (1 << i);
  }
  return (sum % 11) % 10;
}

/**
 * Validate an 11-character ISO 6346 ocean container number.
 * @param {string} raw
 * @returns {boolean}
 */
export function isValidContainerNumber(raw) {
  const id = String(raw ?? "").trim().toUpperCase();
  const match = id.match(CONTAINER_RE);
  if (!match) return false;
  return computeCheckDigit(id.slice(0, 10)) === Number(match[4]);
}

/**
 * Identify whether a 4-letter container prefix belongs to a major carrier or a leasing company.
 * @param {string} raw
 * @returns {{ kind: "carrier" | "lessor", name: string, prefix: string } | null}
 */
export function identifyPrefix(raw) {
  const prefix = String(raw ?? "").trim().toUpperCase().slice(0, 4);
  if (!/^[A-Z]{4}$/.test(prefix)) return null;

  for (const [name, list] of Object.entries(prefixes.carriers)) {
    if (list.includes(prefix)) return { kind: "carrier", name, prefix };
  }
  for (const [name, list] of Object.entries(prefixes.lessors)) {
    if (list.includes(prefix)) return { kind: "lessor", name, prefix };
  }
  return null;
}

export { prefixes };
