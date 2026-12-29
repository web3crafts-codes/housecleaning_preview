import {
  FaAward,
  FaLeaf,
  FaShieldAlt,
  FaTags,
  FaUserCheck,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import { WHY_CHOOSE_US } from "../../data/cleaningData";

const ICON_MAP = {
  shield: FaShieldAlt,
  userCheck: FaUserCheck,
  award: FaAward,
  leaf: FaLeaf,
  tag: FaTags,
  sparkles: HiSparkles,
};

const WhyChooseUs = () => {
  return (
    <section className="bg-BodyBg-0 py-20 sm:py-24">
      <div className="Container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-LightGreen-0 text-SecondaryColor-0 font-Poppins text-xs font-semibold mb-3">
            Why Choose Cleeny
          </span>
          <h2 className="font-Inter font-bold text-3xl sm:text-4xl text-SecondaryColor-0">
            Trusted by Families & Businesses Alike
          </h2>
          <p className="font-Poppins text-sm sm:text-base text-TextColor-0 mt-3">
            Every detail is backed by vetted professionals, eco-conscious
            supplies, and clear upfront pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = ICON_MAP[item.iconKey] || FaShieldAlt;
            return (
              <div
                key={item.id}
                className="group bg-white rounded-2xl p-7 border border-SecondaryColor-0/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${item.accentBg} ${item.accentText} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="font-Inter font-bold text-xl text-SecondaryColor-0 mb-2">
                  {item.title}
                </h3>
                <p className="font-Poppins text-sm text-TextColor-0 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
