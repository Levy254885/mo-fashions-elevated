import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import { firebaseAuth } from "@/integrations/firebase/client";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/_authenticated/account")({
  component: AccountPage,
  head: () => ({ meta: [{ title: "My Account — MO Fashions Kenya" }, { name: "robots", content: "noindex" }] }),
});

function AccountPage() {
  const nav = useNavigate();
  const [email, setEmail] = useState(firebaseAuth.currentUser?.email ?? "");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    firebaseAuth.currentUser?.getIdTokenResult().then((result) => {
      setIsAdmin(result.claims.admin === true);
    });
  }, []);

  async function signOutAccount() {
    await signOut(firebaseAuth);
    nav({ to: "/", replace: true });
  }

  return (
    <>
      <AnnouncementBar /><Header />
      <main className="bg-background min-h-[70vh]">
        <div className="mx-auto max-w-[1100px] px-5 md:px-10 py-12 md:py-16">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="eyebrow text-muted-foreground">Account</p>
              <h1 className="font-serif text-4xl mt-2">Welcome back</h1>
              <p className="text-sm text-muted-foreground mt-1">{email}</p>
            </div>
            <div className="flex gap-2">
              {isAdmin && <Link to="/admin" className="btn-luxe-outline">Admin</Link>}
              <button onClick={signOutAccount} className="btn-luxe-outline">Sign out</button>
            </div>
          </div>
          <section>
            <h2 className="font-serif text-2xl mb-5">Your orders</h2>
            <div className="border border-border p-12 text-center text-sm text-muted-foreground">
              Your customer order history is available through order tracking. <Link to="/track" className="underline text-ink">Track an order</Link>.
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
