import { HiSparkles } from "react-icons/hi2";
import { PROMO_TICKER_ITEMS } from "../../data/cleaningData";

const PromoTicker = () => {
  const repeatedItems = [...PROMO_TICKER_ITEMS, ...PROMO_TICKER_ITEMS];

  return (
    <div className="bg-PrimaryColor-0 text-SecondaryColor-0 py-3 border-y border-SecondaryColor-0/15 overflow-hidden select-none">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {repeatedItems.map((message, index) => (
          <div
            key={`${message}-${index}`}
            className="flex items-center gap-4 px-6 whitespace-nowrap font-Poppins font-semibold text-xs sm:text-sm"
          >
            <HiSparkles className="text-SecondaryColor-0 shrink-0" size={16} />
            <span>{message}</span>
            <span className="w-8 h-[1.5px] bg-SecondaryColor-0/30 inline-block ml-2" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromoTicker;
