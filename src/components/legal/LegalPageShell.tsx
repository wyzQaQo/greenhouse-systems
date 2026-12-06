import type { ReactNode } from "react";

type Props = {
  title: ReactNode;
  intro: string;
  updated: string;
  children: ReactNode;
};

/** Shared shell for static legal pages: same hero + prose rhythm as the rest of the site. */
export default function LegalPageShell({ title, intro, updated, children }: Props) {
  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <section className="min-h-[36vh] flex items-center border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 pt-36 pb-14 w-full">
          <h1 className="max-w-[24ch] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] mb-5">
            {title}
          </h1>
          <p className="max-w-[62ch] text-base leading-relaxed text-[#81C784]">{intro}</p>
          <p className="mt-6 text-sm text-[#7FA88C]">Last updated: {updated}</p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="max-w-[900px] mx-auto px-6 space-y-10 [&_h2]:text-[clamp(1.25rem,2.2vw,1.6rem)] [&_h2]:font-semibold [&_h2]:tracking-[-0.01em] [&_h2]:text-[#E8F5E9] [&_h2]:mb-3 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[#E8F5E9] [&_h3]:mb-2 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-[#81C784] [&_li]:text-sm [&_li]:leading-relaxed [&_li]:text-[#81C784] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_a]:text-[#F59E0B] [&_a:hover]:underline">
          {children}
        </div>
      </section>
    </main>
  );
}
