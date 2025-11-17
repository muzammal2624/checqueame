import Link from "next/link";
import React from "react";
import { FaCheck } from "react-icons/fa6";
const Plan = () => {
  return (
    <section>
      <div className="max-w-7xl mx-auto py-20 px-6 md:px-12">
        <div className=" mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Choose Your Plan
          </h2>
          <p>Select the best plan that fits your credit monitoring needs</p>
        </div>
        {/* plans */}
        <div className="flex flex-col md:flex-row justify-between  gap-12 ">
          <div className="p-8 rounded-3xl w-[378] md:w-[390px] h-[560px] shadow-[0_4px_20px_rgba(34,106,152,0.1)] border border-[#2CADE4]">
            <h2 className="text-3xl font-bold mb-4">Basic</h2>
            <p className="text-xl  mb-2">
              A one-time credit score <br /> check.
            </p>
            <div className="p-4 my-6 bg-[rgba(98,184,211,0.15)] rounded-lg ">
              <p>
                <span className="text-5xl font-bold mr-2">$10</span>/ one-time
              </p>
            </div>
            <div className="mb-8">
              <h4 className="text-2xl font-semibold mb-6">Includes:</h4>
              <ul>
                <li className="flex items-center gap-2 mb-2">
                  <FaCheck />
                  <span>Single credit score check</span>
                </li>
                <li className="flex items-center gap-2 mb-2">
                  <FaCheck />
                  <span>Single credit score check</span>
                </li>
                <li className="flex items-center gap-2 mb-2">
                  <FaCheck />
                  <span>Single credit score check</span>
                </li>
              </ul>
            </div>
            <Link href="/">
              <button className="w-[310px] h-[63px] bg-[#2CADE4] text-white rounded-full text-xl font-semibold">
                Get Started
              </button>
            </Link>
          </div>
          {/* card-2 */}
          <div className="p-6 rounded-3xl w-[378] md:w-[390px] h-[622px] mt-[-25px] shadow-[0_4px_20px_rgba(34,106,152,0.1)] border border-[#2CADE4] bg-[rgba(44,173,228,1)] text-white">
            <h2 className="text-3xl font-bold mb-4">Standard</h2>
            <p className="text-xl  mb-12">
              Monthly credit updates and <br /> alert.
            </p>
            <div className="p-4 my-6 bg-[rgba(200,235,246,0.15)] rounded-lg ">
              <p>
                <span className="text-5xl font-bold mr-2">$20</span>/ one-time
              </p>
            </div>
            <div className="mb-8">
              <h4 className="text-2xl font-semibold mb-6">Includes:</h4>
              <ul>
                <li className="flex items-center gap-2 mb-2">
                  <FaCheck />
                  <span>Monthly credit score update </span>
                </li>
                <li className="flex items-center gap-2 mb-2">
                  <FaCheck />
                  <span>Fraud Alerts</span>
                </li>
                <li className="flex items-center gap-2 mb-2">
                  <FaCheck />
                  <span>Basic credit monitoring</span>
                </li>
              </ul>
            </div>
            <Link href="/">
              <button className="w-[310px] h-[63px] bg-[rgba(28,86,123,1)] text-white rounded-full text-xl font-semibold">
                Get Started
              </button>
            </Link>
          </div>
          {/* card-3 */}
          <div className="p-6 rounded-3xl w-[378] md:w-[390px] h-[560px] hadow-[0_4px_20px_rgba(34,106,152,0.1)] border border-[#2CADE4]">
            <h2 className="text-3xl font-bold mb-4">Premium</h2>
            <p className="text-xl  mb-2">
              Full credit monitoring with <br /> expert insights.
            </p>
            <div className="p-4 my-6 bg-[rgba(98,184,211,0.15)]  rounded-lg ">
              <p>
                <span className="text-5xl font-bold mr-2">$30</span>/ one-time
              </p>
            </div>
            <div className="mb-8">
              <h4 className="text-2xl font-semibold mb-6">Includes:</h4>
              <ul>
                <li className="flex items-center gap-2 mb-2">
                  <FaCheck />
                  <span>Real-time credit updates</span>
                </li>
                <li className="flex items-center gap-2 mb-2">
                  <FaCheck />
                  <span>Full credit analysis</span>
                </li>
                <li className="flex items-center gap-2 mb-2">
                  <FaCheck />
                  <span>Expert financial guidance</span>
                </li>
              </ul>
            </div>
            <Link href="/">
              <button className="w-[310px] h-[63px] bg-[#2CADE4] text-white rounded-full text-xl font-semibold">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plan;
