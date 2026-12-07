import Image from 'next/image';
import Link from 'next/link';

/**
 * Public landing page for the Kaizen root URL. Shown only to signed-out
 * visitors — app/page.tsx redirects signed-in users to /dashboard.
 * Content is the school's own wording (login screen / README): no
 * invented clients, numbers, testimonials, or demo credentials.
 */

type Feature = {
  title: string;
  text: string;
  tone: 'indigo' | 'emerald' | 'amber' | 'rose';
  icon: React.ReactNode;
};

const TONES = {
  indigo: 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300',
  emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300',
  rose: 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300',
} as const;

function FeatherIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const FEATURES: Feature[] = [
  {
    title: 'Dashboard',
    text: 'A live picture of the school day — attendance, pending registers, alerts and at-risk students — shown for your role.',
    tone: 'indigo',
    icon: (
      <FeatherIcon>
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </FeatherIcon>
    ),
  },
  {
    title: 'Students',
    text: 'Admissions, profiles, documents and promotion — one complete record per student.',
    tone: 'indigo',
    icon: (
      <FeatherIcon>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </FeatherIcon>
    ),
  },
  {
    title: 'Attendance',
    text: 'Separate gate and lecture registers. If a student checks in at the gate but misses a lecture, the conflict is flagged for review.',
    tone: 'emerald',
    icon: (
      <FeatherIcon>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
      </FeatherIcon>
    ),
  },
  {
    title: 'Parent portal',
    text: 'Parents see their child’s attendance, results and fee balance — plus a live AT SCHOOL / DISMISSED status.',
    tone: 'emerald',
    icon: (
      <FeatherIcon>
        <path d="M3 11l18-8-8 18-2.5-7.5L3 11z" />
      </FeatherIcon>
    ),
  },
  {
    title: 'Academics',
    text: 'Classes, sections, subjects, timetable and syllabus, kept in one place.',
    tone: 'indigo',
    icon: (
      <FeatherIcon>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </FeatherIcon>
    ),
  },
  {
    title: 'Exams',
    text: 'Date sheets, marks entry and report cards — with remarks based on the marks earned.',
    tone: 'amber',
    icon: (
      <FeatherIcon>
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </FeatherIcon>
    ),
  },
  {
    title: 'Fees & finance',
    text: 'Invoices, system-generated receipts, expenses and budgets — all in PKR.',
    tone: 'amber',
    icon: (
      <FeatherIcon>
        <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
        <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
        <path d="M18 12a2 2 0 0 0 0 4h4v-4z" />
      </FeatherIcon>
    ),
  },
  {
    title: 'HR',
    text: 'Staff records, leave and payroll basics for the whole team.',
    tone: 'indigo',
    icon: (
      <FeatherIcon>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </FeatherIcon>
    ),
  },
  {
    title: 'Biometric',
    text: 'Attendance hardware connects as devices and events, feeding the same gate register.',
    tone: 'rose',
    icon: (
      <FeatherIcon>
        <path d="M12 11a3 3 0 0 0-3 3c0 2 3 3 3 6 0-3 3-4 3-6a3 3 0 0 0-3-3z" />
        <path d="M5 21h14" />
        <path d="M12 2v2" />
      </FeatherIcon>
    ),
  },
  {
    title: 'Communications',
    text: 'Announcements and SMS / WhatsApp message templates for parents and staff.',
    tone: 'indigo',
    icon: (
      <FeatherIcon>
        <path d="m3 11 18-5v12L3 14v-3z" />
        <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
      </FeatherIcon>
    ),
  },
  {
    title: 'Kaizen AI',
    text: 'A chat assistant that answers from real school records. It never invents attendance, marks, fees or schedules.',
    tone: 'indigo',
    icon: (
      <FeatherIcon>
        <path d="M12 3a4 4 0 0 0-4 4 4 4 0 0 0-2 3.5c0 1 .5 2 1.5 2.5L7 15h10l-.5-2c1-.5 1.5-1.5 1.5-2.5A4 4 0 0 0 16 7a4 4 0 0 0-4-4z" />
        <path d="M9 21h6" />
      </FeatherIcon>
    ),
  },
  {
    title: 'Works anywhere',
    text: 'Installable on phones, with an offline page and light and dark themes — no app store needed.',
    tone: 'emerald',
    icon: (
      <FeatherIcon>
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </FeatherIcon>
    ),
  },
];

const ROLES: { who: string; tag: string; text: string }[] = [
  {
    who: 'Principal & Super Admin',
    tag: 'School leadership',
    text: 'The whole school at a glance — today’s attendance, pending registers, open conflicts and overdue fees.',
  },
  {
    who: 'Teachers',
    tag: 'Classroom',
    text: 'Today’s timetable and pending period registers, in one place.',
  },
  {
    who: 'Staff',
    tag: 'Office, accounts & gate',
    text: 'Gate check-ins, fee collection, admissions and office work — shaped by each person’s job.',
  },
  {
    who: 'Parents',
    tag: 'Parent portal',
    text: 'Your child’s attendance, results and fee balance — and whether they are at school right now.',
  },
  {
    who: 'Students',
    tag: 'Student view',
    text: 'Your attendance, upcoming exams and fee balance, with a check-in streak for the month.',
  },
  {
    who: 'New families',
    tag: 'Admissions',
    text: 'Apply for admission online — no visit needed to start the application.',
  },
];

const HERO_POINTS = [
  'Dual-tier attendance: biometric gate check-in plus a per-period register',
  'Parent portal with live at-school status',
  'Fee vouchers, payments & expense tracking in PKR',
];

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-5 py-3.5">
          <Link href="/" className="flex items-center gap-3" aria-label="Kaizen — home">
            <Image
              src="/icons/icon-512.png"
              alt="Kaizen logo"
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 rounded-xl shadow-sm"
              priority
            />
            <span>
              <span className="block text-lg leading-tight font-extrabold tracking-tight">Kaizen</span>
              <span className="block text-xs leading-tight text-slate-500 dark:text-slate-400">
                School Management System
              </span>
            </span>
          </Link>
          <nav className="flex items-center gap-2.5" aria-label="Main">
            <Link
              href="/apply"
              className="hidden min-h-[44px] items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-slate-100 sm:inline-flex dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
            >
              Apply for admission
            </Link>
            <Link
              href="/login"
              className="inline-flex min-h-[44px] items-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Sign in
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <div className="bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 text-white">
          <div className="mx-auto max-w-[1120px] px-5 py-14 sm:py-16">
            <h1 className="max-w-[640px] text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">
              One system for the whole school day.
            </h1>
            <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-white/85">
              Kaizen runs the daily work of Kaizen Model School in one place — gate check-ins, period
              registers, exams, fees, and parent communication — with attendance conflicts flagged
              before they become problems.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/login"
                className="inline-flex min-h-[44px] items-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
              >
                Sign in to your account
              </Link>
              <Link
                href="/register"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-white/50 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Request an account
              </Link>
            </div>
            <ul className="mt-9 flex flex-col gap-3">
              {HERO_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[15px] text-white/90">
                  <span
                    className="mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-white/15"
                    aria-hidden="true"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-9 text-[13px] text-white/60">Kaizen Model School · Asia/Karachi</p>
          </div>
        </div>

        <section className="mx-auto max-w-[1120px] px-5 pt-16 pb-2" aria-labelledby="features-h">
          <div className="mb-8 max-w-[640px]">
            <h2 id="features-h" className="text-3xl font-extrabold tracking-tight">
              Everything the school day needs
            </h2>
            <p className="mt-2.5 text-slate-500 dark:text-slate-400">
              One login takes each person to their own view of the same school — nothing extra to
              install on a computer, and it works on phones too.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <article
                key={f.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
              >
                <div className={`mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl ${TONES[f.tone]}`}>
                  {f.icon}
                </div>
                <h3 className="text-[17px] font-bold tracking-tight">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-5 pt-16 pb-2" aria-labelledby="roles-h">
          <div className="mb-8 max-w-[640px]">
            <h2 id="roles-h" className="text-3xl font-extrabold tracking-tight">
              Made for everyone at the school
            </h2>
            <p className="mt-2.5 text-slate-500 dark:text-slate-400">
              Kaizen shows each person only what their role needs — the principal, the teacher, the
              office, the parent and the student all sign in to the same system.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {ROLES.map((r) => (
              <article
                key={r.who}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-[15px] font-bold">{r.who}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{r.tag}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{r.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-slate-200 bg-white px-5 py-10 text-center shadow-card sm:px-8 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Ready to sign in?</h2>
            <p className="mx-auto mt-2.5 max-w-[520px] text-slate-500 dark:text-slate-400">
              Staff, teachers, parents and students sign in with their school account. New here?
              Request an account, or apply for admission.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/login"
                className="inline-flex min-h-[44px] items-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
              >
                Request an account
              </Link>
              <Link
                href="/apply"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
              >
                Apply for admission
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Forgot your password?{' '}
              <Link href="/forgot-password" className="font-semibold text-brand-700 hover:underline dark:text-brand-300">
                Reset it here
              </Link>
              .
            </p>
          </div>
        </section>
      </main>

      <footer className="mt-14 border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-7 text-sm text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-2.5 font-semibold text-slate-700 dark:text-slate-200">
            <Image src="/icons/icon-512.png" alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-lg" />
            Kaizen School Management System
          </span>
          <span>Kaizen Model School · Asia/Karachi</span>
        </div>
      </footer>
    </div>
  );
}
