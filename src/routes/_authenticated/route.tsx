import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getFirebaseAuth } from "@/integrations/firebase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const auth = getFirebaseAuth();
    await auth.authStateReady();
    if (!auth.currentUser) throw redirect({ to: "/auth" });
    return { user: auth.currentUser };
  },
  component: () => <Outlet />,
});
