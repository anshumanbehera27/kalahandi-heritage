"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/data/categories";
import { DISHES_BY_ID, DISHES, dishesInCategory, type Dish } from "@/data/menu";
import { blurbFor } from "@/data/dishBlurbs";
import { isValidTableId, getTable } from "@/data/tables";
import { useDiningStore } from "@/lib/store/diningStore";
import { WarmWelcomeSplash } from "@/components/dining/WarmWelcomeSplash";
import { MenuHeader } from "@/components/dining/MenuHeader";
import { CategoryHero } from "@/components/dining/CategoryHero";
import { DishCard } from "@/components/dining/DishCard";
import { DishSheet } from "@/components/dining/DishSheet";
import { SearchPalette } from "@/components/dining/SearchPalette";
import { VegFilter, type VegFilterValue } from "@/components/dining/VegFilter";
import { CartPill } from "@/components/dining/CartPill";
import { CartDrawer } from "@/components/dining/CartDrawer";
import { ConfettiBurst } from "@/components/dining/Confetti";
import { TableGate } from "@/components/dining/TableGate";

export function DiningClient() {
  const params = useSearchParams();
  const router = useRouter();
  const raw = params.get("table");

  if (!isValidTableId(raw)) {
    return <TableGate attemptedId={raw} />;
  }
  const table = getTable(raw);
  if (!table) return <TableGate attemptedId={raw} />;

  return <DiningBody tableId={table.id} onPlaceOrder={(orderId) => router.push(`/dining/order/${orderId}?table=${table.id}`)} />;
}

function DiningBody({
  tableId,
  onPlaceOrder,
}: {
  tableId: string;
  onPlaceOrder: (orderId: string) => void;
}) {
  const [sheetDishId, setSheetDishId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [vegFilter, setVegFilter] = useState<VegFilterValue>("all");
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const placedRef = useRef(false);

  const firstAddConsumed = useDiningStore((s) => s.firstAddConsumed);
  const markFirstAddConsumed = useDiningStore((s) => s.markFirstAddConsumed);
  const placeOrder = useDiningStore((s) => s.placeOrder);

  // Observe which category is in view
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    CATEGORIES.forEach((c) => {
      const el = sectionRefs.current[c.id];
      if (!el) return;
      const o = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              setActiveCategory(c.id);
              break;
            }
          }
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
      );
      o.observe(el);
      observers.push(o);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Cmd/Ctrl+K opens search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scrollToCategory = (id: string) => {
    const el = sectionRefs.current[id];
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToDish = (dishId: string) => {
    const el = document.getElementById(`dish-${dishId}`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("ring-2", "ring-gold");
    window.setTimeout(() => el.classList.remove("ring-2", "ring-gold"), 1200);
  };

  const triggerConfetti = () => {
    if (firstAddConsumed) return;
    setConfettiTrigger((t) => t + 1);
    markFirstAddConsumed();
  };

  const filteredDishes = useMemo(() => {
    const filter = (dishes: Dish[]) =>
      vegFilter === "veg"
        ? dishes.filter((d) => d.dietary === "veg")
        : dishes;
    return Object.fromEntries(
      CATEGORIES.map((c) => [c.id, filter(dishesInCategory(c.id))]),
    );
  }, [vegFilter]);

  const handlePlaceOrder = () => {
    if (placedRef.current) return;
    placedRef.current = true;
    const orderId = placeOrder(tableId);
    if (orderId) {
      setCartOpen(false);
      onPlaceOrder(orderId);
    } else {
      placedRef.current = false;
    }
  };

  return (
    <>
      <WarmWelcomeSplash tableId={tableId} />

      <MenuHeader
        tableId={tableId}
        activeCategoryId={activeCategory}
        onCategoryClick={scrollToCategory}
        vegFilter={vegFilter}
        onVegFilterChange={setVegFilter}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 pb-32 pt-6 lg:px-8">
        {CATEGORIES.map((c) => {
          const dishes = filteredDishes[c.id] ?? [];
          const signature = c.signatureDishId
            ? DISHES_BY_ID[c.signatureDishId]
            : undefined;
          const total = dishesInCategory(c.id).length;
          return (
            <section
              key={c.id}
              id={c.id}
              ref={(el) => {
                sectionRefs.current[c.id] = el;
              }}
              className="flex scroll-mt-32 flex-col gap-5"
            >
              <CategoryHero
                category={c}
                signature={signature}
                dishCount={total}
              />
              {dishes.length === 0 ? (
                <div className="rounded-sm border border-dashed border-edge/70 bg-panel/50 p-6 text-center">
                  <p className="font-sans text-sm text-muted">
                    No veg dishes in {c.name}. Toggle the filter to see all.
                  </p>
                  <div className="mt-2 inline-flex">
                    <VegFilter value={vegFilter} onChange={setVegFilter} />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {dishes.map((d) => (
                    <DishCard
                      key={d.id}
                      dish={d}
                      tableId={tableId}
                      blurb={blurbFor(d.id)}
                      onOpenSheet={(id) => setSheetDishId(id)}
                    />
                  ))}
                </div>
              )}
            </section>
          );
        })}

        <section className="mt-6 flex flex-col items-center gap-3 border-t border-edge/60 pt-10 text-center">
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
            {DISHES.length} heritage dishes · demo
          </p>
          <p className="max-w-md font-editorial text-base italic text-muted">
            Searching? Press{" "}
            <kbd className="rounded border border-edge px-1 font-sans text-[10px]">
              Ctrl
            </kbd>{" "}
            +{" "}
            <kbd className="rounded border border-edge px-1 font-sans text-[10px]">
              K
            </kbd>{" "}
            or tap the search icon.
          </p>
        </section>
      </main>

      {/* Sheets + overlays */}
      <DishSheet
        tableId={tableId}
        dishId={sheetDishId}
        onClose={() => setSheetDishId(null)}
        onAdded={triggerConfetti}
      />
      <SearchPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onPickDish={(id) => scrollToDish(id)}
      />
      <CartDrawer
        tableId={tableId}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onPlaceOrder={handlePlaceOrder}
      />
      <CartPill tableId={tableId} onOpen={() => setCartOpen(true)} />
      <ConfettiBurst trigger={confettiTrigger} />
    </>
  );
}
