import { useState, type ReactNode } from "react";
import { ImagePlus } from "lucide-react";
import { uploadToCloudinary } from "@/lib/cloudinary";

export const inputCls = "w-full border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:border-ink";

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block"><span className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">{label}</span>{children}</label>;
}
export function Text({ label, value, onChange, rows }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return <Field label={label}>{rows ? <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} className={inputCls} /> : <input value={value} onChange={(e) => onChange(e.target.value)} className={inputCls} />}</Field>;
}
export function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />{label}</label>;
}
export function Upload({ label, onUploaded, multiple }: { label: string; multiple?: boolean; onUploaded: (urls: string[]) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function choose(files: File[]) {
    setBusy(true); setError("");
    try {
      const urls: string[] = [];
      for (const file of files) urls.push((await uploadToCloudinary(file)).secure_url);
      onUploaded(urls);
    } catch (err) { setError(err instanceof Error ? err.message : "Upload failed."); }
    finally { setBusy(false); }
  }
  return <div><label className="flex cursor-pointer items-center justify-center gap-2 border border-dashed border-border p-3 text-sm"><ImagePlus className="h-4 w-4" />{busy ? "Uploading…" : label}<input type="file" accept="image/*" multiple={multiple} disabled={busy} className="sr-only" onChange={(e) => { const files = Array.from(e.target.files ?? []); e.target.value = ""; if (files.length) void choose(files); }} /></label>{error && <p className="mt-1 text-xs text-red-700">{error}</p>}</div>;
}
export function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return <div className="space-y-2"><p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>{value && <img src={value} alt="" className="h-32 w-full object-cover" />}<Upload label="Replace image" onUploaded={(u) => onChange(u[0])} />{value && <button type="button" className="text-xs underline" onClick={() => onChange("")}>Remove image</button>}</div>;
}
