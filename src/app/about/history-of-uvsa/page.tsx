import Link from "next/link";

// coming soon placeholder 

const HistoryOfUVSA = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden relative">
      {/* Background glow */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(circle, rgba(180,150,110,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Card */}
      <div
        className="flex w-full max-w-3xl rounded-sm overflow-hidden shadow-2xl border border-white/5 animate-[fadeUp_1s_cubic-bezier(0.16,1,0.3,1)_0.1s_both]"
        style={{ minHeight: "460px" }}
      >
        {/* Image Side */}
        <div className="w-1/2 relative overflow-hidden flex-shrink-0">
          <img
            src="/images/ui/ComingSoon.jpg"
            alt="Coming soon"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-[8000ms] ease-linear"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[rgba(18,17,15,0.45)]" />
        </div>

        {/* Content Side */}
        <div className="w-1/2 bg-white text-[#191919] border-l border-black/10 flex flex-col justify-center px-10 py-14 flex-shrink-0">
          <span
            className="text-[10px] tracking-[0.3em] uppercase font-light mb-7 animate-[fadeUp_0.7s_ease_0.5s_both]"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            Something new
          </span>

          <h1
            className="font-light text-5xl leading-[1.05] mb-6 animate-[fadeUp_0.7s_ease_0.65s_both]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Coming
            <br />
            <em className="not-italic">Soon</em>
          </h1>

          <div className="w-10 h-px bg-[#191919] mb-6 animate-[fadeUp_0.7s_ease_0.8s_both]" />

          <p
            className="text-sm leading-relaxed font-light animate-[fadeUp_0.7s_ease_0.95s_both] max-w-[260px]"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            We’re still working on this page — check back soon!
          </p>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Jost:wght@200;300;400&display=swap');
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default HistoryOfUVSA;