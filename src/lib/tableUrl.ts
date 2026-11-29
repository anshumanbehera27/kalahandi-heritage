export const buildTableUrl = (origin: string, tableId: string): string => {
  const base = origin.replace(/\/+$/, "");
  return `${base}/dining?table=${encodeURIComponent(tableId)}`;
};
