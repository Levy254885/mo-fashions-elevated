import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { firebaseAuth } from "@/integrations/firebase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    await firebaseAuth.authStateReady();
    if (!firebaseAuth.currentUser) throw redirect({ to: "/auth" });
    return { user: firebaseAuth.currentUser };
  },
  component: () => <Outlet />,
});
