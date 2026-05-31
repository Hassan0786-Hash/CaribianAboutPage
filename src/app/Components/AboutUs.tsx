"use client";

export default function AboutUsPage() {
  return (
    <>
      <section className="bg-about w-full min-h-screen flex flex-col items-center justify-center px-6 py-[95px]">
        <div className="flex items-center text-[14px] justify-center py-[7px] px-[18px] rounded-[30319500px] border-[0.2px] border-[rgba(255,255,255,0.2)] bg-[rgb(81,115,144)] text-[rgba(255,255,255,1)]">
          <span>🌊 About Us</span>
        </div>
        <div className="font-medium text-[48px] leading-[48px] tracking-[0.35px] flex flex-col text-center pt-[11px] text-[rgba(255,255,255,1)] items-center justify-center">
          <p>About Carib Newswire</p>
        </div>
        <div className="font-medium text-[20px] leading-[28px] py-[23px] tracking-[0.45px] flex flex-col items-center justify-center text-center text-[rgba(229,231,235,1)]">
          <p>Building a trusted distribution layer for Caribbean news</p>
        </div>
      </section>
    </>
  );
}
