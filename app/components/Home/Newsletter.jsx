import React from "react";

const Newsletter = () => {
  return (
    <section>
      <div className="max-w-7xl mx-auto py-20 px-6 md:px-12 bg-white rounded-2xl  text-center">
        <div>
          <h2 className="text-3xl md:text-[61px] font-extrabold text-gray-900 mb-4">
            Check Your Credit Score Instantly
          </h2>
          <p className="text-black text-lg md:text-xl mb-8">
            Enter your CUIT number to get real-time insights into your credit
            score. Stay informed and <br /> make better financial decisions with
            accurate, up-to-date credit information.
          </p>
        </div>
        <div className="mt-8 w-[380px] md:w-[892px] h-[265px]  mx-auto text-left bg-[#226A98] p-6 md:p-8 rounded-3xl flex flex-col justify-center">
          <form className="text-white md:ml-5">
            <label
              htmlFor="#"
              className="text-left mb-4 block font-medium text-xl"
            >
              Enter your CUIT number
            </label>
            <div className="flex gap-4 mb-4">
              <input
                type="text"
                className="w-[200px] md:w-[524px] h-[48] md:h-[68px] rounded-full bg-white text-black px-6 focus:outline-none"
              />
              <button
                type="submit"
                className="w-[200px] md:w-[232px] h-[48] md:h-[68px] bg-[#2CADE4] rounded-full font-semibold hover:bg-[#1E88E5] transition-all duration-300 text-sm md:text-xl"
              >
                Check Now
              </button>
            </div>
            <p className="text-sm md:text-xl">
              Your data is 100% secure and confidential. We use encrypted
              systems to protect <br /> your information.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
