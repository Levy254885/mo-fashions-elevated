import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  head: () => ({
    meta: [
      { title: "Sign in — MO Fashions Kenya" },
      { name: "description", content: "Sign in or create your MO Fashions Kenya account to track orders and manage your addresses." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function AuthPage() {
  const nav = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) nav({ to: "/account" });
    });
  }, [nav]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setErr(null); setMsg(null); setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: window.location.origin + "/account",
            data: { full_name: fullName },
          },
        });
        if (error) throw error;
        setMsg("Check your email to confirm your account.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        nav({ to: "/account" });
      }
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Something went wrong");
    } finally { setLoading(false); }
  }

  return (
    <>
      <AnnouncementBar /><Header />
      <main className="bg-background min-h-[70vh]">
        <div className="mx-auto max-w-md px-5 py-16 md:py-24">
          <div className="text-center mb-8">
            <p className="eyebrow text-muted-foreground">Account</p>
            <h1 className="font-serif text-4xl mt-2">{mode === "signin" ? "Welcome back" : "Create account"}</h1>
          </div>
          <form onSubmit={submit} className="space-y-4">
            {mode === "signup" && (
              <input required value={fullName} onChange={(e) => setFullName(e.target.value)}
                placeholder="Full name" className={inputCls} />
            )}
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address" className={inputCls} />
            <input required type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min 6 characters)" className={inputCls} />
            {err && <p className="text-sm text-red-600">{err}</p>}
            {msg && <p className="text-sm text-green-700">{msg}</p>}
            <button disabled={loading} className="btn-luxe w-full disabled:opacity-60">
              {loading ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
            </button>
          </form>
          <p className="mt-6 text-sm text-center text-muted-foreground">
            {mode === "signin" ? "New to MO Fashions?" : "Already have an account?"}{" "}
            <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
              className="text-ink underline">
              {mode === "signin" ? "Create an account" : "Sign in"}
            </button>
          </p>
          <p className="mt-2 text-xs text-center text-muted-foreground">
            <Link to="/" className="hover:text-ink">← Back to shop</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

const inputCls = "w-full h-12 px-3 bg-background border border-border text-sm focus:outline-none focus:border-ink transition-colors";
