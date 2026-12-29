import { Link } from "react-router-dom";
import CountUp from "react-countup";
import { FaArrowRightLong, FaCircleCheck } from "react-icons/fa6";
import { ABOUT_DATA } from "../../data/cleaningData";

const About = () => {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="Container">
        {/* Top Split: Intro + Image & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-lg bg-BodyBg-0">
              <img
                src={ABOUT_DATA.mainImage}
                alt="Cleeny residential cleaning team"
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-SecondaryColor-0/95 text-white rounded-2xl p-4 sm:p-5 backdrop-blur-sm border border-white/10">
                <p className="font-Inter font-bold text-2xl sm:text-3xl text-PrimaryColor-0">
                  {ABOUT_DATA.stats[2].value}
                  {ABOUT_DATA.stats[2].suffix} Years
                </p>
                <p className="font-Poppins text-xs text-white/80 mt-0.5">
                  Delivering 5-star residential & commercial care
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-LightGreen-0 text-SecondaryColor-0 font-Poppins text-xs font-semibold mb-3">
              {ABOUT_DATA.badge}
            </span>
            <h2 className="font-Inter font-bold text-3xl sm:text-4xl text-SecondaryColor-0 leading-tight mb-4">
              {ABOUT_DATA.heading}
            </h2>
            <p className="font-Poppins text-sm sm:text-base text-TextColor-0 leading-relaxed mb-4">
              {ABOUT_DATA.intro}
            </p>
            <p className="font-Poppins text-sm text-SecondaryColor-0 font-medium bg-BodyBg-0 border-l-4 border-PrimaryColor-0 px-4 py-3 rounded-r-xl mb-6">
              {ABOUT_DATA.mission}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
              {ABOUT_DATA.values.map((val) => (
                <li
                  key={val}
                  className="flex items-start gap-2.5 font-Poppins text-sm text-SecondaryColor-0"
                >
                  <FaCircleCheck className="text-SecondaryColor-0 bg-PrimaryColor-0 rounded-full shrink-0 mt-0.5" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>

            <Link to="/about" className="primary-btn inline-flex">
              <span>More About Our Agency</span>
              <FaArrowRightLong size={16} />
            </Link>
          </div>
        </div>

        {/* Statistics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {ABOUT_DATA.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-SecondaryColor-0 text-white rounded-2xl p-6 text-center shadow-sm"
            >
              <div className="font-Inter font-extrabold text-3xl sm:text-4xl text-PrimaryColor-0">
                <CountUp
                  end={stat.value}
                  duration={2}
                  enableScrollSpy
                  scrollSpyOnce
                />
                {stat.suffix}
              </div>
              <p className="font-Poppins text-xs sm:text-sm text-white/80 mt-1.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* 3-Step Cleaning Process + Team */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 bg-BodyBg-0 rounded-2xl p-6 sm:p-8 border border-SecondaryColor-0/10">
            <h3 className="font-Inter font-bold text-2xl text-SecondaryColor-0 mb-6">
              Our 3-Step Cleaning Process
            </h3>
            <div className="space-y-5">
              {ABOUT_DATA.process.map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <span className="w-11 h-11 rounded-xl bg-PrimaryColor-0 text-SecondaryColor-0 font-Inter font-bold text-sm flex items-center justify-center shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="font-Inter font-bold text-lg text-SecondaryColor-0">
                      {item.title}
                    </h4>
                    <p className="font-Poppins text-sm text-TextColor-0 mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-Inter font-bold text-2xl text-SecondaryColor-0">
                Meet Our Cleaning Specialists
              </h3>
              <Link
                to="/team_inner"
                className="font-Poppins text-xs font-semibold text-SecondaryColor-0 underline underline-offset-4 hover:opacity-75"
              >
                Full Team
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ABOUT_DATA.teamImages.map((member) => (
                <div
                  key={member.name}
                  className="bg-BodyBg-0 rounded-2xl overflow-hidden border border-SecondaryColor-0/10 group"
                >
                  <div className="h-44 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3.5">
                    <h4 className="font-Inter font-bold text-sm text-SecondaryColor-0">
                      {member.name}
                    </h4>
                    <p className="font-Poppins text-xs text-TextColor-0 mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
