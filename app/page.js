import Image from "next/image";
import Banner from "./components/Home/Banner";
import Newsletter from "./components/Home/Newsletter";
import Steps from "./components/Home/Steps";
import Plan from "./components/Home/Plan";
import AppUse from "./components/Home/AppUse";
import Contact from "./components/Home/Contact";

export default function Home() {
  return (
    <div>
      <Banner />
      <Newsletter />
      <Steps />
      <Plan />
      <AppUse />
      <Contact />
    </div>
  );
}
