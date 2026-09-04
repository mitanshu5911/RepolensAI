import { FaGithub } from "react-icons/fa6";
import { FiShield, FiUserCheck, FiLock } from "react-icons/fi";
import Navicon from "../../components/common/navbar/Navicon";

const AuthLoading = () => {
return ( <div className="relative flex h-[87.5vh] w-full items-center justify-center overflow-hidden bg-[#02030E] text-white">
{/* Background glow */} <div className="pointer-events-none absolute inset-0"> <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[120px]" /> <div className="absolute left-[15%] top-[20%] h-40 w-40 rounded-full bg-blue-600/10 blur-[90px]" /> <div className="absolute bottom-[15%] right-[12%] h-48 w-48 rounded-full bg-purple-600/10 blur-[100px]" /> </div>


  {/* Subtle grid */}
  <div
    className="pointer-events-none absolute inset-0 opacity-[0.04]"
    style={{
      backgroundImage:
        "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
      backgroundSize: "42px 42px",
    }}
  />

  {/* Main content */}
  <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-6">
    {/* Logo */}
    <div className="mb-5 flex flex-col items-center">
      <div className="mb-3 h-16 w-16">
        <Navicon />
      </div>

      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        RepoLens
        <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
          AI
        </span>
      </h1>
    </div>

    {/* Heading */}
    <div className="text-center">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Authenticating...
      </h2>

      <p className="mt-2 text-sm text-slate-400 sm:text-base">
        Verifying your GitHub account and securing your session.
      </p>
    </div>

    {/* Spinner */}
    <div className="relative my-8 h-16 w-16">
      <div className="absolute inset-0 rounded-full border-4 border-slate-800" />

      <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-cyan-400 border-r-blue-500 border-b-purple-500" />

      <div className="absolute inset-[10px] rounded-full bg-[#070A18]" />

      <FaGithub className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-slate-300" />
    </div>

    {/* Progress card */}
    <div className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">
            Account verification
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Please wait while we finish signing you in.
          </p>
        </div>

        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-xs font-medium text-cyan-300">
          Secure
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="text-slate-400">Authentication progress</span>
          <span className="font-semibold text-cyan-300">78%</span>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/80">
          <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_18px_rgba(59,130,246,0.45)]" />
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-1">
        {/* Completed */}
        <div className="flex items-center gap-4 rounded-xl px-3 py-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
            <FaGithub className="text-sm" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-200">
              GitHub authorization
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Authorization completed successfully
            </p>
          </div>

          <span className="text-xs font-medium text-emerald-400">
            ✓
          </span>
        </div>

        {/* Active */}
        <div className="flex items-center gap-4 rounded-xl border border-cyan-400/10 bg-cyan-400/[0.03] px-3 py-3">
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
            <span className="absolute inset-0 animate-ping rounded-full border border-cyan-400/20" />
            <FiUserCheck className="relative text-base" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white">
              Verifying your account
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Fetching your RepoLensAI profile
            </p>
          </div>

          <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-700 border-t-cyan-400" />
        </div>

        {/* Pending */}
        <div className="flex items-center gap-4 rounded-xl px-3 py-3 opacity-60">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-900/60 text-slate-500">
            <FiLock className="text-base" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-300">
              Securing your session
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              Establishing a secure session
            </p>
          </div>
        </div>

        {/* Pending */}
        <div className="flex items-center gap-4 rounded-xl px-3 py-3 opacity-60">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-900/60 text-slate-500">
            <FiShield className="text-base" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-300">
              Preparing your workspace
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              Almost ready to get started
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* Footer */}
    <div className="mt-5 flex items-center gap-2 text-center text-xs text-slate-500">
      <FiShield className="text-cyan-400" />
      <span>Your authentication is secured with an HTTP-only session.</span>
    </div>
  </div>
</div>


);
};

export default AuthLoading;
