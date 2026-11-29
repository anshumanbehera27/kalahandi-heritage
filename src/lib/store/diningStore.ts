import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  CartLine,
  DemoOrder,
  DemoSpeed,
  OrderStatus,
  Portion,
  RecommendationSource,
  SplashMode,
} from "@/types/dining";
import {
  DISHES_BY_ID,
  hasPortions,
  type Dish,
} from "@/data/menu";
import type { TableZone } from "@/data/tables";
import { generateLineId, generateOrderId } from "@/lib/orderId";
import { lineTotalPaise, sumPaise } from "@/lib/pricing";

const STORAGE_KEY = "kh-smart-dining-demo:v1";

const unitPriceForPortion = (dish: Dish, portion: Portion): number => {
  if (portion === "half" && typeof dish.halfPricePaise === "number") {
    return dish.halfPricePaise;
  }
  return dish.pricePaise;
};

export interface TableOverride {
  capacity?: number;
  zone?: TableZone;
}

export interface DiningState {
  carts: Record<string, CartLine[]>;
  orders: Record<string, DemoOrder[]>;
  tableOverrides: Record<string, TableOverride>;

  demoSpeed: DemoSpeed;
  autoAdvance: boolean;
  firstAddConsumed: boolean;
  originUrl: string | null;
  splashMode: SplashMode;

  addToCart: (
    tableId: string,
    dishId: string,
    portion: Portion,
    quantity: number,
    note: string,
    source: RecommendationSource,
  ) => void;
  incrementQty: (tableId: string, lineId: string) => void;
  decrementQty: (tableId: string, lineId: string) => void;
  removeLine: (tableId: string, lineId: string) => void;
  setNote: (tableId: string, lineId: string, note: string) => void;
  setPortion: (tableId: string, lineId: string, portion: Portion) => void;

  placeOrder: (tableId: string) => string | null;
  advanceOrderStatus: (
    tableId: string,
    orderId: string,
    nextStatus?: OrderStatus,
  ) => void;
  setOrderFeedback: (
    tableId: string,
    orderId: string,
    stars: number,
    note?: string,
  ) => void;

  resetTable: (tableId: string) => void;
  resetAll: () => void;

  setDemoSpeed: (speed: DemoSpeed) => void;
  setAutoAdvance: (enabled: boolean) => void;
  setOriginUrl: (url: string) => void;
  setSplashMode: (mode: SplashMode) => void;
  markFirstAddConsumed: () => void;

  setTableCapacity: (tableId: string, capacity: number) => void;
  setTableZone: (tableId: string, zone: TableZone) => void;
  clearTableOverrides: () => void;
}

const STATUS_ORDER: OrderStatus[] = [
  "received",
  "preparing",
  "ready",
  "served",
];

const nextStatus = (current: OrderStatus): OrderStatus => {
  const i = STATUS_ORDER.indexOf(current);
  if (i < 0 || i === STATUS_ORDER.length - 1) return current;
  return STATUS_ORDER[i + 1];
};

const findMergeableLine = (
  lines: CartLine[],
  dishId: string,
  portion: Portion,
  note: string,
  source: RecommendationSource,
): CartLine | undefined =>
  lines.find(
    (l) =>
      l.dishId === dishId &&
      l.portion === portion &&
      l.note === note &&
      l.source === source,
  );

export const useDiningStore = create<DiningState>()(
  persist(
    (set, get) => ({
      carts: {},
      orders: {},
      tableOverrides: {},

      demoSpeed: "natural",
      autoAdvance: true,
      firstAddConsumed: false,
      originUrl: null,
      splashMode: "warm",

      addToCart: (tableId, dishId, portion, quantity, note, source) => {
        if (quantity <= 0) return;
        const dish = DISHES_BY_ID[dishId];
        if (!dish) return;
        const resolvedPortion: Portion = hasPortions(dish) ? portion : "full";

        set((state) => {
          const lines = state.carts[tableId] ?? [];
          const existing = findMergeableLine(
            lines,
            dishId,
            resolvedPortion,
            note,
            source,
          );
          const nextLines = existing
            ? lines.map((l) =>
                l.lineId === existing.lineId
                  ? { ...l, quantity: l.quantity + quantity }
                  : l,
              )
            : [
                ...lines,
                {
                  lineId: generateLineId(),
                  dishId,
                  portion: resolvedPortion,
                  quantity,
                  note,
                  source,
                },
              ];
          return {
            carts: { ...state.carts, [tableId]: nextLines },
          };
        });
      },

      incrementQty: (tableId, lineId) =>
        set((state) => {
          const lines = state.carts[tableId];
          if (!lines) return state;
          return {
            carts: {
              ...state.carts,
              [tableId]: lines.map((l) =>
                l.lineId === lineId ? { ...l, quantity: l.quantity + 1 } : l,
              ),
            },
          };
        }),

      decrementQty: (tableId, lineId) =>
        set((state) => {
          const lines = state.carts[tableId];
          if (!lines) return state;
          const next = lines
            .map((l) =>
              l.lineId === lineId ? { ...l, quantity: l.quantity - 1 } : l,
            )
            .filter((l) => l.quantity > 0);
          return { carts: { ...state.carts, [tableId]: next } };
        }),

      removeLine: (tableId, lineId) =>
        set((state) => {
          const lines = state.carts[tableId];
          if (!lines) return state;
          return {
            carts: {
              ...state.carts,
              [tableId]: lines.filter((l) => l.lineId !== lineId),
            },
          };
        }),

      setNote: (tableId, lineId, note) =>
        set((state) => {
          const lines = state.carts[tableId];
          if (!lines) return state;
          return {
            carts: {
              ...state.carts,
              [tableId]: lines.map((l) =>
                l.lineId === lineId ? { ...l, note } : l,
              ),
            },
          };
        }),

      setPortion: (tableId, lineId, portion) =>
        set((state) => {
          const lines = state.carts[tableId];
          if (!lines) return state;
          return {
            carts: {
              ...state.carts,
              [tableId]: lines.map((l) =>
                l.lineId === lineId ? { ...l, portion } : l,
              ),
            },
          };
        }),

      placeOrder: (tableId) => {
        const lines = get().carts[tableId] ?? [];
        if (lines.length === 0) return null;

        const orderLines = lines
          .map((l) => {
            const dish = DISHES_BY_ID[l.dishId];
            if (!dish) return null;
            const unitPricePaise = unitPriceForPortion(dish, l.portion);
            return {
              dishId: l.dishId,
              name: dish.name,
              portion: l.portion,
              unitPricePaise,
              quantity: l.quantity,
              note: l.note,
              source: l.source,
            };
          })
          .filter((l): l is NonNullable<typeof l> => l !== null);

        if (orderLines.length === 0) return null;

        const totalPaise = sumPaise(
          orderLines.map((l) => lineTotalPaise(l.unitPricePaise, l.quantity)),
        );

        const now = Date.now();
        const order: DemoOrder = {
          id: generateOrderId(),
          tableId,
          placedAt: now,
          lines: orderLines,
          totalPaise,
          status: "received",
          statusUpdatedAt: now,
        };

        set((state) => ({
          orders: {
            ...state.orders,
            [tableId]: [...(state.orders[tableId] ?? []), order],
          },
          carts: { ...state.carts, [tableId]: [] },
        }));

        return order.id;
      },

      advanceOrderStatus: (tableId, orderId, nextStatusArg) =>
        set((state) => {
          const list = state.orders[tableId];
          if (!list) return state;
          const now = Date.now();
          return {
            orders: {
              ...state.orders,
              [tableId]: list.map((o) =>
                o.id === orderId
                  ? {
                      ...o,
                      status: nextStatusArg ?? nextStatus(o.status),
                      statusUpdatedAt: now,
                    }
                  : o,
              ),
            },
          };
        }),

      setOrderFeedback: (tableId, orderId, stars, note) =>
        set((state) => {
          const list = state.orders[tableId];
          if (!list) return state;
          return {
            orders: {
              ...state.orders,
              [tableId]: list.map((o) =>
                o.id === orderId ? { ...o, feedback: { stars, note } } : o,
              ),
            },
          };
        }),

      resetTable: (tableId) =>
        set((state) => {
          const carts = { ...state.carts };
          const orders = { ...state.orders };
          delete carts[tableId];
          delete orders[tableId];
          return { carts, orders };
        }),

      resetAll: () =>
        set({
          carts: {},
          orders: {},
          tableOverrides: {},
          firstAddConsumed: false,
        }),

      setDemoSpeed: (demoSpeed) => set({ demoSpeed }),
      setAutoAdvance: (autoAdvance) => set({ autoAdvance }),
      setOriginUrl: (originUrl) => set({ originUrl }),
      setSplashMode: (splashMode) => set({ splashMode }),
      markFirstAddConsumed: () => set({ firstAddConsumed: true }),

      setTableCapacity: (tableId, capacity) =>
        set((state) => ({
          tableOverrides: {
            ...state.tableOverrides,
            [tableId]: {
              ...(state.tableOverrides[tableId] ?? {}),
              capacity,
            },
          },
        })),
      setTableZone: (tableId, zone) =>
        set((state) => ({
          tableOverrides: {
            ...state.tableOverrides,
            [tableId]: {
              ...(state.tableOverrides[tableId] ?? {}),
              zone,
            },
          },
        })),
      clearTableOverrides: () => set({ tableOverrides: {} }),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);

export const DEMO_SPEED_SECONDS: Record<DemoSpeed, number> = {
  fast: 5,
  natural: 20,
  slow: 60,
};

export const subscribeCrossTabSync = () => {
  if (typeof window === "undefined") return () => {};
  const handler = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      useDiningStore.persist.rehydrate();
    }
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
};
