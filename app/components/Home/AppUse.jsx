import Image from "next/image";

export default function AppUse() {
  return (
    <section className="w-full bg-[#E7F2F7] py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-12">
        {/* LEFT TEXT CONTENT */}
        <div className="md:w-1/2 flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl  text-black leading-tight">
            How to use <br /> CHEQUEME App
          </h2>

          <p className="mt-6 text-gray-600 text-base leading-relaxed">
            Easily monitor and manage your credit in just a few simple steps.
            Whether you're checking your score, downloading reports, or staying
            updated with alerts, our platform makes it effortless. Follow these
            steps to take control of your credit health today!
          </p>
        </div>

        {/* RIGHT CARDS  */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:w-1/2">
          <div className="p-8 bg-[rgba(98,184,211,0.22)] rounded-lg">
            <Image src="/images/app1.png" height={50} width={50} alt="icon" />
            <p className="mt-4 text-sm">
              Download ACEQUEME App from the App Store or Google Play Store.
            </p>
          </div>
          <div>
            <div className="p-8 bg-[rgba(28,86,123,1)] rounded-lg">
              <Image src="/images/app3.png" height={50} width={50} alt="icon" />
              <p className="text-white mt-4 text-sm">
                Sign up for an account and verify your identity..
              </p>
            </div>
            <div className="p-8 bg-white rounded-lg mt-6">
              <Image src="/images/app2.png" height={50} width={50} alt="icon" />
              <p className="mt-4 text-sm">
                View your credit score and credit report with just a few taps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
