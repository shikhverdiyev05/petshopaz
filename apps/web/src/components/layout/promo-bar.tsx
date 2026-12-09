export function PromoBar() {
  return (
    <div className="bg-navy text-white">
      <div className="container-page flex h-9 items-center justify-between gap-2 text-[10px] leading-4 sm:gap-3 sm:text-xs">
        <p className="min-w-0">
          <span className="sm:hidden">50 ₼+ pulsuz çatdırılma</span>
          <span className="hidden sm:inline">50 ₼-dən yuxarı sifarişlərə pulsuz çatdırılma</span>
        </p>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <span className="inline-flex h-3 w-[18px] flex-col overflow-hidden rounded-[2px]">
            <span className="h-1/3 bg-[#0092bc]" />
            <span className="h-1/3 bg-[#e4002b]" />
            <span className="h-1/3 bg-[#00af66]" />
          </span>
          <span className="hidden sm:inline">Bakı, Azərbaycan</span>
          <span className="h-3 w-px bg-white/25" />
          <span>AZ</span>
        </div>
      </div>
    </div>
  );
}
