import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaChevronRight,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import { FiPhoneCall } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import { AGENCY_INFO, SERVICES_DATA } from "../../data/cleaningData";
import footerLogo from "/images/footer-logo.png";

const Footer = () => {
  const [subEmail, setSubEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!subEmail.trim()) return;
    setSubscribed(true);
    setSubEmail("");
  };

  return (
    <footer className="bg-SecondaryColor-0 text-white relative z-10 pt-16 pb-8">
      <div className="Container">
        {/* Top CTA / Newsletter Banner */}
        <div className="bg-PrimaryColor-0 text-SecondaryColor-0 rounded-2xl p-6 sm:p-10 mb-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-SecondaryColor-0 text-PrimaryColor-0 text-xs font-Poppins font-semibold mb-2">
              {AGENCY_INFO.hours}
            </span>
            <h3 className="font-Inter font-bold text-2xl sm:text-3xl text-SecondaryColor-0">
              Ready for a Spotless Home?
            </h3>
            <p className="font-Poppins text-sm text-SecondaryColor-0/80 mt-1">
              Subscribe for seasonal cleaning tips & exclusive recurring discounts.
            </p>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[380px]">
            {subscribed ? (
              <div className="bg-SecondaryColor-0 text-PrimaryColor-0 px-5 py-3.5 rounded-xl font-Poppins text-sm font-medium">
                Thanks! Your email preference has been noted locally.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 h-12 rounded-xl bg-white text-SecondaryColor-0 placeholder:text-TextColor-0 px-4 text-sm font-Poppins focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-12 px-6 rounded-xl bg-SecondaryColor-0 text-white font-Poppins font-semibold text-sm hover:bg-HoverColor-0 transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <Link to="/" className="inline-block mb-5">
              <img src={footerLogo} alt="Cleeny" className="h-10 w-auto" />
            </Link>
            <p className="font-Poppins text-sm text-white/75 leading-relaxed mb-6">
              Trusted residential and commercial cleaning agency delivering
              eco-friendly, detail-oriented care across every room.
            </p>
            <div className="flex gap-2.5">
              <a
                href={AGENCY_INFO.socials[0].url}
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-PrimaryColor-0 hover:text-SecondaryColor-0 hover:border-PrimaryColor-0 transition-colors"
              >
                <FaXTwitter size={14} />
              </a>
              <a
                href={AGENCY_INFO.socials[1].url}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-PrimaryColor-0 hover:text-SecondaryColor-0 hover:border-PrimaryColor-0 transition-colors"
              >
                <FaFacebookF size={14} />
              </a>
              <a
                href={AGENCY_INFO.socials[2].url}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-PrimaryColor-0 hover:text-SecondaryColor-0 hover:border-PrimaryColor-0 transition-colors"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href={AGENCY_INFO.socials[3].url}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-PrimaryColor-0 hover:text-SecondaryColor-0 hover:border-PrimaryColor-0 transition-colors"
              >
                <FaLinkedinIn size={14} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-Inter text-lg font-semibold text-white mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3 font-Poppins text-sm text-white/75">
              <li>
                <Link
                  to="/"
                  className="flex items-center gap-2 hover:text-PrimaryColor-0 transition-colors"
                >
                  <FaChevronRight size={10} className="text-PrimaryColor-0" />
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="flex items-center gap-2 hover:text-PrimaryColor-0 transition-colors"
                >
                  <FaChevronRight size={10} className="text-PrimaryColor-0" />
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/service"
                  className="flex items-center gap-2 hover:text-PrimaryColor-0 transition-colors"
                >
                  <FaChevronRight size={10} className="text-PrimaryColor-0" />
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/project"
                  className="flex items-center gap-2 hover:text-PrimaryColor-0 transition-colors"
                >
                  <FaChevronRight size={10} className="text-PrimaryColor-0" />
                  Our Work
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="flex items-center gap-2 hover:text-PrimaryColor-0 transition-colors"
                >
                  <FaChevronRight size={10} className="text-PrimaryColor-0" />
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-Inter text-lg font-semibold text-white mb-5">
              Popular Services
            </h4>
            <ul className="space-y-3 font-Poppins text-sm text-white/75">
              {SERVICES_DATA.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="flex items-center gap-2 hover:text-PrimaryColor-0 transition-colors"
                  >
                    <FaChevronRight size={10} className="text-PrimaryColor-0" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-Inter text-lg font-semibold text-white mb-5">
              Contact Info
            </h4>
            <div className="space-y-4 font-Poppins text-sm">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-PrimaryColor-0 shrink-0">
                  <IoLocationOutline size={18} />
                </div>
                <div>
                  <p className="text-white font-medium">Location</p>
                  <p className="text-white/70 text-xs mt-0.5">
                    {AGENCY_INFO.location}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-PrimaryColor-0 shrink-0">
                  <FiPhoneCall size={16} />
                </div>
                <div>
                  <p className="text-white font-medium">Phone</p>
                  <a
                    href={AGENCY_INFO.phoneHref}
                    className="text-white/70 text-xs mt-0.5 hover:text-PrimaryColor-0 transition-colors"
                  >
                    {AGENCY_INFO.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-PrimaryColor-0 shrink-0">
                  <HiOutlineMail size={18} />
                </div>
                <div>
                  <p className="text-white font-medium">Email</p>
                  <a
                    href={`mailto:${AGENCY_INFO.email}`}
                    className="text-white/70 text-xs mt-0.5 hover:text-PrimaryColor-0 transition-colors"
                  >
                    {AGENCY_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-Poppins text-white/60">
          <p>
            © {new Date().getFullYear()} {AGENCY_INFO.name} Cleaning Agency. All
            rights reserved.
          </p>
          <p>Fully Insured & Bonded Residential Cleaning Specialists</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
