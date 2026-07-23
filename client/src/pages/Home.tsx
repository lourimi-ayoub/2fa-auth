import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

function Home() {
  return (
    <div className="flex min-h-[calc(100vh-6rem)] items-center justify-center px-4 py-8">
      <div className="glass-card grid w-full max-w-4xl gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
        <div className="space-y-5">
          <span className="inline-flex rounded-full bg-sky-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-sky-800">
            Two-factor auth
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Simple security for your account.
          </h1>
          <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Sign in, manage your profile, and enable 2FA from a clean interface
            with a calm color palette.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/login">Sign in</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/register">Create account</Link>
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">
              Security first
            </p>
            <h2 className="text-2xl font-semibold text-slate-950">
              Clean, focused, and easy to follow
            </h2>
            <p className="text-sm leading-6 text-slate-600">
              The flow stays lightweight while still giving the app a more
              polished feel.
            </p>
          </div>

          <div className="mt-6 grid gap-3 text-sm text-slate-700">
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
              Smooth login and registration screens
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
              Cleaner 2FA setup and verification states
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
              Refreshed palette with better contrast
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
