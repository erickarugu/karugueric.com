import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-muted-dim sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js.</p>
        <p className="font-mono">Nairobi, Kenya</p>
      </div>
    </footer>
  );
}
