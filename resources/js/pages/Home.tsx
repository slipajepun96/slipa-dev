import { useState, type ReactNode } from 'react';

import type { Company as CompanyDetails } from '../types/company';

const NAV = [
    { href: '#services', label: 'Services' },
    { href: '#soipos', label: 'SoiPOS' },
    { href: '#process', label: 'Process' },
    { href: '#company', label: 'Company' },
];

const SERVICES = [
    {
        title: 'Custom solutions',
        body: 'Stock that never adds up, double bookings, lost records. We build software that fixes the problem at its source.',
    },
    {
        title: 'Fixing what almost fits',
        body: 'Keep the software you already have. We extend, adapt and connect it so your team can stop working around it.',
    },
    {
        title: 'Point of sale',
        body: 'Shorter queues and clear daily sales with SoiPOS, set up for your counter, menu and reports.',
    },
    {
        title: 'Consultancy',
        body: 'Plain advice on what to build, what to buy and what to leave alone before you spend money.',
    },
    {
        title: 'Training',
        body: 'Hands-on sessions so your team is confident from day one.',
    },
    {
        title: 'Maintenance & hardware',
        body: 'Ongoing support, updates, and supply or repair of computers and POS terminals.',
    },
];

const STEPS = [
    { n: '1', title: 'Listen', body: 'We sit with you and learn how the work actually gets done today.' },
    { n: '2', title: 'Scope', body: 'A clear proposal: what we will solve, how long it takes, what it costs.' },
    { n: '3', title: 'Build', body: 'Short cycles with working previews, so you see progress every week.' },
    { n: '4', title: 'Support', body: 'Launch, training, and support after go-live. We stay around.' },
];

const POS_FEATURES = [
    'Fast checkout with cash, card and e-wallet tenders',
    'Product, stock and category management',
    'Daily sales, shift and end-of-day reports',
    'Receipt printing and cash drawer support',
    'Staff accounts with role-based access',
    'Customised to your outlet, menu and workflow',
];

function Logo({ className = '' }: { className?: string }) {
    return <img src="/images/logo.png" alt="Slipa Dev Studio" className={className} width="900" height="476" />;
}

function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 border-b border-line bg-white">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
                <a href="#top" aria-label="Slipa Dev Studio, back to top">
                    <Logo className="h-8 w-auto" />
                </a>

                <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
                    {NAV.map((item) => (
                        <a key={item.href} href={item.href} className="underline-offset-8 hover:underline">
                            {item.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="rounded-full bg-ink px-5 py-2.5 text-white transition-colors hover:bg-lime hover:text-ink"
                    >
                        Start a project
                    </a>
                </nav>

                <button
                    type="button"
                    className="-mr-2 rounded-md p-2 md:hidden"
                    aria-expanded={open}
                    aria-controls="mobile-nav"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    onClick={() => setOpen((v) => !v)}
                >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                    </svg>
                </button>
            </div>

            {open && (
                <nav id="mobile-nav" className="border-t border-ink/15 px-5 pb-5 md:hidden">
                    {[...NAV, { href: '#contact', label: 'Contact' }].map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="block border-b border-ink/15 py-3 font-medium"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
}

function Hero() {
    return (
        <section id="top" className="bg-white">
            <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pt-12 pb-24 sm:px-8 lg:min-h-[min(calc(100svh-4rem),48rem)] lg:grid-cols-[1.15fr_1fr] lg:py-16">
                <div>
                    <h1 className="text-5xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-7xl">
                        Solutions built around how your business works
                    </h1>
                    <p className="mt-6 max-w-xl text-lg text-muted">
                        Slipa Dev Studio solves the everyday problems that slow a business down, with software made for
                        the way you work when spreadsheets and off-the-shelf tools no longer keep up.
                    </p>
                    <div className="mt-10 flex flex-wrap gap-3">
                        <a
                            href="#contact"
                            className="rounded-full bg-lime px-6 py-3.5 font-medium transition-colors hover:bg-ink hover:text-white"
                        >
                            Start a project
                        </a>
                        <a
                            href="#soipos"
                            className="rounded-full border border-ink px-6 py-3.5 font-medium transition-colors hover:bg-ink hover:text-white"
                        >
                            See SoiPOS
                        </a>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-lg" aria-hidden="true">
                    <Logo className="h-auto w-full" />
                    <div className="absolute right-0 -bottom-10 rounded-2xl bg-lime px-5 py-3">
                        <p className="text-sm text-ink/80">Now building</p>
                        <p className="text-lg font-semibold">SoiPOS</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

interface SectionHeadingProps {
    title: string;
    children?: ReactNode;
    className?: string;
}

function SectionHeading({ title, children, className = 'text-muted' }: SectionHeadingProps) {
    return (
        <div className="max-w-2xl">
            <h2 className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">{title}</h2>
            {children && <p className={`mt-5 text-lg ${className}`}>{children}</p>}
        </div>
    );
}

function Services() {
    return (
        <section id="services" className="border-t border-line bg-white">
            <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-28">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <SectionHeading title="Start with the problem, then fix it properly">
                        Sometimes that means building something new. Sometimes it means making what you have fit.
                    </SectionHeading>
                </div>
                <ul className="border-t-2 border-ink">
                    {SERVICES.map((s) => (
                        <li key={s.title} className="border-b border-line py-7">
                            <h3 className="text-2xl font-semibold tracking-tight">{s.title}</h3>
                            <p className="mt-2 max-w-xl text-muted">{s.body}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function PosMock() {
    const items = [
        { name: 'Iced Latte', qty: 2, price: 11.0 },
        { name: 'Chicken Wrap', qty: 1, price: 14.5 },
        { name: 'Butter Croissant', qty: 3, price: 6.0 },
    ];
    const subtotal = items.reduce((sum, i) => sum + i.qty * i.price, 0);
    const fmt = (n: number) => `RM ${n.toFixed(2)}`;

    return (
        <div className="rounded-3xl bg-white/10 p-3 sm:p-4" aria-hidden="true">
            <div className="rounded-xl bg-white p-6 text-ink">
                <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">SoiPOS</span>
                    <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-medium">Counter 1</span>
                </div>
                <ul className="mt-6 divide-y divide-line">
                    {items.map((i) => (
                        <li key={i.name} className="flex items-center justify-between py-3 text-sm">
                            <span>
                                <span className="mr-2 inline-block w-6 text-muted">{i.qty}×</span>
                                {i.name}
                            </span>
                            <span className="font-medium tabular-nums">{fmt(i.qty * i.price)}</span>
                        </li>
                    ))}
                </ul>
                <div className="mt-2 flex items-center justify-between border-t border-ink pt-4">
                    <span className="font-medium">Total</span>
                    <span className="text-2xl font-semibold tabular-nums">{fmt(subtotal)}</span>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-medium">
                    {['Cash', 'Card', 'QR'].map((t) => (
                        <span
                            key={t}
                            className={`rounded-lg border py-2 ${t === 'QR' ? 'border-ink bg-ink text-white' : 'border-line'}`}
                        >
                            {t}
                        </span>
                    ))}
                </div>
                <div className="mt-3 rounded-lg bg-lime py-3.5 text-center font-semibold">Charge</div>
            </div>
        </div>
    );
}

function SoiPOS({ email }: { email: string }) {
    return (
        <section id="soipos" className="on-dark bg-ink text-white">
            <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
                <div>
                    <SectionHeading title="SoiPOS, our first project" className="text-white/75">
                        Point of sale for shops, cafés and restaurants that keeps the queue moving and shows you where
                        the day's sales went.
                    </SectionHeading>
                    <ul className="mt-10 space-y-3">
                        {POS_FEATURES.map((f) => (
                            <li key={f} className="flex gap-3">
                                <svg
                                    className="mt-1 size-4 shrink-0 text-lime"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    aria-hidden="true"
                                >
                                    <path d="M3 8.5l3.5 3.5L13 5" />
                                </svg>
                                <span className="text-white/90">{f}</span>
                            </li>
                        ))}
                    </ul>
                    <a
                        href={`mailto:${email}?subject=${encodeURIComponent('SoiPOS enquiry')}`}
                        className="mt-10 inline-block rounded-full bg-lime px-6 py-3.5 font-medium text-ink transition-colors hover:bg-white"
                    >
                        Ask about SoiPOS
                    </a>
                </div>
                <PosMock />
            </div>
        </section>
    );
}

function Process() {
    return (
        <section id="process" className="bg-white">
            <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
                <SectionHeading title="Small studio, direct line">
                    You talk to the people writing the code. No account managers in between.
                </SectionHeading>
                <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {STEPS.map((s) => (
                        <li key={s.n}>
                            <span className="flex size-20 items-center justify-center rounded-full bg-ink text-3xl font-semibold text-white tabular-nums">
                                {s.n}
                            </span>
                            <h3 className="mt-6 text-2xl font-semibold tracking-tight">{s.title}</h3>
                            <p className="mt-2 text-muted">{s.body}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

function Company({ company }: { company: CompanyDetails }) {
    const rows: [string, string | number][] = [
        ['Registered name', company.name],
        ['Business registration no.', company.brn],
        ['Registered with', 'Suruhanjaya Syarikat Malaysia (SSM)'],
        ['Established', company.established],
    ];

    return (
        <section id="company" className="border-t border-line bg-white">
            <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.4fr] md:py-28">
                <SectionHeading title="Registered and accountable">
                    A Malaysian business, based in Kuala Rompin, Pahang.
                </SectionHeading>
                <div className="border-y-2 border-ink">
                    <dl className="divide-y divide-line">
                        {rows.map(([k, v]) => (
                            <div key={k} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr]">
                                <dt className="text-sm text-muted">{k}</dt>
                                <dd className="font-medium">{v}</dd>
                            </div>
                        ))}
                        <div className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr]">
                            <dt className="text-sm text-muted">Business address</dt>
                            <dd className="font-medium">
                                <address className="not-italic">
                                    {company.address.map((line) => (
                                        <span key={line} className="block">
                                            {line}
                                        </span>
                                    ))}
                                </address>
                            </dd>
                        </div>
                        <div className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr]">
                            <dt className="text-sm text-muted">Email</dt>
                            <dd className="font-medium">
                                <a href={`mailto:${company.email}`} className="underline underline-offset-4">
                                    {company.email}
                                </a>
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </section>
    );
}

function Contact({ email }: { email: string }) {
    return (
        <section id="contact" className="on-dark bg-ink text-white">
            <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
                <h2 className="text-5xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-7xl">
                    Have a problem to solve?
                </h2>
                <p className="mt-6 max-w-xl text-lg text-white/75">
                    Tell us what slows your business down. We will reply with honest next steps, usually within one
                    working day.
                </p>
                <a
                    href={`mailto:${email}?subject=${encodeURIComponent('New project enquiry')}`}
                    className="mt-10 inline-block rounded-full bg-lime px-7 py-4 text-lg font-medium text-ink transition-colors hover:bg-white"
                >
                    {email}
                </a>
            </div>
        </section>
    );
}

function Footer({ company }: { company: CompanyDetails }) {
    return (
        <footer className="bg-ink text-white">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="flex flex-col gap-6 border-t border-white/20 py-10 text-sm text-white/75 md:flex-row md:items-center md:justify-between">
                    <Logo className="h-10 w-auto self-start invert" />
                    <p>
                        © {new Date().getFullYear()} {company.name} {company.brn}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default function Home({ company }: { company: CompanyDetails }) {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Services />
                <SoiPOS email={company.email} />
                <Process />
                <Company company={company} />
                <Contact email={company.email} />
            </main>
            <Footer company={company} />
        </>
    );
}
