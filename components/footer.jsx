import {
  Linkedin,
  Facebook,
  Instagram,
  Youtube,
  ArrowRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#2d5a4a] text-white">
      {/* Desktop Footer */}
      <div className="hidden lg:block">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-5 gap-12">
            {/* Logo and Company Info */}
            <div className="col-span-1">
              <div className="mb-6">
                <div className="text-4xl font-bold">
                  P23
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-0.5 bg-white"></div>
                    <div className="text-[8px] tracking-wider">AFRICA</div>
                  </div>
                </div>
              </div>
              <p className="text-sm text-white leading-relaxed">
                P23 Africa LTD is registered in the United Kingdom. Company No:
                15246700
              </p>
            </div>

            {/* Who We Are */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Who We Are</h3>
              <ul className="space-y-4 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    Business Referral Network
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    University Partnership
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    The 5kth Pitch
                  </a>
                </li>
              </ul>
            </div>

            {/* What We Do */}
            <div>
              <h3 className="text-lg font-semibold mb-6">What We Do</h3>
              <ul className="space-y-4 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    Business Strategy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    Market Entry
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    Business Research
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    Sales
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    Marketing
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    Business Audit
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-[#b8d977] hover:text-white transition-colors"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="text-[#b8d977] hover:text-white transition-colors"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="text-[#b8d977] hover:text-white transition-colors"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="text-[#b8d977] hover:text-white transition-colors"
                >
                  <Youtube className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Subscribe */}
            <div>
              <h3 className="text-lg font-semibold mb-6">
                Subscribe to get Updates
              </h3>
              <div className="space-y-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-transparent border-2 border-gray-400 rounded-md focus:outline-none focus:border-[#b8d977] text-white placeholder-gray-300"
                />
                <button className="w-full px-6 py-3 bg-[#b8d977] text-[#2d5a4a] rounded-md hover:bg-[#a3c965] transition-colors font-semibold flex items-center justify-center">
                  Subscribe
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-gray-600">
          <div className="max-w-7xl mx-auto px-8 py-6">
            <div className="text-right">
              <p className="text-sm text-white">
                ©P23 Africa 2025 • Privacy Policy • Terms & Conditions
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="lg:hidden px-6 py-8">
        {/* Logo and Company Info */}
        <div className="mb-8">
          <div className="text-4xl font-bold mb-4">
            P23
            <div className="flex items-center gap-2">
              <div className="w-6 h-0.5 bg-white"></div>
              <div className="text-[8px] tracking-wider">AFRICA</div>
            </div>
          </div>
          <p className="text-sm text-white leading-relaxed">
            P23 Africa LTD is registered in the United Kingdom. Company No:
            15246700
          </p>
        </div>

        {/* Quick Links */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
          <ul className="space-y-4 text-sm">
            <li>
              <a
                href="#"
                className="text-white hover:text-gray-300 transition-colors"
              >
                Who We Are
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white hover:text-gray-300 transition-colors"
              >
                What We Do
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white hover:text-gray-300 transition-colors"
              >
                Our Events
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white hover:text-gray-300 transition-colors"
              >
                Resource Hub
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-white hover:text-gray-300 transition-colors"
              >
                Let's Collaborate
              </a>
            </li>
          </ul>
        </div>

        {/* Subscribe */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-6">
            Subscribe to get updates
          </h3>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="flex-1 px-4 py-3 bg-white text-gray-800 placeholder-gray-500 rounded-l-md focus:outline-none"
            />
            <button className="px-6 py-3 bg-[#b8d977] text-[#2d5a4a] rounded-r-md hover:bg-[#a3c965] transition-colors">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Contact Us */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
          <div className="flex space-x-4">
            <a
              href="#"
              className="text-[#b8d977] hover:text-white transition-colors"
            >
              <Linkedin className="w-8 h-8" />
            </a>
            <a
              href="#"
              className="text-[#b8d977] hover:text-white transition-colors"
            >
              <Facebook className="w-8 h-8" />
            </a>
            <a
              href="#"
              className="text-[#b8d977] hover:text-white transition-colors"
            >
              <Instagram className="w-8 h-8" />
            </a>
            <a
              href="#"
              className="text-[#b8d977] hover:text-white transition-colors"
            >
              <Youtube className="w-8 h-8" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-6 border-t border-gray-600">
          <p className="text-sm text-white">©P23 Africa 2025</p>
        </div>
      </div>
    </footer>
  );
}
