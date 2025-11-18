import { SlSocialInstagram } from "react-icons/sl";
import { CiTwitter } from "react-icons/ci";
import { SlSocialFacebook } from "react-icons/sl";
import { FiLinkedin, FiPhone } from "react-icons/fi";
import { FaLocationArrow } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="w-full bg-[#114D6F] text-white py-12">
      {/* TOP CALL SECTION */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center border-b border-white/30 pb-6">
        <h2 className="text-2xl md:text-3xl ">Give Us A Call Now!</h2>

        <div className="flex items-center gap-3 text-2xl mt-4 md:mt-0">
          <span>
            <FiPhoneCall className="text-3xl ml-[-16px]" />
          </span>
          <p>+052 (034) 7865</p>
        </div>
      </div>

      {/* MIDDLE SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-12 border-b border-white/30 pb-10">
        {/* DISCLAIMER TEXT */}
        <div className="flex-1">
          <h3 className="text-2xl  underline pb-2 mb-4">Disclaimer</h3>

          <p className="text-sm leading-relaxed mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
            felis felis, vulputate sit amet mauris et, semper aliquam ligula.
          </p>

          <p className="text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
            felis felis, vulputate sit amet mauris et,
          </p>
        </div>

        {/* SUBSCRIBE SECTION */}
        <div className="w-full md:w-1/3">
          <h3 className="text-2xl  underline mb-4">Subscribe</h3>

          {/* Input & Button */}
          <div className="flex items-center bg-white rounded-full overflow-hidden w-full">
            <input
              type="email"
              placeholder="Enter your Email"
              className="flex-1 px-6 py-4 text-black outline-none"
            />
            <button className="px-4 text-black text-xl">
              <FaLocationArrow className="text-[rgba(44,173,228,1)]" />
            </button>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-8 text-xl ">
            <span className="bg-white text-blue-600 p-3 rounded-full">
              <SlSocialFacebook className="text-[rgba(44,173,228,1)]" />
            </span>
            <span className="bg-white text-blue-600 p-3 rounded-full">
              <CiTwitter className="text-[rgba(44,173,228,1)]" />
            </span>
            <span className="bg-white text-blue-600 p-3 rounded-full">
              <SlSocialInstagram className="text-[rgba(44,173,228,1)]" />
            </span>
            <span className="bg-white text-blue-600 p-3 rounded-full">
              <FiLinkedin className="text-[rgba(44,173,228,1)]" />
            </span>
          </div>
        </div>
      </div>

      {/* BOTTOM COPYRIGHT */}
      <div className="max-w-7xl mx-auto px-6 pt-6 text-center text-xl opacity-80">
        All rights reserved.
      </div>
    </footer>
  );
}
