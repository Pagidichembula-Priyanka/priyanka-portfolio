import { CheckCircle2, HeartPulse, Leaf, LineChart, SearchCheck, Tag } from "lucide-react";

const ArtworkShell = ({ children, accentClass }) => (
  <div className={`project-artwork-grid relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-br ${accentClass}`}>
    <div className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
    <div className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-violet/20 blur-2xl" />
    {children}
  </div>
);

const ProjectArtwork = ({ type }) => {
  if (type === "crop") {
    return (
      <ArtworkShell accentClass="from-emerald-950 via-slate-900 to-green-900">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative grid h-32 w-32 place-items-center rounded-full border border-emerald-300/30 bg-emerald-300/10 shadow-[0_0_60px_rgba(16,185,129,0.28)]">
            <Leaf className="text-emerald-300" size={58} strokeWidth={1.6} />
            <span className="absolute -right-4 top-3 rounded-xl border border-white/10 bg-primary/80 p-2 text-cyan shadow-xl">
              <LineChart size={22} />
            </span>
          </div>
        </div>
        <div className="absolute bottom-5 left-5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-emerald-100 backdrop-blur">MLOps Pipeline</div>
      </ArtworkShell>
    );
  }

  if (type === "health") {
    return (
      <ArtworkShell accentClass="from-rose-950 via-slate-900 to-indigo-950">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative grid h-32 w-32 place-items-center rounded-3xl border border-rose-300/30 bg-rose-300/10 shadow-[0_0_60px_rgba(244,63,94,0.25)]">
            <HeartPulse className="text-rose-300" size={62} strokeWidth={1.6} />
            <span className="absolute -right-5 -top-3 rounded-full bg-cyan p-2 text-primary shadow-xl">
              <CheckCircle2 size={20} />
            </span>
          </div>
        </div>
        <div className="absolute bottom-5 left-5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-rose-100 backdrop-blur">Personalized Insights</div>
      </ArtworkShell>
    );
  }

  if (type === "factcheck") {
    return (
      <ArtworkShell accentClass="from-indigo-950 via-slate-900 to-cyan-950">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative grid h-32 w-32 place-items-center rounded-full border border-cyan/30 bg-cyan/10 shadow-[0_0_60px_rgba(79,209,197,0.25)]">
            <SearchCheck className="text-cyan" size={60} strokeWidth={1.6} />
            <span className="absolute -right-4 bottom-3 rounded-xl border border-white/10 bg-primary/80 px-2.5 py-1.5 text-xs font-black text-white">AI</span>
          </div>
        </div>
        <div className="absolute bottom-5 left-5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-cyan-100 backdrop-blur">Claim Verification</div>
      </ArtworkShell>
    );
  }

  return (
    <ArtworkShell accentClass="from-amber-950 via-slate-900 to-violet-950">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative grid h-32 w-32 place-items-center rounded-3xl border border-amber-300/30 bg-amber-300/10 shadow-[0_0_60px_rgba(245,158,11,0.24)]">
          <Tag className="text-amber-300" size={58} strokeWidth={1.6} />
          <span className="absolute -right-5 -top-3 rounded-full bg-violet p-2 text-white shadow-xl">
            <LineChart size={20} />
          </span>
        </div>
      </div>
      <div className="absolute bottom-5 left-5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-amber-100 backdrop-blur">Price Drop Alerts</div>
    </ArtworkShell>
  );
};

export default ProjectArtwork;
