"use client";

import { useEffect } from "react";
import { subscribeCrossTabSync } from "@/lib/store/diningStore";

export function CrossTabSync() {
  useEffect(() => subscribeCrossTabSync(), []);
  return null;
}
