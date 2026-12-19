function GlassBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute left-[-14%] top-[24%] h-[420px] w-[560px] rounded-full bg-[#E5E7EB] opacity-60 blur-[90px]" />
      <div className="absolute right-[-12%] top-[18%] h-[380px] w-[520px] rounded-full bg-[#F3F4F6] opacity-80 blur-[80px]" />
      <div className="absolute left-[24%] top-[58%] h-[320px] w-[680px] rounded-full bg-[#E5E7EB] opacity-40 blur-[100px]" />
    </div>
  )
}

export default GlassBackdrop
