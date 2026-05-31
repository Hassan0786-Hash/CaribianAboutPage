import Image from "next/image";
import AboutUsPage from "./Components/AboutUs";
import AppOverViewSectionPage from "./Components/AppOverViewSection";

export default function Home() {
  return (
    <>
      <AboutUsPage />
      <AppOverViewSectionPage />
    </>
  );
}
