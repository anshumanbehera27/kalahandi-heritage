"use client";

import Image from "next/image";
import type { Category } from "@/data/categories";
import type { Dish } from "@/data/menu";
import { img } from "@/data/imageMap";
import { HeritageSignatureBadge } from "./HeritageSignatureBadge";

export interface CategoryHeroProps {
  category: Category;
  signature?: Dish;
  dishCount: number;
}

export function CategoryHero({
  category,
  signature,
  dishCount,
}: CategoryHeroProps) {
  return (
    <div className="relative overflow-hidden rounded-sm border border-edge">
      <div className="relative aspect-[16/7] w-full">
        <Image
          src={img(signature?.imageKey ?? category.heroImageKey)}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoa via-cocoa/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-cocoa/80 via-transparent to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:p-6">
        <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
          {category.name} · {dishCount} dishes
        </p>
        {signature ? (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-[clamp(22px,3.5vw,32px)] leading-tight text-paper">
                {signature.name}
              </h2>
              <p className="font-editorial text-sm italic text-muted">
                A kitchen signature — a graceful place to begin.
              </p>
            </div>
            <HeritageSignatureBadge size="md" />
          </div>
        ) : (
          <h2 className="font-display text-[clamp(22px,3.5vw,32px)] leading-tight text-paper">
            {category.name}
          </h2>
        )}
      </div>

      {/* Plan B upsell slot — intentionally empty in A4 */}
      {/* <CategoryHeroUpsell category={category} /> */}
    </div>
  );
}
