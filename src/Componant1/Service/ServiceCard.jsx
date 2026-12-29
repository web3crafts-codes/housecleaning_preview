import { Link } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";

const ServiceCard = ({ service }) => {
  return (
    <article className="group bg-[#1E2E2B] border border-white/10 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-PrimaryColor-0/50 shadow-lg">
      <div className="relative h-56 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {service.startingPrice && (
          <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-PrimaryColor-0 text-SecondaryColor-0 font-Poppins text-xs font-bold shadow">
            From {service.startingPrice}
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-Inter font-bold text-xl text-white mb-2 group-hover:text-PrimaryColor-0 transition-colors">
          {service.title}
        </h3>
        <p className="font-Poppins text-sm text-white/75 leading-relaxed mb-5 flex-1">
          {service.shortDescription}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <span className="font-Poppins text-xs text-white/60">
            {service.duration}
          </span>
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-PrimaryColor-0 text-SecondaryColor-0 font-Poppins text-xs font-semibold hover:bg-LightGreen-0 transition-colors"
          >
            <span>View Details</span>
            <FaArrowRightLong size={12} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ServiceCard;
