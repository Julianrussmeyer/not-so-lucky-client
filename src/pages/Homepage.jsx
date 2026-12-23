import HomepageHero from "../components/HomepageHero.jsx";
import HomepageLotteries from "../components/HomepageLotteries.jsx";
import LottoExampleResult from "../components/LottoExampleResult.jsx";

export default function Homepage() {
  return (
    <main className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <HomepageHero />
      <div className="mx-auto mt-10 max-w-7xl space-y-10 px-6 lg:px-8">
        <HomepageLotteries />
        <LottoExampleResult />
      </div>
    </main>
  );
}
