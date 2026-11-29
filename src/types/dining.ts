import type { DietaryType } from "@/data/menu";

export type { DietaryType };

export type Portion = "half" | "full";

export type OrderStatus = "received" | "preparing" | "ready" | "served";

export type DemoSpeed = "fast" | "natural" | "slow";

export type RecommendationSource = "menu" | "recommendation";

export interface CartLine {
  lineId: string;
  dishId: string;
  portion: Portion;
  quantity: number;
  note: string;
  source: RecommendationSource;
}

export interface DemoOrderLine {
  dishId: string;
  name: string;
  portion: Portion;
  unitPricePaise: number;
  quantity: number;
  note: string;
  source: RecommendationSource;
}

export interface DemoOrder {
  id: string;
  tableId: string;
  placedAt: number;
  lines: DemoOrderLine[];
  totalPaise: number;
  status: OrderStatus;
  statusUpdatedAt: number;
  feedback?: { stars: number; note?: string };
}

export type SplashMode = "warm" | "cinematic";
