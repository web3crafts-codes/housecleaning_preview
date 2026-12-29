import { useState } from "react";
import { Link } from "react-router-dom";
import ReactCompareImage from "react-compare-image";
import {
  FaArrowRightLong,
  FaCalendarCheck,
  FaLocationDot,
  FaQuoteLeft,
} from "react-icons/fa6";
import { PORTFOLIO_PROJECTS } from "../../data/cleaningData";

const Portfolio = () => {
  const [selectedId, setSelectedId] = useState(PORTFOLIO_PROJECTS[0].id);
  const activeProject =
    PORTFOLIO_PROJECTS.find((p) => p.id === selectedId) || PORTFOLIO_PROJECTS[0];

  return (
    <section id="portfolio" className="bg-BodyBg-0 py-20 sm:py-24">
      <div className="Container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-LightGreen-0 text-SecondaryColor-0 font-Poppins text-xs font-semibold mb-3">
              Our Previous Work
            </span>
            <h2 className="font-Inter font-bold text-3xl sm:text-4xl text-SecondaryColor-0">
              Real Before & After Results
            </h2>
            <p className="font-Poppins text-sm sm:text-base text-TextColor-0 mt-2 max-w-xl">
              Drag the slider to compare before and after photos from completed
              residential and move-out cleaning projects.
            </p>
          </div>
          <Link to="/project" className="primary-btn2 w-fit">
            <span>View All Projects</span>
            <FaArrowRightLong size={16} />
          </Link>
        </div>

        {/* Interactive Before & After Comparison Spotlight */}
        <div className="bg-white rounded-2xl border border-SecondaryColor-0/10 shadow-md p-5 sm:p-8 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-SecondaryColor-0/10">
                <ReactCompareImage
                  leftImage={activeProject.beforeImage}
                  rightImage={activeProject.afterImage}
                  leftImageLabel="Before"
                  rightImageLabel="After"
                  sliderLineColor="#B9F45A"
                  sliderLineWidth={3}
                  handleSize={38}
                />
              </div>
              <p className="font-Poppins text-xs text-TextColor-0 mt-2.5 text-center">
                Slide left or right to inspect the transformation
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-PrimaryColor-0 text-SecondaryColor-0 font-Poppins text-xs font-semibold">
                  {activeProject.serviceType}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-BodyBg-0 text-SecondaryColor-0 font-Poppins text-xs">
                  <FaCalendarCheck size={12} />
                  {activeProject.completionDate}
                </span>
              </div>

              <h3 className="font-Inter font-bold text-2xl sm:text-3xl text-SecondaryColor-0">
                {activeProject.title}
              </h3>

              <p className="inline-flex items-center gap-1.5 font-Poppins text-xs font-medium text-TextColor-0">
                <FaLocationDot className="text-SecondaryColor-0" />
                {activeProject.location}
              </p>

              <p className="font-Poppins text-sm text-TextColor-0 leading-relaxed">
                {activeProject.description}
              </p>

              {activeProject.testimonial && (
                <blockquote className="bg-BodyBg-0 rounded-xl p-4 border-l-4 border-PrimaryColor-0">
                  <FaQuoteLeft
                    className="text-SecondaryColor-0/40 mb-1.5"
                    size={16}
                  />
                  <p className="font-Poppins text-xs sm:text-sm italic text-SecondaryColor-0">
                    “{activeProject.testimonial}”
                  </p>
                  <footer className="font-Poppins text-xs font-semibold text-TextColor-0 mt-1.5">
                    — {activeProject.clientName}
                  </footer>
                </blockquote>
              )}
            </div>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PORTFOLIO_PROJECTS.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedId(project.id)}
                className={`text-left bg-white rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col ${
                  isSelected
                    ? "border-SecondaryColor-0 ring-2 ring-PrimaryColor-0 shadow-lg"
                    : "border-SecondaryColor-0/10 hover:shadow-md hover:-translate-y-0.5"
                }`}
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={project.afterImage}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-SecondaryColor-0 text-PrimaryColor-0 font-Poppins text-[11px] font-semibold">
                    {project.serviceType}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h4 className="font-Inter font-bold text-lg text-SecondaryColor-0 mb-1">
                    {project.title}
                  </h4>
                  <p className="font-Poppins text-xs text-TextColor-0 flex items-center gap-1.5 mb-2">
                    <FaLocationDot />
                    <span>{project.location}</span>
                    <span>•</span>
                    <span>{project.completionDate}</span>
                  </p>
                  <p className="font-Poppins text-xs text-TextColor-0 line-clamp-2 flex-1">
                    {project.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 font-Poppins text-xs font-semibold text-SecondaryColor-0">
                    {isSelected ? "Currently Comparing Above" : "Compare Before & After"}
                    <FaArrowRightLong size={11} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
