import LotteryTile from "./LotteryTile.jsx";

export default function HomepageLotteries() {
  return (
    <section className="mt-10" aria-labelledby="choose-lottery">
      <h2
        id="choose-lottery"
        className="text-lg font-semibold text-gray-900 dark:text-white"
      >
        Explore the lotteries
      </h2>
      <div className="mt-3 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        <LotteryTile
          to="/games/lotto-6of49"
          logoSrc="/lotto-logo.png"
          logoAlt="LOTTO"
          logoWidth={2000}
          logoHeight={682}
          logoBackground="#ffde00"
          label="LOTTO 6aus49"
        />
        <LotteryTile
          logoSrc="/eurojackpot-logo.png"
          logoPadding="px-[10%] py-4"
          logoAlt="EuroJackpot"
          logoWidth={1800}
          logoHeight={310}
          label="EuroJackpot"
        />
        <LotteryTile
          logoSrc="/keno-logo.webp"
          logoPadding="px-[15%] py-4"
          logoAlt="KENO"
          logoWidth={388}
          logoHeight={100}
          logoBackground="#951b81"
          label="KENO"
        />
      </div>
    </section>
  );
}
