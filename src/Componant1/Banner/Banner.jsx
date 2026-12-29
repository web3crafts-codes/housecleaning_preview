import { useState } from "react";
import { FaCheckCircle, FaShieldAlt, FaStar, FaLeaf } from "react-icons/fa";
import {
  AGENCY_INFO,
  PROPERTY_TYPES,
  QUOTE_SERVICE_OPTIONS,
} from "../../data/cleaningData";

const INITIAL_FORM = {
  fullName: "",
  phone: "",
  email: "",
  location: "",
  propertyType: "",
  preferredDate: "",
  services: [],
  requirements: "",
};

const Banner = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedQuote, setSubmittedQuote] = useState(null);

  const toggleService = (service) => {
    setFormData((prev) => {
      const exists = prev.services.includes(service);
      const updated = exists
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service];
      return { ...prev, services: updated };
    });
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: "" }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const digits = formData.phone.replace(/\D/g, "");
    if (!formData.phone.trim() || digits.length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailPattern.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.location.trim()) {
      nextErrors.location = "Please enter your city or postal code.";
    }
    if (!formData.propertyType) {
      nextErrors.propertyType = "Please select a property type.";
    }
    if (formData.services.length === 0) {
      nextErrors.services = "Select at least one cleaning service.";
    }
    if (!formData.preferredDate) {
      nextErrors.preferredDate = "Please choose a preferred date.";
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const quoteRecord = {
      id: `CLN-${Date.now().toString().slice(-6)}`,
      ...formData,
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem("cleeny_quote_requests") || "[]"
      );
      localStorage.setItem(
        "cleeny_quote_requests",
        JSON.stringify([quoteRecord, ...existing])
      );
    } catch {
      // Ignore storage errors in restricted environments
    }

    setSubmittedQuote(quoteRecord);
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section className="relative bg-SecondaryColor-0 overflow-hidden">
      {/* Background Image + Readable Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-bg.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-SecondaryColor-0/90 via-SecondaryColor-0/75 to-SecondaryColor-0/55" />

      <div className="Container relative z-10 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
          {/* Left Side: Hero Content */}
          <div className="lg:col-span-6 text-white">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-PrimaryColor-0 text-SecondaryColor-0 text-xs sm:text-sm font-Poppins font-semibold mb-5">
              <FaStar className="text-SecondaryColor-0" />
              Professional Home Cleaning
            </span>

            <h1 className="font-Inter font-extrabold text-[32px] leading-[1.15] sm:text-[46px] lg:text-[52px] xl:text-[56px] text-white mb-5">
              Trusted Residential Cleaning Services
            </h1>

            <p className="font-Poppins text-white/85 text-sm sm:text-base leading-relaxed max-w-xl mb-7">
              Enjoy a spotless, healthier home with our vetted, background-checked
              cleaning specialists. Transparent pricing, eco-friendly products, and
              flexible scheduling tailored to your routine.
            </p>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl">
              <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-3.5 py-2.5">
                <FaShieldAlt className="text-PrimaryColor-0 shrink-0" size={18} />
                <span className="font-Poppins text-xs font-medium text-white">
                  Insured & Bonded
                </span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-3.5 py-2.5">
                <FaLeaf className="text-PrimaryColor-0 shrink-0" size={18} />
                <span className="font-Poppins text-xs font-medium text-white">
                  Eco-Safe Supplies
                </span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-3.5 py-2.5">
                <FaStar className="text-PrimaryColor-0 shrink-0" size={18} />
                <span className="font-Poppins text-xs font-medium text-white">
                  4.9/5 Client Rating
                </span>
              </div>
            </div>
          </div>

          {/* Right / Top-Middle Prominent White Quotation Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl shadow-2xl p-5 sm:p-7 border border-SecondaryColor-0/10">
              {submittedQuote ? (
                <div className="py-4 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-LightGreen-0 text-SecondaryColor-0 flex items-center justify-center mx-auto">
                    <FaCheckCircle size={28} />
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-BodyBg-0 text-SecondaryColor-0 font-Poppins text-xs font-semibold mb-2">
                      Request #{submittedQuote.id}
                    </span>
                    <h2 className="font-Inter font-bold text-2xl text-SecondaryColor-0">
                      Quote Request Saved
                    </h2>
                    <p className="font-Poppins text-sm text-TextColor-0 mt-1.5">
                      Thank you,{" "}
                      <span className="font-semibold text-SecondaryColor-0">
                        {submittedQuote.fullName}
                      </span>
                      . Your quote request for{" "}
                      <span className="font-semibold text-SecondaryColor-0">
                        {submittedQuote.services.join(", ")}
                      </span>{" "}
                      on{" "}
                      <span className="font-semibold text-SecondaryColor-0">
                        {submittedQuote.preferredDate}
                      </span>{" "}
                      has been recorded in this browser preview.
                    </p>
                    <p className="font-Poppins text-xs text-TextColor-0 mt-2 bg-BodyBg-0 rounded-xl p-3">
                      Note: No backend server is connected yet. To send this
                      request directly to our team right now, email{" "}
                      <a
                        href={`mailto:${AGENCY_INFO.email}?subject=Quote%20Request%20${submittedQuote.id}`}
                        className="underline font-semibold text-SecondaryColor-0"
                      >
                        {AGENCY_INFO.email}
                      </a>{" "}
                      or call{" "}
                      <a
                        href={AGENCY_INFO.phoneHref}
                        className="underline font-semibold text-SecondaryColor-0"
                      >
                        {AGENCY_INFO.phone}
                      </a>
                      .
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedQuote(null)}
                    className="px-6 py-2.5 rounded-xl bg-SecondaryColor-0 text-white font-Poppins text-sm font-semibold hover:bg-HoverColor-0 transition-colors"
                  >
                    Submit Another Quote
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div>
                      <h2 className="font-Inter font-bold text-xl sm:text-2xl text-SecondaryColor-0">
                        Get a Free Quote
                      </h2>
                      <p className="font-Poppins text-xs text-TextColor-0 mt-0.5">
                        Fast, no-obligation estimate for your home or office.
                      </p>
                    </div>
                    <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-LightGreen-0 text-SecondaryColor-0 text-[11px] font-Poppins font-semibold">
                      Free Estimate
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Full Name *"
                          aria-label="Full Name"
                          className={`w-full h-11 px-3.5 rounded-xl border text-sm font-Poppins text-SecondaryColor-0 placeholder:text-TextColor-0 focus:outline-none transition-colors ${
                            errors.fullName
                              ? "border-red-500 bg-red-50/40"
                              : "border-SecondaryColor-0/15 focus:border-SecondaryColor-0"
                          }`}
                        />
                        {errors.fullName && (
                          <p className="text-[11px] text-red-600 font-Poppins mt-1">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Phone Number *"
                          aria-label="Phone Number"
                          className={`w-full h-11 px-3.5 rounded-xl border text-sm font-Poppins text-SecondaryColor-0 placeholder:text-TextColor-0 focus:outline-none transition-colors ${
                            errors.phone
                              ? "border-red-500 bg-red-50/40"
                              : "border-SecondaryColor-0/15 focus:border-SecondaryColor-0"
                          }`}
                        />
                        {errors.phone && (
                          <p className="text-[11px] text-red-600 font-Poppins mt-1">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Email Address *"
                          aria-label="Email Address"
                          className={`w-full h-11 px-3.5 rounded-xl border text-sm font-Poppins text-SecondaryColor-0 placeholder:text-TextColor-0 focus:outline-none transition-colors ${
                            errors.email
                              ? "border-red-500 bg-red-50/40"
                              : "border-SecondaryColor-0/15 focus:border-SecondaryColor-0"
                          }`}
                        />
                        {errors.email && (
                          <p className="text-[11px] text-red-600 font-Poppins mt-1">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <input
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          placeholder="Location / Postal Code *"
                          aria-label="Service Location or Postal Code"
                          className={`w-full h-11 px-3.5 rounded-xl border text-sm font-Poppins text-SecondaryColor-0 placeholder:text-TextColor-0 focus:outline-none transition-colors ${
                            errors.location
                              ? "border-red-500 bg-red-50/40"
                              : "border-SecondaryColor-0/15 focus:border-SecondaryColor-0"
                          }`}
                        />
                        {errors.location && (
                          <p className="text-[11px] text-red-600 font-Poppins mt-1">
                            {errors.location}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <select
                          name="propertyType"
                          value={formData.propertyType}
                          onChange={handleChange}
                          aria-label="Property Type"
                          className={`w-full h-11 px-3.5 rounded-xl border text-sm font-Poppins bg-white focus:outline-none transition-colors ${
                            formData.propertyType
                              ? "text-SecondaryColor-0"
                              : "text-TextColor-0"
                          } ${
                            errors.propertyType
                              ? "border-red-500 bg-red-50/40"
                              : "border-SecondaryColor-0/15 focus:border-SecondaryColor-0"
                          }`}
                        >
                          <option value="">Property Type *</option>
                          {PROPERTY_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.propertyType && (
                          <p className="text-[11px] text-red-600 font-Poppins mt-1">
                            {errors.propertyType}
                          </p>
                        )}
                      </div>

                      <div>
                        <input
                          type="date"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleChange}
                          min={new Date().toISOString().split("T")[0]}
                          aria-label="Preferred Date"
                          className={`w-full h-11 px-3.5 rounded-xl border text-sm font-Poppins text-SecondaryColor-0 focus:outline-none transition-colors ${
                            errors.preferredDate
                              ? "border-red-500 bg-red-50/40"
                              : "border-SecondaryColor-0/15 focus:border-SecondaryColor-0"
                          }`}
                        />
                        {errors.preferredDate && (
                          <p className="text-[11px] text-red-600 font-Poppins mt-1">
                            {errors.preferredDate}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Service Options Multi-Select */}
                    <div>
                      <p className="font-Poppins text-xs font-semibold text-SecondaryColor-0 mb-2">
                        Service Options * (select one or more)
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                        {QUOTE_SERVICE_OPTIONS.map((service) => {
                          const checked = formData.services.includes(service);
                          return (
                            <label
                              key={service}
                              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs font-Poppins cursor-pointer transition-colors ${
                                checked
                                  ? "bg-LightGreen-0/50 border-SecondaryColor-0/40 text-SecondaryColor-0 font-medium"
                                  : "border-SecondaryColor-0/10 text-TextColor-0 hover:bg-BodyBg-0"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleService(service)}
                                className="accent-[#172321] w-3.5 h-3.5 rounded cursor-pointer"
                              />
                              <span className="truncate">{service}</span>
                            </label>
                          );
                        })}
                      </div>
                      {errors.services && (
                        <p className="text-[11px] text-red-600 font-Poppins mt-1">
                          {errors.services}
                        </p>
                      )}
                    </div>

                    <div>
                      <textarea
                        name="requirements"
                        value={formData.requirements}
                        onChange={handleChange}
                        rows={2}
                        placeholder="Additional requirements (e.g., number of bedrooms, pets, parking)..."
                        aria-label="Additional Requirements"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-SecondaryColor-0/15 text-sm font-Poppins text-SecondaryColor-0 placeholder:text-TextColor-0 focus:outline-none focus:border-SecondaryColor-0 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full h-12 rounded-xl bg-SecondaryColor-0 text-white font-Poppins font-semibold text-sm hover:bg-PrimaryColor-0 hover:text-SecondaryColor-0 transition-all duration-300 shadow-md"
                    >
                      Get a Free Quote
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
