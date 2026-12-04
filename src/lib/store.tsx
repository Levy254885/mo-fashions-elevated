import { createContext, useContext, type ReactNode } from "react";
import type { Product } from "./products";
import { defaultSettings, type SiteSettings } from "./settings";

type Store = { products: Product[]; settings: SiteSettings };
const StoreCtx = createContext<Store>({ products: [], settings: defaultSettings });

export function StoreProvider({ value, children }: { value: Store | undefined; children: ReactNode }) {
  return <StoreCtx.Provider value={value ?? { products: [], settings: defaultSettings }}>{children}</StoreCtx.Provider>;
}
export const useStore = () => useContext(StoreCtx);
