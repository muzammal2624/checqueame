import Image from "next/image";

export default function Banner() {
  return (
    <section className="bg-[#EAF6FF] py-20 h-[90vh]">
      <div className="max-w-7xl mx-auto  flex flex-col md:flex-row items-center justify-between px-6 md:px-12">
        {/* Left Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl  leading-tight mb-4 font-[var(--font-cobe-heavy)]">
            Check Your Credit <br /> Score Instantly
          </h1>
          <p className="text-gray-600 text-xl mb-8">
            Enter your CUIT and get detailed insights into your financial
            health.
          </p>

          <button className="bg-[#3B9DF8] hover:bg-[#1E88E5] text-white font-semibold py-3 px-8 rounded-full transition-all duration-300">
            Get Started
          </button>
        </div>

        {/* Right Dashboard Images */}
        <div className="md:w-1/2 flex justify-center mt-10 md:mt-0 relative">
          <div className="relative w-[380px] md:w-[600px]">
            {/* Main Dashboard */}
            <Image
              src="/images/b1.png"
              alt="Dashboard"
              width={600}
              height={300}
              className="rounded-2xl shadow-2xl"
            />

            {/* Small Chart Overlay */}
            <div className="absolute md:bottom-[-80px] md:left-[-80px] w-[200px] md:w-[300]">
              <Image
                src="/images/b2.png"
                alt="Revenue Chart"
                width={300}
                height={140}
                className="rounded-xl "
              />
            </div>

            {/* Speed Meter Icon */}
            <div className="absolute bottom-[-115px] md:bottom-[-65px] left-[200px] md:left-[240px] w-[180px]">
              <Image
                src="/images/b3.png"
                alt="Speed meter"
                width={140}
                height={80}
                className="rounded-full "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
