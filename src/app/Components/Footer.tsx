import Image from "next/image";

export default function FooterPage() {
  return (
    <footer className="bg-[#1e3a5f] text-white px-6 py-[25px]">
      {/* Logo */}
      <div className="">
        <Image
          src="/images/logoFooter.png"
          alt="Carib Newswire"
          width={180}
          height={40}
          className="text-white"
        />
      </div>

      {/* Tagline */}
      <p className="font-inter font-normal text-[16px] leading-[24px] pb-[33px] tracking-[-0.31px] text-[rgba(209,213,220,1)]">
        Premium press distribution for the Caribbean <br />
        and its global diaspora.
      </p>

      {/* Links Grid */}
      <div className="grid grid-cols-2 gap-8 mb-10">
        {/* Platform */}
        <div className="flex flex-col gap-4">
          <h3 className="font-inter font-semibold text-[18px] leading-[27px] tracking-[-0.44px]">
            Platform
          </h3>
          <a
            href="#"
            className="font-inter font-normal text-[16px] leading-[24px] tracking-[-0.31px]"
          >
            About
          </a>
          <a
            href="#"
            className="font-inter font-normal text-[16px] leading-[24px] tracking-[-0.31px]"
          >
            Pricing
          </a>
          <a
            href="#"
            className="font-inter font-normal text-[16px] leading-[24px] tracking-[-0.31px]"
          >
            Newsroom
          </a>
          <a
            href="#"
            className="font-inter font-normal text-[16px] leading-[24px] tracking-[-0.31px]"
          >
            For Media
          </a>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-4">
          <h3 className="font-inter font-semibold text-[18px] leading-[27px] tracking-[-0.44px]">
            Contact
          </h3>
          <a
            href="mailto:info@caribnewswire.com"
            className="font-inter font-normal text-[16px] leading-[24px] tracking-[-0.31px]"
          >
            info@caribnewswire.com
          </a>
          <a
            href="#"
            className="font-inter font-normal text-[16px] leading-[24px] tracking-[-0.31px]"
          >
            Terms of Service
          </a>
          <a
            href="#"
            className="font-inter font-normal text-[16px] leading-[24px] tracking-[-0.31px]"
          >
            Privacy Policy
          </a>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-600 mb-6" />

      {/* Copyright */}
      <p className="font-inter font-normal text-[16px] leading-[24px] tracking-[-0.31px] text-center">
        © 2026 Carib Newswire. All rights reserved.
      </p>
    </footer>
  );
}
