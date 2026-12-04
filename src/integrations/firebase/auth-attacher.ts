import { createMiddleware } from "@tanstack/react-start";
import { getFirebaseAuth } from "./client";

export const attachFirebaseAuth = createMiddleware({ type: "function" }).client(
  async ({ next }) => {
    if (typeof window === "undefined") return next();
    let token: string | undefined;
    try {
      token = await getFirebaseAuth().currentUser?.getIdToken();
    } catch (error) {
      console.error(error);
    }
    return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
  },
);
