import React from "react";
import { FaFacebookF, FaPinterestP, FaTwitter, FaInstagram } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
    
        <form className="space-y-6">
          <input
            type="text"
            placeholder="Name"
            className="w-full border border-gray-300 px-4 py-3 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border border-gray-300 px-4 py-3 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
          />
          <textarea
            placeholder="Message"
            rows="6"
            className="w-full border border-gray-300 px-4 py-3 text-gray-700 focus:outline-none focus:ring-1 focus:ring-black"
          ></textarea>
          <button
            type="submit"
           className="mt-6 md:mt-10 px-6 py-2 text-black  border  hover:bg-black hover:text-white transition uppercase text-xs"
          >
            Send
          </button>
        </form>

        {/* ✅ Right Side - Contact Details */}
        <div className="space-y-8 text-gray-800">
          <div>
            <p className="uppercase text-xs tracking-widest text-gray-500">Phone</p>
            <p className="italic text-lg">(303) 555-0105</p>
          </div>
          <div>
            <p className="uppercase text-xs tracking-widest text-gray-500">Email</p>
            <p className="italic text-lg">mail@example.com</p>
          </div>
          <hr className="text-neutral-300" />
          <div>
            <p className="uppercase text-xs tracking-widest text-gray-500">Address</p>
            <p className="italic text-lg">
              2972 Westheimer Rd. Santa Ana, Illinois 85486
            </p>
          </div>
          <hr className="text-neutral-300" />
          <div>
            <p className="uppercase text-xs tracking-widest text-gray-500 mb-3">Follow Us:</p>
            <div className="flex space-x-5 text-xl">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaPinterestP /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
