import Image from "next/image";

export function BrowserFrame({
  src,
  alt,
  domain,
  aspectRatio,
}: {
  src: string;
  alt: string;
  domain: string;
  aspectRatio: string;
}) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-border-strong bg-background-raised shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        <span className="ml-3 rounded-md bg-background px-3 py-1 font-mono text-xs text-muted-dim">
          {domain}
        </span>
      </div>
      <div className="overflow-hidden" style={{ aspectRatio }}>
        <Image
          src={src}
          alt={alt}
          width={1400}
          height={1000}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}
