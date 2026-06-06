export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#050505] px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 text-sm text-neutral-500 md:flex-row">
        <div className="text-xs font-medium uppercase tracking-[0.25em] text-white">
          M.AI.N Workshop
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a
            href="https://t.me/ai_workshop"
            className="transition-colors hover:text-white"
          >
            @ai_workshop
          </a>
        </div>
        <div>© 2025 M.AI.N Workshop</div>
      </div>
    </footer>
  );
}
