import { Link } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import { SERVICES_DATA } from "../../data/cleaningData";
import ServiceCard from "./ServiceCard";

const ServiceMain = () => {
  return (
    <div className="Container">
      {/* Header Row matching reference screenshot */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-PrimaryColor-0 font-Poppins text-xs font-medium mb-3">
            Your home, our priority
          </span>
          <h2 className="font-Inter font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight text-white">
            Our Professional <br className="hidden sm:block" /> Cleaning Services
          </h2>
        </div>

        <div className="max-w-md">
          <p className="font-Poppins text-sm text-white/75 leading-relaxed mb-3">
            Explore our reliable cleaning services designed to keep your home,
            kitchen, and workspace spotless all year round.
          </p>
          <Link
            to="/service"
            className="inline-flex items-center gap-2 font-Poppins text-sm font-semibold text-PrimaryColor-0 hover:text-LightGreen-0 underline underline-offset-4 transition-colors"
          >
            <span>View all services</span>
            <FaArrowRightLong size={14} />
          </Link>
        </div>
      </div>

      {/* Responsive Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES_DATA.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default ServiceMain;
