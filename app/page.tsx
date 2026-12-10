import Image from "next/image";
import PhoneMock from "@/components/PhoneMock";

const APP_URL = "https://verifyd-lime.vercel.app";

/* --- small inline icons --- */
function IconScan() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 12h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function IconShield() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l7 3v5c0 4.4-3 8-7 10-4-2-7-5.6-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconBolt() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}
function IconFree() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7v10M9.5 9.2c0-1.2 1.1-1.9 2.5-1.9s2.5.6 2.5 1.8c0 2.6-5 1.3-5 3.9 0 1.2 1.1 1.9 2.5 1.9s2.5-.7 2.5-1.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function IconUser() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function IconFlag() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M6 21V4M6 4h11l-2 4 2 4H6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="bg-bg text-ink">
      {/* ================= NAV ================= */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-bg/80 backdrop-blur-md">
        <nav className="container-x flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center" aria-label="Verifyd home">
            <Image src="/logo/lockup.png" alt="Verifyd" width={118} height={39} priority className="h-8 w-auto" />
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-inkSoft md:flex">
            <a href="#how" className="transition-colors hover:text-ink">How it works</a>
            <a href="#why" className="transition-colors hover:text-ink">Why Verifyd</a>
            <a href="#faq" className="transition-colors hover:text-ink">FAQ</a>
          </div>
          <a
            href={APP_URL}
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-primaryDark"
          >
            Open the app
          </a>
        </nav>
      </header>

      {/* ================= HERO ================= */}
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="container-x grid items-center gap-14 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-successBg px-3.5 py-1.5 text-xs font-semibold text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              NAFDAC product verification
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Verify before <br className="hidden sm:block" />you <span className="text-primary">trust.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-inkSoft">
              Instantly check whether a product is registered with NAFDAC. Scan or type
              the registration number and know in seconds — free, no sign-up.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={APP_URL}
                className="inline-flex items-center justify-center rounded-2xl bg-primary px-7 py-4 text-base font-semibold text-white shadow-card transition-transform hover:-translate-y-0.5 hover:bg-primaryDark"
              >
                Verify a product
              </a>
              <a
                href="#how"
                className="inline-flex items-center justify-center rounded-2xl border border-black/10 bg-surface px-7 py-4 text-base font-semibold text-ink transition-colors hover:border-black/20"
              >
                See how it works
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-inkSoft">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-successBg text-success">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              8,790+ NAFDAC-registered products and growing
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <PhoneMock />
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section id="how" className="border-y border-black/5 bg-surface py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">How it works</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Three taps to the truth</h2>
            <p className="mt-3 text-inkSoft">No manuals, no accounts. If you can read a label, you can verify a product.</p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              { n: "1", icon: <IconScan />, t: "Scan or type", d: "Point your camera at the NAFDAC number, or type it in by hand." },
              { n: "2", icon: <IconShield />, t: "We check NAFDAC", d: "Verifyd matches it against official NAFDAC registration records." },
              { n: "3", icon: <IconBolt />, t: "Know instantly", d: "A clear verdict in seconds — registered, expired, or not found." },
            ].map((s) => (
              <div key={s.n} className="relative rounded-3xl border border-black/5 bg-bg p-7">
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-successBg text-primary" style={{ height: 52, width: 52 }}>
                  {s.icon}
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{s.n}</span>
                  <h3 className="text-lg font-semibold">{s.t}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-inkSoft">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY VERIFYD ================= */}
      <section id="why" className="py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">Why Verifyd</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Built for trust, made for everyone</h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <IconFree />, t: "Free & unlimited", d: "Verify as many products as you want. No limits, no paywall." },
              { icon: <IconUser />, t: "No account needed", d: "Open it and go. Sign-in is optional, never required." },
              { icon: <IconShield />, t: "Real NAFDAC records", d: "Results come from official registration data — not guesswork." },
              { icon: <IconFlag />, t: "Spot & report fakes", d: "See a suspicious product? Flag it in a couple of taps." },
            ].map((f) => (
              <div key={f.t} className="rounded-3xl border border-black/5 bg-surface p-7 transition-transform hover:-translate-y-1 hover:shadow-card">
                <div className="flex items-center justify-center rounded-2xl bg-successBg text-primary" style={{ height: 52, width: 52 }}>
                  {f.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold">{f.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-inkSoft">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section id="faq" className="border-y border-black/5 bg-surface py-20">
        <div className="container-x mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">FAQ</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Questions, answered</h2>
          </div>
          <div className="mt-10 divide-y divide-black/5 overflow-hidden rounded-3xl border border-black/5 bg-bg">
            {[
              { q: "Is Verifyd free?", a: "Yes. Verifyd is completely free and unlimited. You can verify as many products as you like without paying or creating an account." },
              { q: "Where do the results come from?", a: "Results are matched against official NAFDAC product-registration records. When a product is found, you see its registration number, manufacturer, category and current status." },
              { q: "Do I need to create an account?", a: "No. You can verify products straight away. Signing in is optional and only used to save your history across devices." },
              { q: "What if a product isn’t found?", a: "A “not found” result doesn’t automatically mean a product is fake — numbers can be entered wrong or very new. Double-check the number, and if it still looks suspicious you can report it in-app." },
              { q: "Can I use it on any phone?", a: "Yes. Verifyd runs in your browser and installs like an app — no app store needed. It works on Android, iPhone and desktop." },
            ].map((item) => (
              <details key={item.q} className="group px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-left text-base font-semibold">
                  {item.q}
                  <span className="ml-4 text-primary transition-transform group-open:rotate-45">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                  </span>
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-inkSoft">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA BAND ================= */}
      <section className="py-20">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[32px] bg-scanBg px-8 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-accentScan/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
            <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Stop guessing. Start verifying.
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-white/70">
              Join thousands of Nigerians checking what they buy — before they trust it.
            </p>
            <a
              href={APP_URL}
              className="relative mt-8 inline-flex items-center justify-center rounded-2xl bg-white px-8 py-4 text-base font-semibold text-primary shadow-float transition-transform hover:-translate-y-0.5"
            >
              Open Verifyd free
            </a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-black/5 bg-surface py-14">
        <div className="container-x grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Image src="/logo/lockup.png" alt="Verifyd" width={118} height={39} className="h-8 w-auto" />
            <p className="mt-4 max-w-xs text-sm text-inkSoft">Verify before you trust.</p>
            <p className="mt-6 text-xs text-inkFaint">© 2026 Verifyd · Built in Nigeria 🇳🇬</p>
          </div>
          {[
            { h: "Product", links: [["How it works", "#how"], ["Why Verifyd", "#why"], ["Open the app", APP_URL]] },
            { h: "Company", links: [["About", "#"], ["Contact", "#"]] },
            { h: "Legal", links: [["Privacy", "#"], ["Terms", "#"]] },
          ].map((col) => (
            <div key={col.h}>
              <h4 className="text-sm font-semibold">{col.h}</h4>
              <ul className="mt-4 space-y-3 text-sm text-inkSoft">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="transition-colors hover:text-ink">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </main>
  );
}
