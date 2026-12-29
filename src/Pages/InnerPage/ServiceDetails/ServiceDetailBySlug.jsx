import { Link, useParams } from "react-router-dom";
import { FaArrowLeftLong, FaCircleCheck } from "react-icons/fa6";
import { SERVICES_DATA } from "../../../data/cleaningData";

const ServiceDetailBySlug = () => {
  const { slug } = useParams();
  const service =
    SERVICES_DATA.find((item) => item.slug === slug) || SERVICES_DATA[0];

  return (
    <section className="bg-BodyBg-0 py-16 sm:py-20">
      <div className="Container">
        <Link
          to="/service"
          className="inline-flex items-center gap-2 font-Poppins text-sm font-semibold text-SecondaryColor-0 hover:opacity-75 mb-6"
        >
          <FaArrowLeftLong size={14} />
          <span>Back to All Services</span>
        </Link>

        <div className="bg-white rounded-2xl border border-SecondaryColor-0/10 shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 h-72 lg:h-auto">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                {service.startingPrice && (
                  <span className="px-3.5 py-1 rounded-full bg-PrimaryColor-0 text-SecondaryColor-0 font-Poppins text-xs font-bold">
                    Starting at {service.startingPrice}
                  </span>
                )}
                <span className="px-3.5 py-1 rounded-full bg-BodyBg-0 text-SecondaryColor-0 font-Poppins text-xs font-medium">
                  Estimated Duration: {service.duration}
                </span>
              </div>

              <h1 className="font-Inter font-bold text-3xl sm:text-4xl text-SecondaryColor-0 mb-4">
                {service.title}
              </h1>

              <p className="font-Poppins text-sm sm:text-base text-TextColor-0 leading-relaxed mb-6">
                {service.fullDescription}
              </p>

              <h2 className="font-Inter font-bold text-lg text-SecondaryColor-0 mb-3">
                What’s Included
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-Poppins text-sm text-SecondaryColor-0"
                  >
                    <FaCircleCheck className="text-SecondaryColor-0 bg-PrimaryColor-0 rounded-full shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-5 border-t border-SecondaryColor-0/10">
              <Link to="/" className="primary-btn">
                <span>Request a Free Quote</span>
              </Link>
              <Link to="/appointment" className="primary-btn2">
                <span>Book This Service</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetailBySlug;
