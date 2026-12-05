import { useStore } from "@/lib/store";

export function ContactEmail() {
  const { email } = useStore().settings.contact;
  return <a href={`mailto:${email}`}>{email}</a>;
}
