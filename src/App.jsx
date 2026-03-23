import { useMemo, useState } from "react";

const navItems = [
  { key: "overview", label: "OVERVIEW", short: "HOME" },
  { key: "diet", label: "DIET", short: "DIET" },
  { key: "training", label: "TRAINING", short: "TRAIN" },
  { key: "form", label: "ANALYZE FORM", short: "FORM" },
];

function HeaderTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="space-y-2">
      {eyebrow && (
        <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.32em] text-white/50 uppercase">
          {eyebrow}
        </p>
      )}
      <h1 className="text-2xl sm:text-4xl font-semibold tracking-[0.14em] uppercase text-white">
        {title}
      </h1>
      {subtitle && (
        <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-white/65">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function StatCard({ label, value, subtext }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-5 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
      <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] text-white/45 uppercase">
        {label}
      </p>
      <p className="mt-3 text-xl sm:text-2xl font-semibold tracking-[0.08em] uppercase text-white">
        {value}
      </p>
      <p className="mt-2 text-sm text-white/60">{subtext}</p>
    </div>
  );
}

function SectionCard({ title, children, action }) {
  return (
    <div className="rounded-[26px] sm:rounded-[28px] border border-white/10 bg-white/6 p-4 sm:p-6 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-xs sm:text-sm font-semibold tracking-[0.24em] sm:tracking-[0.26em] uppercase text-white/85">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </div>
  );
}

function Input({ label, placeholder, value, onChange, type = "text" }) {
  return (
    <label className="block space-y-2">
      <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-white/50">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/28 focus:border-white/25 focus:bg-white/8"
      />
    </label>
  );
}

function Textarea({ label, placeholder, value, onChange, rows = 4 }) {
  return (
    <label className="block space-y-2">
      <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-white/50">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/28 focus:border-white/25 focus:bg-white/8"
      />
    </label>
  );
}

function MobileBottomNav({ currentPage, setCurrentPage }) {
  return (
    <div className="fixed bottom-3 left-1/2 z-50 w-[calc(100%-1rem)] -translate-x-1/2 rounded-[26px] border border-white/10 bg-black/35 p-2 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:hidden">
      <div className="grid grid-cols-4 gap-2">
        {navItems.map((item) => {
          const active = currentPage === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setCurrentPage(item.key)}
              className={`rounded-2xl px-2 py-3 text-[10px] font-semibold tracking-[0.16em] uppercase transition ${
                active
                  ? "bg-white text-slate-950"
                  : "bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              {item.short}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PageShell({ children, title, subtitle, currentPage, setCurrentPage, onLogout }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.26),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(59,130,246,0.18),transparent_24%),linear-gradient(180deg,#050816_0%,#0b1020_48%,#05070f_100%)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <div className="mb-5 rounded-[26px] sm:rounded-[30px] border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:px-6">
          <div className="hidden lg:flex lg:items-center lg:justify-between lg:gap-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.35em] text-white/45 uppercase">
                FORMFLOW
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-[0.16em] uppercase text-white">
                {title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-white/60">{subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {navItems.map((item) => {
                const active = currentPage === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => setCurrentPage(item.key)}
                    className={`rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.24em] uppercase transition ${
                      active
                        ? "bg-white text-slate-950 shadow-lg"
                        : "border border-white/10 bg-white/5 text-white/75 hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <button
                onClick={onLogout}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-semibold tracking-[0.24em] uppercase text-white/75 transition hover:bg-white/10"
              >
                LOG OUT
              </button>
            </div>
          </div>

          <div className="lg:hidden">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.32em] text-white/45 uppercase">
                  FORMFLOW
                </p>
                <h1 className="mt-2 text-2xl font-semibold tracking-[0.14em] uppercase text-white">
                  {title}
                </h1>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-white/60">
                  {subtitle}
                </p>
              </div>

              <button
                onClick={onLogout}
                className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-semibold tracking-[0.18em] uppercase text-white/75 transition hover:bg-white/10"
              >
                LOG OUT
              </button>
            </div>
          </div>
        </div>

        <div className="pb-24 sm:pb-6">{children}</div>
      </div>

      <MobileBottomNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
    </div>
  );
}

function LoginPage({ onLogin, email, setEmail, password, setPassword }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.32),transparent_30%),radial-gradient(circle_at_80%_15%,rgba(56,189,248,0.18),transparent_22%),linear-gradient(180deg,#050816_0%,#0b1020_50%,#04070d_100%)] text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid w-full gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
          <div className="flex items-center">
            <div className="max-w-2xl">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.38em] text-white/45 uppercase">
                ELITE PERFORMANCE PLATFORM
              </p>
              <h1 className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-[0.12em] uppercase text-white">
                TRAIN SMART.
                <br />
                EAT CLEAN.
                <br />
                MOVE BETTER.
              </h1>
              <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-white/62">
                A sleek athlete dashboard for training structure, nutrition guidance, and
                movement analysis.
              </p>

              <div className="mt-8 hidden sm:flex sm:flex-wrap sm:gap-3">
                <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-semibold tracking-[0.24em] uppercase text-white/75">
                  CUSTOM PLANS
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-semibold tracking-[0.24em] uppercase text-white/75">
                  FORM FEEDBACK
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-semibold tracking-[0.24em] uppercase text-white/75">
                  PERFORMANCE FOCUS
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[30px] sm:rounded-[34px] border border-white/10 bg-white/6 p-5 sm:p-8 backdrop-blur-2xl shadow-[0_24px_90px_rgba(0,0,0,0.35)]">
            <HeaderTitle
              eyebrow="WELCOME BACK"
              title="LOGIN"
              subtitle="Enter your credentials to access your dashboard."
            />

            <div className="mt-8 space-y-5">
              <Input
                label="EMAIL"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
              />
              <Input
                label="PASSWORD"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
              />

              <button
                onClick={onLogin}
                className="w-full rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold tracking-[0.24em] uppercase text-slate-950 transition hover:scale-[1.01]"
              >
                ENTER DASHBOARD
              </button>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-white/45">
                    ACCESS
                  </p>
                  <p className="mt-2 text-sm text-white/72">
                    Secure sign-in for your athlete profile.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-white/45">
                    CONTROL
                  </p>
                  <p className="mt-2 text-sm text-white/72">
                    Track plans, meals, and movement in one place.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OverviewPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="TODAY'S FOCUS" value="LOWER BODY" subtext="Power, balance, and sprint mechanics." />
        <StatCard label="NUTRITION" value="3,120 KCAL" subtext="Fuel target aligned with training load." />
        <StatCard label="RECOVERY" value="8 HR SLEEP" subtext="Recovery emphasis for consistency." />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <SectionCard title="PERFORMANCE OVERVIEW">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-white/45">
                WEEKLY SPLIT
              </p>
              <div className="mt-4 space-y-3 text-sm text-white/75">
                <div className="flex items-center justify-between gap-3">
                  <span>MONDAY</span>
                  <span className="text-right">PUSH + CORE</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>TUESDAY</span>
                  <span className="text-right">SPEED + MOBILITY</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>WEDNESDAY</span>
                  <span className="text-right">PULL + POSTURE</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>THURSDAY</span>
                  <span className="text-right">LOWER BODY</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>FRIDAY</span>
                  <span className="text-right">TEMPO + STRIDES</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-white/45">
                KEY METRICS
              </p>
              <div className="mt-4 space-y-3 text-sm text-white/75">
                <div className="flex items-center justify-between gap-3">
                  <span>BODYWEIGHT</span>
                  <span>148 LB</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>PROTEIN</span>
                  <span>175 G</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>HYDRATION</span>
                  <span>4.2 L</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>READINESS</span>
                  <span>87%</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span>FORM SCORE</span>
                  <span>8.9 / 10</span>
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="QUICK ACTIONS">
          <div className="space-y-3">
            <button className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm font-medium tracking-[0.12em] uppercase text-white/85 transition hover:bg-white/10">
              UPDATE TRAINING PLAN
            </button>
            <button className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm font-medium tracking-[0.12em] uppercase text-white/85 transition hover:bg-white/10">
              REVIEW DIET TARGETS
            </button>
            <button className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm font-medium tracking-[0.12em] uppercase text-white/85 transition hover:bg-white/10">
              ANALYZE LIFT FORM
            </button>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

function DietPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
      <SectionCard title="DAILY NUTRITION TARGETS">
        <div className="grid gap-4 sm:grid-cols-2">
          <StatCard label="CALORIES" value="3,120" subtext="Training day target." />
          <StatCard label="PROTEIN" value="175 G" subtext="For muscle support and recovery." />
          <StatCard label="CARBS" value="420 G" subtext="Main performance fuel source." />
          <StatCard label="FATS" value="78 G" subtext="Hormonal and overall health support." />
        </div>
      </SectionCard>

      <SectionCard title="MEAL STRUCTURE">
        <div className="space-y-4 text-sm text-white/74">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="font-semibold tracking-[0.16em] uppercase text-white">BREAKFAST</p>
            <p className="mt-2">Eggs, oats, banana, berries, Greek yogurt.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="font-semibold tracking-[0.16em] uppercase text-white">PRE-WORKOUT</p>
            <p className="mt-2">Toast, honey, fruit, electrolytes.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="font-semibold tracking-[0.16em] uppercase text-white">POST-WORKOUT</p>
            <p className="mt-2">Rice, lean protein, vegetables, hydration.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="font-semibold tracking-[0.16em] uppercase text-white">DINNER</p>
            <p className="mt-2">Salmon, potatoes, greens, olive oil.</p>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function TrainingPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <SectionCard title="TRAINING PLAN">
        <div className="space-y-4">
          {[
            ["MONDAY", "Upper body strength + core stability"],
            ["TUESDAY", "Track session + mobility work"],
            ["WEDNESDAY", "Pull strength + posterior chain"],
            ["THURSDAY", "Lower body lift + plyometrics"],
            ["FRIDAY", "Tempo effort + recovery lift"],
          ].map(([day, text]) => (
            <div key={day} className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-white/45">
                {day}
              </p>
              <p className="mt-2 text-sm text-white/78">{text}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="TODAY'S SESSION">
        <div className="space-y-4 text-sm text-white/75">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="font-semibold tracking-[0.16em] uppercase text-white">PRIMARY LIFT</p>
            <p className="mt-2">Trap bar deadlift — 4 x 5</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="font-semibold tracking-[0.16em] uppercase text-white">ACCESSORIES</p>
            <p className="mt-2">Bulgarian split squats, calf raises, Copenhagen planks</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="font-semibold tracking-[0.16em] uppercase text-white">NOTES</p>
            <p className="mt-2">Stay smooth on the eccentric and keep posture tall.</p>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function FormPage() {
  const [exercise, setExercise] = useState("Trap Bar Deadlift");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const feedback = useMemo(() => {
    return [
      "KEEP YOUR CHEST TALL THROUGH THE ENTIRE REP.",
      "DRIVE EVENLY THROUGH MIDFOOT INSTEAD OF SHIFTING FORWARD.",
      "STAY PATIENT OFF THE FLOOR AND FINISH WITH GLUTES.",
    ];
  }, []);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <SectionCard title="ANALYZE MY FORM">
        <div className="space-y-5">
          <Input
            label="EXERCISE"
            placeholder="Enter the lift or drill"
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
          />

          <Textarea
            label="SESSION NOTES"
            placeholder="Describe what felt off, what angle you recorded, or what you want feedback on."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={5}
          />

          <label className="block">
            <span className="mb-2 block text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-white/50">
              UPLOAD VIDEO
            </span>
            <div className="rounded-3xl border border-dashed border-white/15 bg-black/20 px-5 py-8 text-center text-sm text-white/50">
              Drag and drop your clip here
            </div>
          </label>

          <button
            onClick={() => setSubmitted(true)}
            className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold tracking-[0.22em] uppercase text-slate-950 transition hover:scale-[1.01]"
          >
            ANALYZE FORM
          </button>
        </div>
      </SectionCard>

      <SectionCard title="COACH FEEDBACK">
        {!submitted ? (
          <div className="rounded-3xl border border-white/10 bg-black/20 p-6 text-sm text-white/58">
            Submit your lift details to generate technique feedback.
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-white/45">
                EXERCISE
              </p>
              <p className="mt-2 text-base sm:text-lg font-semibold tracking-[0.1em] uppercase text-white">
                {exercise || "FORM REVIEW"}
              </p>
            </div>

            {feedback.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-white/78">{item}</p>
              </div>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState("overview");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!isLoggedIn) {
    return (
      <LoginPage
        onLogin={() => setIsLoggedIn(true)}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
      />
    );
  }

  const pageTitle =
    currentPage === "overview"
      ? "OVERVIEW"
      : currentPage === "diet"
      ? "DIET"
      : currentPage === "training"
      ? "TRAINING"
      : "ANALYZE FORM";

  const pageSubtitle =
    currentPage === "overview"
      ? "A clean snapshot of your performance, recovery, and daily priorities."
      : currentPage === "diet"
      ? "Nutrition targets and meal structure built for performance."
      : currentPage === "training"
      ? "Strength and conditioning structure for power, durability, and speed."
      : "Upload movement notes and get sleek technique feedback.";

  return (
    <PageShell
      title={pageTitle}
      subtitle={pageSubtitle}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      onLogout={() => setIsLoggedIn(false)}
    >
      {currentPage === "overview" && <OverviewPage />}
      {currentPage === "diet" && <DietPage />}
      {currentPage === "training" && <TrainingPage />}
      {currentPage === "form" && <FormPage />}
    </PageShell>
  );
}