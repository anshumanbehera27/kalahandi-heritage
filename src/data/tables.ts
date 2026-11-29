export type TableZone =
  | "Main"
  | "Terrace"
  | "Garden"
  | "Private Dining"
  | "Bar Counter";

export interface DiningTable {
  id: string;
  capacity: number;
  zone: TableZone;
}

export const TABLES: DiningTable[] = [
  { id: "01", capacity: 2, zone: "Main" },
  { id: "02", capacity: 2, zone: "Main" },
  { id: "03", capacity: 4, zone: "Main" },
  { id: "04", capacity: 4, zone: "Main" },
  { id: "05", capacity: 4, zone: "Main" },
  { id: "06", capacity: 6, zone: "Main" },
  { id: "07", capacity: 4, zone: "Terrace" },
  { id: "08", capacity: 4, zone: "Terrace" },
  { id: "09", capacity: 2, zone: "Terrace" },
  { id: "10", capacity: 6, zone: "Garden" },
  { id: "11", capacity: 6, zone: "Garden" },
  { id: "12", capacity: 8, zone: "Private Dining" },
  { id: "13", capacity: 8, zone: "Private Dining" },
  { id: "14", capacity: 4, zone: "Bar Counter" },
  { id: "15", capacity: 2, zone: "Bar Counter" },
];

export const TABLE_IDS = TABLES.map((t) => t.id);

export const getTable = (id: string): DiningTable | undefined =>
  TABLES.find((t) => t.id === id);

export const isValidTableId = (id: string | undefined | null): id is string =>
  typeof id === "string" && TABLE_IDS.includes(id);

export const PRIMARY_DEMO_TABLE_ID = "05";

export const TABLE_ZONES: readonly TableZone[] = [
  "Main",
  "Terrace",
  "Garden",
  "Private Dining",
  "Bar Counter",
];

export const resolveTable = (
  table: DiningTable,
  override?: { capacity?: number; zone?: TableZone },
): DiningTable => ({
  ...table,
  capacity: override?.capacity ?? table.capacity,
  zone: override?.zone ?? table.zone,
});
