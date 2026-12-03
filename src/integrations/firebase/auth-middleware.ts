import { createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getFirebaseAdmin } from "./client.server";

export const requireFirebaseAuth = createMiddleware({ type: "function" }).server(
  async ({ next }) => {
    const request = getRequest();
    const authorization = request?.headers.get("authorization");

    if (!authorization?.startsWith("Bearer ")) {
      throw new Error("Unauthorized");
    }

    const token = authorization.slice("Bearer ".length);
    const { auth, firestore } = getFirebaseAdmin();

    let decoded;
    try {
      decoded = await auth.verifyIdToken(token);
    } catch {
      throw new Error("Unauthorized");
    }

    const adminDoc = await firestore.collection("admins").doc(decoded.uid).get();
    const isAdmin = decoded.admin === true || adminDoc.exists;

    return next({ context: { userId: decoded.uid, claims: decoded, isAdmin } });
  },
);
