const KH_DIGITS = "០១២៣៤៥៦៧៨៩";

/** Convert Arabic digits to Khmer digits: 868 → ៨៦៨ */
export const kh = (value: number | string) => String(value).replace(/\d/g, (d) => KH_DIGITS[Number(d)]);

/** Two-digit Khmer index: 1 → ០១ */
export const kh2 = (n: number) => kh(String(n).padStart(2, "0"));
