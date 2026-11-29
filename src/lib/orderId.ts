const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

const randomChar = () =>
  ALPHABET[Math.floor(Math.random() * ALPHABET.length)];

export const generateOrderId = (): string => {
  const suffix = Array.from({ length: 4 }, randomChar).join("");
  return `KH-DEMO-${suffix}`;
};

export const generateLineId = (): string => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `ln-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
};
