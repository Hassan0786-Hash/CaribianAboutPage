import Image from "next/image";

export default function AppOverViewSectionPage() {
  return (
    <section className="pt-[25px] px-[16px]">
      {/* Image Wrapper */}
      <div className="relative  w-full h-[400px] rounded-2xl  overflow-visible shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]">
        <Image
          src="/images/what-is-carib-news-image-about.jpeg"
          alt="What is Carib News Image"
          fill
          className="object-cover rounded-2xl"
        />
      </div>

      <p className="mt-[24px] font-medium text-[36px] leading-[40px] tracking-[0.37px] text-[rgba(39,64,96,1)]">
        What is Carib Newswire?
      </p>

      <p className="py-[23px]  font-normal text-[18px] leading-[29px] tracking-[-0.44px] text-[rgba(54,65,83,1)]">
        Carib Newswire is a premium press distribution platform designed
        specifically for the Caribbean and its global diaspora.
      </p>

      <p className="py-[23px] font-normal text-[18px] leading-[29px] tracking-[0.44px] text-[rgba(54,65,83,1)]">
        We help organizations share verified announcements with journalists,
        editors, and media professionals across the region through curated,
        targeted distribution.
      </p>
      <div className="py-[30px] mt-[30] px-[16px] relative w-full h-[400px] rounded-2xl  overflow-visible shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]">
        <Image
          src="/images/Sugar-carib.jpg"
          alt="Sugar-carib"
          fill
          className="object-cover rounded-2xl"
        />
      </div>
      <div className="flex flex-col gap-6">
        <h1 className="font-medium text-4xl leading-[40px] tracking-[0.37px] text-[rgba(39,64,96,1)] mt-[25px]">
          Why We Exist
        </h1>
        <p className="font-normal  text-[20px] leading-[30px] tracking-[-0.44px] text-[rgba(54,65,83,1)]">
          The Caribbean media landscape is dynamic, but fragmented.
        </p>
        <p className="font-normal text-[20px] leading-[30px] tracking-[-0.44px]  text-[rgba(54,65,83,1)]">
          Organizations often struggle to reach the right outlets across
          multiple islands, while journalists are inundated with irrelevant
          pitches.
        </p>
        <p className="font-normal text-[20px] leading-[30px] tracking-[-0.44px]  text-[rgba(54,65,83,1)]">
          Carib Newswire bridges that gap. We provide structured, editorially
          reviewed distribution that prioritizes credibility, relevance, and
          regional visibility.
        </p>
      </div>
      <div className="flex flex-col gap-2 justify-center text-center">
        <h1 className="font-medium px-[57px] text-[36px] leading-[40px] py-[25px]   tracking-[0.37px] flex-col items-center justify-center text-[rgba(39,64,96,1)]">
          What Makes Us Different
        </h1>
        <p className="font-normal text-[20px] leading-[29px] tracking-[-0.44px] text-[rgba(54,65,83,1)]">
          Unlike global distribution platforms that treat the Caribbean as an
          afterthought, we are purpose-built for this region.
        </p>
      </div>
      <div className="flex flex-col gap-6 py-[47px]">
        <div className="flex items-center py-[31px] px-[31px] gap-[16px] border border-[1.81px] border-[rgba(229,231,235,1)] rounded-[14px]">
          <Image
            src="/images/svgContainer1.svg"
            alt="svgConatiner1"
            height={56}
            width={56}
            className="w-[56px] h-[56px]"
          />
          <p className="font-medium text-[20px] leading-[28px] tracking-[-0.45px] text-[rgba(39,64,96,1)]">
            Verified submissions
          </p>
        </div>
        <div className="flex items-center py-[31px] px-[31px] gap-[16px] border border-[1.81px] border-[rgba(229,231,235,1)] rounded-[14px]">
          <Image
            src="/images/svgContainer2.svg"
            alt="svgConatiner1"
            height={56}
            width={56}
            className="w-[56px] h-[56px]"
          />
          <p className="font-medium text-[20px] leading-[28px] tracking-[-0.45px] text-[rgba(39,64,96,1)]">
            Targeted island and category alignment
          </p>
        </div>
        <div className="flex items-center py-[31px] px-[31px] gap-[16px] border border-[1.81px] border-[rgba(229,231,235,1)] rounded-[14px]">
          <Image
            src="/images/svgContainer3.svg"
            alt="svgConatiner1"
            height={56}
            width={56}
            className="w-[56px] h-[56px]"
          />
          <p className="font-medium text-[20px] leading-[28px] tracking-[-0.45px] text-[rgba(39,64,96,1)]">
            Curated journalist networks
          </p>
        </div>
        <div className="flex items-center py-[31px] px-[31px] gap-[16px] border border-[1.81px] border-[rgba(229,231,235,1)] rounded-[14px]">
          <Image
            src="/images/svgContainer4.svg"
            alt="svgConatiner1"
            height={56}
            width={56}
            className="w-[56px] h-[56px]"
          />
          <p className="font-medium text-[20px] leading-[28px] tracking-[-0.45px] text-[rgba(39,64,96,1)]">
            Campaign-based distribution
          </p>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center border-[1.81px] border-[rgba(255,196,0,1)] px-[62px] py-[40px] rounded-[14px] bg-[linear-gradient(135deg,rgba(255,255,255,0.8)_0%,rgba(255,196,0,0.4)_50%,rgba(255,255,255,1)_100%)]">
        <p className="font-normal text-[20px] leading-[36px] tracking-[-0.44px] text-center">
          We are not a mass email service. We are building a{" "}
          <span className="text-[rgba(88,153,226,1)] font-semibold">
            trusted distribution layer
          </span>{" "}
          for Caribbean news.
        </p>
      </div>
      <div className="-mx-4 mt-[24px] py-[40px] bg-[linear-gradient(90deg,#5899E2_0%,#5594DB_7.14%,#5390D4_14.29%,#508BCC_21.43%,#4D87C5_28.57%,#4A83BE_35.71%,#487EB7_42.86%,#457AB0_50%,#4275A9_57.14%,#4071A3_64.29%,#3D6D9C_71.43%,#3B6995_78.57%,#38648E_85.71%,#366088_92.86%,#335C81_100%)] flex flex-col gap-[20px]">
        <h1 className="font-inter text-white font-medium text-[36px] leading-[40px] tracking-[0.37px] text-center">
          Our Mission
        </h1>
        <p className="font-inter text-center px-[40px] text-white font-normal text-[20px] leading-[32.5px] tracking-[-0.45px] text-center">
          To create a credible, efficient, and region-focused platform that
          connects Caribbean organizations with the media professionals who
          matter most.
        </p>
      </div>
    </section>
  );
}
