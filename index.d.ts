export declare const prefixes: {
  carriers: Record<string, string[]>;
  lessors: Record<string, string[]>;
};

export declare function computeCheckDigit(first10: string): number | null;
export declare function isValidContainerNumber(raw: string): boolean;
export declare function identifyPrefix(
  raw: string,
): { kind: "carrier" | "lessor"; name: string; prefix: string } | null;
