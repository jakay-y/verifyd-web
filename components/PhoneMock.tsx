export default function PhoneMock() {
  return (
    <div className="relative mx-auto w-[300px] sm:w-[330px]">
      {/* soft glow */}
      <div className="absolute -inset-10 -z-10 rounded-[60px] bg-primary/15 blur-3xl" />

      {/* phone body */}
      <div className="rounded-[44px] bg-[#0f140c] p-3 shadow-float ring-1 ring-black/10">
        <div className="relative overflow-hidden rounded-[34px] bg-bg">
          {/* notch */}
          <div className="absolute left-1/2 top-2 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-[#0f140c]" />

          {/* status bar */}
          <div className="flex items-center justify-between px-6 pb-2 pt-4 text-[11px] font-semibold text-ink">
            <span>9:41</span>
            <span className="flex items-center gap-1 opacity-70">
              <span>●●●</span>
              <span>Wi-Fi</span>
            </span>
          </div>

          {/* result card screen */}
          <div className="px-5 pb-8 pt-2">
            {/* verdict badge */}
            <div className="mb-4 flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-success text-white">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-[13px] font-semibold uppercase tracking-wide text-success">
                Verified
              </span>
            </div>

            <div className="rounded-2xl border border-black/5 bg-surface p-5 shadow-card">
              <span className="inline-flex rounded-full bg-successBg px-3 py-1 text-[11px] font-semibold text-success">
                Registered with NAFDAC
              </span>
              <h3 className="mt-3 text-[19px] font-bold leading-tight text-ink">
                Emzor Paracetamol 500mg
              </h3>
              <p className="mt-1 text-[13px] text-inkSoft">Drug · Over the Counter</p>

              <dl className="mt-4 space-y-3 text-[13px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-inkSoft">NAFDAC No.</dt>
                  <dd className="font-semibold text-ink">A1-1234</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-inkSoft">Manufacturer</dt>
                  <dd className="max-w-[55%] text-right font-medium text-ink">
                    Emzor Pharmaceutical Ind. Ltd.
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-inkSoft">Status</dt>
                  <dd className="font-semibold text-success">Active</dd>
                </div>
              </dl>
            </div>

            <button className="mt-4 w-full rounded-2xl bg-primary py-3.5 text-[15px] font-semibold text-white">
              Verify another product
            </button>
          </div>

          {/* floating nav pill */}
          <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-6 rounded-full bg-[#12170f] px-6 py-3 shadow-float">
            <span className="h-2 w-2 rounded-full bg-accentScan" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
          </div>
        </div>
      </div>
    </div>
  );
}
