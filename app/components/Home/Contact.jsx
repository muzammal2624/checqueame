import { IoMailOutline } from "react-icons/io5";
import { FiPhoneCall } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import { SlSocialInstagram } from "react-icons/sl";
import { CiTwitter } from "react-icons/ci";
import { SlSocialFacebook } from "react-icons/sl";
import { FiLinkedin } from "react-icons/fi";
export default function Contact() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:gap-10">
        {/* LEFT FORM BOX */}
        <div className="w-[100%] md:w-[70%] bg-[#114D6F] p-12 rounded-xl">
          <h2 className="text-white text-2xl md:text-3xl  mb-6">
            Send a Message
          </h2>

          {/* FORM */}
          <form className="flex flex-col gap-4">
            {/* ROW 1 */}
            <div className="flex flex-col md:flex-row gap-4 mb-2">
              <input
                type="text"
                placeholder="First Name"
                className=" p-3 rounded-md outline-none bg-white w-[286] md:w-[332px] h-[57px]"
              />
              <input
                type="text"
                placeholder="Last Name"
                className=" p-3 rounded-md outline-none bg-white w-[286] md:w-[332px] h-[57px]"
              />
            </div>

            {/* ROW 2 */}
            <div className="flex flex-col md:flex-row gap-4  mb-2">
              <input
                type="text"
                placeholder="Phone Number"
                className=" p-3 rounded-md outline-none bg-white w-[286] md:w-[332px] h-[57px]"
              />
              <input
                type="email"
                placeholder="Email Address"
                className=" p-3 rounded-md outline-none bg-white w-[286] md:w-[332px] h-[57px]"
              />
            </div>

            {/* SUBJECT */}
            <input
              type="text"
              placeholder="Subject"
              className=" p-3 rounded-md outline-none bg-white w-[286] md:w-[682px] h-[57px]  mb-2"
            />

            {/* MESSAGE */}
            <textarea
              rows="5"
              placeholder="Enter Your Message Here"
              className=" p-3 rounded-md outline-none bg-white w-[286] md:w-[682px]"
            ></textarea>

            {/* BUTTON */}
            <button
              type="submit"
              className="mt-4 bg-[#2CADE4] hover:bg-[#1B8EC1] text-white font-semibold py-3 px-8 rounded-full w-fit"
            >
              SEND MESSAGE
            </button>
          </form>
        </div>

        {/* RIGHT CONTACT BOX */}
        <div className="w-[380px] md:h-[425px] bg-[#38B6E8] p-10 rounded-xl text-white mt-16 md:ml-[-100px] ">
          <h3 className="text-3xl  mb-6 text-center">Lets Connect</h3>

          <div>
            <ul className="flex flex-col gap-6 justify-center mb-8">
              <li className="flex items-center gap-4 justify-center">
                <IoMailOutline className="text-3xl" />
                <span className="text-lg">help@chequeme@gmail.com</span>
              </li>
              <li className="flex items-center gap-4 ml-3">
                <FiPhoneCall className="text-3xl " />
                <span className="text-lg">+052 (034) 7865</span>
              </li>
              <li className="flex items-center gap-4 justify-center">
                <IoLocationOutline className="text-3xl" />
                <span className="text-lg">
                  200 via de lago, suite b <br /> Altamonte springs , fl 32701
                </span>
              </li>
            </ul>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-8 text-xl justify-center">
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
    </section>
  );
}
