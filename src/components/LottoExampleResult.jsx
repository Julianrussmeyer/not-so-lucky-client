import { useState } from "react";
import { Link } from "react-router-dom";

const exampleNumbers = [7, 12, 23, 31, 42, 46];
const sampleWins = [[6, 600], [19, 1100], [34, 600], [49, 2000]];
const euros = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });

export default function LottoExampleResult() {
  const [months, setMonths] = useState(12);
  const draws = Math.round(months * 104 / 12);
  const spent = draws * 120;
  const won = sampleWins.reduce((total, [draw, prize]) => (
    draw <= draws ? total + prize : total
  ), 0);
  const totals = [
    { label: "Spent", cents: spent },
    { label: "Won", cents: won },
    { label: "Net result", cents: won - spent },
  ];

  return (
    <section
      aria-labelledby="lotto-example"
      className="grid gap-6 rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 sm:p-8 md:grid-cols-[2fr_3fr] md:items-center md:gap-10 dark:bg-gray-800 dark:ring-white/10"
    >
      <div>
        <h2 id="lotto-example" className="text-2xl font-semibold">
          Test your lucky numbers
        </h2>
        <label className="mt-4 block text-sm font-medium">
          Months played: {months}
          <input
            type="range"
            min={1}
            max={120}
            value={months}
            onChange={(event) => setMonths(event.target.valueAsNumber)}
            className="mt-2 block w-full accent-indigo-600 dark:accent-indigo-400"
          />
        </label>
        <ul aria-label="Example numbers" className="mt-6 flex flex-wrap gap-2">
          {exampleNumbers.map((number) => (
            <li key={number}>
              <Link
                to="/games/lotto-6of49"
                aria-label={`Example number ${number}. Open the LOTTO simulator`}
                className="grid size-9 place-items-center rounded-full bg-indigo-600 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 hover:shadow-md hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:bg-indigo-400 dark:text-gray-950 dark:hover:bg-indigo-300"
              >
                {number}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">Superzahl: 3</p>
      </div>
      <div>
        <dl className="grid grid-cols-3 divide-x divide-gray-200 rounded-xl bg-white py-4 text-center dark:divide-white/10 dark:bg-gray-900">
          {totals.map(({ label, cents }) => (
            <div key={label} className="px-1">
              <dt className="text-xs text-gray-600 dark:text-gray-300">{label}</dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums sm:text-2xl">{euros.format(cents / 100)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
