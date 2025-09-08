import React from "react";
import { footerLinks } from "../constant";
const Footer = () => {
  return (
    <div>
      <footer className="bg-gray-50 text-gray-700 text-sm">
        {/* Top Section */}
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {Object.entries(footerLinks).map(([section, links], index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold font-style mb-3">
                {section}
              </h4>
              <ul className="space-y-2 font-semibold">
                {links.map((item, i) => (
                  <li key={i}>
                    <a href={item.link} className="hover:text-black">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-300 py-6 flex items-center justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <p className="text-sm text-gray-500">
            Copyright © 2025 Clothing Store | Powered by Clothing Store
          </p>

          {/* Back to top */}
          <a
            href="#"
            className="fixed bottom-4 right-4 bg-black text-white p-3  hover:bg-gray-800 transition flex items-center justify-center"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 15l7-7 7 7"
              />
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
