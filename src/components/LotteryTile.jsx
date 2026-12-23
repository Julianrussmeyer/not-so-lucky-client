import { useId } from "react";
import { NavLink } from "react-router-dom";

export default function LotteryTile({
  to,
  logoSrc,
  logoAlt,
  logoWidth,
  logoHeight,
  logoBackground,
  logoPadding = "",
  label,
}) {
  const tooltipId = useId();
  const tileClassName =
    "flex w-full flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-white/10";
  const hoverGlow = "hover:shadow-[0_0_12px_3px_rgba(255,255,255,0.25)]";
  const content = (
    <>
      <img
        src={logoSrc}
        alt={logoAlt}
        width={logoWidth}
        height={logoHeight}
        style={{ backgroundColor: logoBackground }}
        className={`h-28 w-full object-contain md:h-32 ${to ? "" : "bg-white"} ${logoPadding}`}
      />
      <span className="px-5 py-4 text-base font-semibold text-gray-900 dark:text-white">
        {label}
      </span>
    </>
  );

  return to ? (
    <NavLink
      to={to}
      className={`${tileClassName} ${hoverGlow} transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 dark:focus-visible:outline-indigo-400`}
    >
      {content}
    </NavLink>
  ) : (
    <div
      tabIndex={0}
      aria-describedby={tooltipId}
      className={`group relative flex w-full rounded-xl ${hoverGlow} transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 dark:focus-visible:outline-indigo-400`}
    >
      <div className={`${tileClassName} transition-opacity duration-300 group-hover:opacity-50 group-focus-visible:opacity-50`}>
        {content}
      </div>
      <span
        id={tooltipId}
        role="tooltip"
        className="pointer-events-none invisible absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-200 px-3 py-1 text-sm text-blue-950 after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-x-6 after:border-t-6 after:border-x-transparent after:border-t-gray-200 group-hover:visible group-focus-visible:visible"
      >
        Coming soon
      </span>
    </div>
  );
}
