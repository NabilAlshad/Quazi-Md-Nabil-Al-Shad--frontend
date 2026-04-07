'use client'

export default function Loading() {
  return (
    <div
      aria-label="Loading…"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--section-bg,#000)]"
    >
      {/* Spinner ring */}
      <div className="relative w-14 h-14">
        <span className="absolute inset-0 rounded-full border-[3px] border-white/10" />
        <span
          className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#4f46e5] border-r-[#7c3aed]"
          style={{ animation: 'spin 0.75s linear infinite' }}
        />
      </div>
      <p className="mt-5 text-[13px] font-medium tracking-widest uppercase text-white/40 select-none">
        Loading…
      </p>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
