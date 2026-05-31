import Image from "next/image";
export default function NavbarPage() {
  return (
    <>
      <nav className="w-full xs:px-16px xs:py-0.9px xs:h-81px bg-[rgba(255,255,255,1)]">
        <div className="xs:w-362px xs:py-[25px] xs:px-[23px] xs:h-80px flex justify-between">
          <Image
            src="/images/CaribNewswireLogo.svg"
            alt="Profile Image"
            width={154}
            height={20}
            loading="eager"
          />
          <Image
            src="/images/navbarMenue.svg"
            alt="Profile Image"
            width={24}
            height={24}
          />
        </div>
      </nav>
    </>
  );
}
