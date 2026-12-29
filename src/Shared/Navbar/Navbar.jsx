import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  FaBars,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { IoMdCall, IoMdClose } from "react-icons/io";
import { BsEnvelope } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";
import { AGENCY_INFO } from "../../data/cleaningData";
import Logo from "/images/logo.png";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/service" },
  { label: "Our Work", to: "/project" },
  { label: "Locations", to: "/contact" },
  { label: "Contact Us", to: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState("signin");
  const [authNotice, setAuthNotice] = useState("");
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY >= 140);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthNotice(
      "Customer portal authentication is not connected to a backend yet. Please use the quote form or call us directly to manage your booking."
    );
  };

  return (
    <header className="w-full relative z-[9999]">
      {/* Section 1: Thin Lime-Green Announcement Bar */}
      <div className="bg-PrimaryColor-0 text-SecondaryColor-0 border-b border-SecondaryColor-0/10">
        <div className="Container py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] font-Poppins font-medium">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`mailto:${AGENCY_INFO.email}`}
              className="flex items-center gap-1.5 hover:opacity-75 transition-opacity"
            >
              <BsEnvelope className="text-sm shrink-0" />
              <span>{AGENCY_INFO.email}</span>
            </a>
            <span className="hidden sm:flex items-center gap-1.5">
              <IoLocationOutline className="text-base shrink-0" />
              <span>{AGENCY_INFO.location}</span>
            </span>
            <span className="hidden xl:inline-flex items-center px-2.5 py-0.5 rounded-full bg-SecondaryColor-0 text-PrimaryColor-0 text-[11px] font-semibold">
              {AGENCY_INFO.promoText}
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto sm:ml-0">
            <a
              href={AGENCY_INFO.socials[0].url}
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-SecondaryColor-0 hover:text-PrimaryColor-0 transition-colors"
            >
              <FaXTwitter size={12} />
            </a>
            <a
              href={AGENCY_INFO.socials[1].url}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-SecondaryColor-0 hover:text-PrimaryColor-0 transition-colors"
            >
              <FaFacebookF size={12} />
            </a>
            <a
              href={AGENCY_INFO.socials[2].url}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-SecondaryColor-0 hover:text-PrimaryColor-0 transition-colors"
            >
              <FaInstagram size={12} />
            </a>
            <a
              href={AGENCY_INFO.socials[3].url}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hidden sm:flex w-6 h-6 rounded-full items-center justify-center hover:bg-SecondaryColor-0 hover:text-PrimaryColor-0 transition-colors"
            >
              <FaLinkedinIn size={12} />
            </a>
          </div>
        </div>
      </div>

      {/* Section 2: Clean White Navigation Bar */}
      <nav
        className={`bg-white border-b border-SecondaryColor-0/10 transition-all duration-300 ${
          isSticky ? "is-sticky" : ""
        }`}
      >
        <div className="Container">
          <div className="flex items-center justify-between h-[72px] lg:h-[82px] gap-4">
            {/* Agency Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <img
                src={Logo}
                alt="Cleeny Cleaning Agency"
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </Link>

            {/* Desktop Nav Links */}
            <ul className="hidden lg:flex items-center gap-1 xl:gap-2 font-Poppins text-[14px] font-medium">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `px-3.5 py-2 rounded-lg transition-all duration-200 whitespace-nowrap ${
                        isActive &&
                        (item.label !== "Locations" ||
                          location.pathname === "/contact")
                          ? "bg-PrimaryColor-0 text-SecondaryColor-0 font-semibold"
                          : "text-SecondaryColor-0 hover:bg-BodyBg-0 hover:text-SecondaryColor-0"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href={AGENCY_INFO.phoneHref}
                className="hidden xl:flex items-center gap-2 text-sm font-Poppins font-semibold text-SecondaryColor-0 hover:opacity-75 transition-opacity mr-1"
              >
                <span className="w-8 h-8 rounded-full bg-BodyBg-0 flex items-center justify-center text-SecondaryColor-0">
                  <IoMdCall size={15} />
                </span>
                <span>{AGENCY_INFO.phone}</span>
              </a>
              <Link
                to="/appointment"
                className="px-4 py-2.5 rounded-lg bg-SecondaryColor-0 text-white text-[13px] font-Poppins font-semibold hover:bg-HoverColor-0 transition-colors whitespace-nowrap"
              >
                Book a Service
              </Link>
              <button
                type="button"
                onClick={() => {
                  setAuthNotice("");
                  setAuthModalOpen(true);
                }}
                className="px-4 py-2.5 rounded-lg bg-PrimaryColor-0 text-SecondaryColor-0 text-[13px] font-Poppins font-semibold hover:bg-LightGreen-0 transition-colors whitespace-nowrap"
              >
                Sign In / Sign Up
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden items-center gap-2.5">
              <a
                href={AGENCY_INFO.phoneHref}
                aria-label="Call Cleeny"
                className="w-9 h-9 rounded-lg bg-BodyBg-0 flex items-center justify-center text-SecondaryColor-0"
              >
                <IoMdCall size={18} />
              </a>
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                className="w-10 h-10 rounded-lg border border-SecondaryColor-0/15 flex items-center justify-center text-SecondaryColor-0 focus:outline-none"
              >
                {isOpen ? <IoMdClose size={22} /> : <FaBars size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {isOpen && (
            <div className="lg:hidden pb-5 pt-2 border-t border-SecondaryColor-0/10 space-y-3">
              <ul className="flex flex-col gap-1 font-Poppins text-sm font-medium">
                {NAV_LINKS.map((item) => (
                  <li key={item.label}>
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) =>
                        `block px-3.5 py-2.5 rounded-lg transition-colors ${
                          isActive
                            ? "bg-PrimaryColor-0 text-SecondaryColor-0 font-semibold"
                            : "text-SecondaryColor-0 hover:bg-BodyBg-0"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-SecondaryColor-0/10 flex flex-col sm:flex-row gap-2.5">
                <Link
                  to="/appointment"
                  className="flex-1 text-center px-4 py-2.5 rounded-lg bg-SecondaryColor-0 text-white text-sm font-Poppins font-semibold"
                >
                  Book a Service
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setAuthNotice("");
                    setAuthModalOpen(true);
                  }}
                  className="flex-1 text-center px-4 py-2.5 rounded-lg bg-PrimaryColor-0 text-SecondaryColor-0 text-sm font-Poppins font-semibold"
                >
                  Sign In / Sign Up
                </button>
              </div>
              <div className="text-xs text-TextColor-0 font-Poppins flex flex-wrap items-center justify-between gap-2 pt-1">
                <span>{AGENCY_INFO.location}</span>
                <a
                  href={AGENCY_INFO.phoneHref}
                  className="font-semibold text-SecondaryColor-0"
                >
                  {AGENCY_INFO.phone}
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Sign In / Sign Up Modal */}
      {authModalOpen && (
        <div
          className="fixed inset-0 z-[999999] bg-SecondaryColor-0/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-7 relative">
            <button
              type="button"
              onClick={() => setAuthModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-BodyBg-0 flex items-center justify-center text-SecondaryColor-0 hover:bg-PrimaryColor-0 transition-colors"
            >
              <IoMdClose size={18} />
            </button>

            <div className="flex gap-2 p-1 bg-BodyBg-0 rounded-xl mb-5 w-fit">
              <button
                type="button"
                onClick={() => {
                  setAuthTab("signin");
                  setAuthNotice("");
                }}
                className={`px-4 py-1.5 rounded-lg text-sm font-Poppins font-semibold transition-colors ${
                  authTab === "signin"
                    ? "bg-PrimaryColor-0 text-SecondaryColor-0"
                    : "text-TextColor-0"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab("signup");
                  setAuthNotice("");
                }}
                className={`px-4 py-1.5 rounded-lg text-sm font-Poppins font-semibold transition-colors ${
                  authTab === "signup"
                    ? "bg-PrimaryColor-0 text-SecondaryColor-0"
                    : "text-TextColor-0"
                }`}
              >
                Sign Up
              </button>
            </div>

            <h3
              id="auth-modal-title"
              className="font-Inter font-bold text-xl text-SecondaryColor-0 mb-1"
            >
              {authTab === "signin"
                ? "Welcome Back to Cleeny"
                : "Create Your Cleeny Account"}
            </h3>
            <p className="font-Poppins text-xs text-TextColor-0 mb-4">
              {authTab === "signin"
                ? "Access your recurring cleaning schedule and invoices."
                : "Save your property details for faster bookings."}
            </p>

            {authNotice && (
              <div className="mb-4 p-3 rounded-xl bg-LightGreen-0/40 border border-PrimaryColor-0 text-SecondaryColor-0 text-xs font-Poppins">
                {authNotice}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authTab === "signup" && (
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  className="w-full px-4 py-2.5 rounded-xl border border-SecondaryColor-0/15 text-sm font-Poppins text-SecondaryColor-0 focus:outline-none focus:border-SecondaryColor-0"
                />
              )}
              <input
                type="email"
                required
                placeholder="Email Address"
                className="w-full px-4 py-2.5 rounded-xl border border-SecondaryColor-0/15 text-sm font-Poppins text-SecondaryColor-0 focus:outline-none focus:border-SecondaryColor-0"
              />
              <input
                type="password"
                required
                placeholder="Password"
                className="w-full px-4 py-2.5 rounded-xl border border-SecondaryColor-0/15 text-sm font-Poppins text-SecondaryColor-0 focus:outline-none focus:border-SecondaryColor-0"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-SecondaryColor-0 text-white font-Poppins font-semibold text-sm hover:bg-HoverColor-0 transition-colors"
              >
                {authTab === "signin" ? "Sign In" : "Create Account"}
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
