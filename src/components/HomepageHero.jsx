import { Link } from "react-router-dom";

export default function HomepageHero() {
  return (
    <div className="relative bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 md:grid md:grid-cols-12 md:gap-x-8 lg:px-8">
        <div className="pt-10 pb-10 md:col-span-7 lg:pt-20 xl:col-span-6">
          <div className="md:max-w-lg">
            <h1 className="text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl dark:text-white">
             Test your numbers with real odds and see how (un)lucky you really are
            </h1>
            <p className="mt-8 text-lg font-base text-pretty text-gray-500 sm:text-xl/8 dark:text-gray-400">
              Pick your own numbers and simulate weeks or years of draws using real LOTTO odds. No real money involved.
            </p>
            <Link
              to="/games/lotto-6of49"
              className="mt-6 inline-flex rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Simulate LOTTO 6aus49
            </Link>
          </div>
        </div>
        <div className="flex items-end justify-center md:col-span-5 xl:col-span-6">
          <img
            alt=""
            src="/hero-image.png"
            className="h-auto w-full max-w-60 sm:max-w-sm"
          />
        </div>
      </div>
    </div>
  );
}
