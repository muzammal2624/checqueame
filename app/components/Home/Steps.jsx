import Image from "next/image";
import React from "react";
import { FaCheck } from "react-icons/fa6";

const Steps = () => {
  return (
    <section>
      <div className="max-w-7xl mx-auto py-10 px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl  text-center mb-6">
            How It Works
          </h2>
          <p className="text-lg">
            Check your credit score in three simple steps.
          </p>
        </div>
        {/* steps */}
        <div className="flex flex-col md:flex-row justify-between  gap-12 max-w-4xl mx-auto">
          <div className="flex flex-col items-center gap-4 mb-12">
            <Image
              src="/images/pen-field.svg"
              height={53}
              width={53}
              alt="icon"
            />
            <p className="text-xl font-medium text-black-900">
              Enter Your CUIT
            </p>
            <p className="text-sm text-center text-gray-600">
              Provide your CUIT number to <br /> begin the credit check process.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 mb-12">
            <Image
              src="/images/insight-alt.svg"
              height={53}
              width={53}
              alt="icon"
            />
            <p className="text-xl font-medium text-black-900">
              Get Instant Insights
            </p>
            <p className="text-sm text-center text-gray-600">
              Receive an instant overview of <br /> your credit score and
              history.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 mb-12">
            <Image
              src="/images/master-plan.svg"
              height={53}
              width={53}
              alt="icon"
            />
            <p className="text-xl font-medium text-black-900">Choose a Plan</p>
            <p className="text-sm text-center text-gray-600">
              Select a plan to access detailed <br /> reports and insights.
            </p>
          </div>
        </div>
        {/* secure */}
        <div className="flex flex-col md:flex-row items-center gap-8 mt-20 bg-[#62B8D35C] p-6 md:p-12 rounded-4xl">
          <div className="w-[100%] md:w-[50%]">
            <Image src="/images/s1.png" height={566} width={510} alt="image" />
          </div>
          <div className="w-[100%] md:w-[50%]">
            <h2 className="text-3xl md:text-5xl  word-break mb-6 letter-spacing-relaxed">
              Secure and reliable
            </h2>
            <p>
              Your data is encrypted and protected with industry-leading
              security measures.
            </p>
            <div className="flex items-start gap-4 mt-6">
              {/* <FaCheck className="text-[#1C567B] text-2xl" /> */}
              <Image
                src="/images/check.svg"
                height={30}
                width={30}
                alt="icon"
              />
              <div>
                <p className="text-[#1C567B] text-2xl  mb-2">
                  View your credit score
                </p>
                <p>
                  Stay informed about your financial health with instant access
                  to your credit score.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 mt-6">
              <Image
                src="/images/check.svg"
                height={30}
                width={30}
                alt="icon"
              />
              <div>
                <p className="text-[#1C567B] text-2xl  mb-2">
                  Download your credit report
                </p>
                <p>
                  Our easy-to-read credit report provides insights into your
                  financial activity, helping you make informed decisions and
                  improve your credit score.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 mt-6">
              <Image
                src="/images/check.svg"
                height={30}
                width={30}
                alt="icon"
              />
              <div>
                <p className="text-[#1C567B] text-2xl  mb-2">
                  Monitor your credit history
                </p>
                <p>
                  Keep track of your credit details and stay informed about any
                  changes or updates to your credit score or report.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Steps;
