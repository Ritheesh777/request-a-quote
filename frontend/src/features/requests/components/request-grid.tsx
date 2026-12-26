import type { CSSProperties } from "react";
import { RequestCard, type RequestCardData } from "./request-card";

const gridClass = "grid auto-rows-[24rem] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4";

/** Up to three requests share the whole screen below the filter. */
const smallGrid = "grid min-h-(--list-height) auto-rows-[minmax(24rem,1fr)] gap-3 sm:gap-4";
const smallGrids: Record<number, string> = {
  1: smallGrid,
  2: `${smallGrid} sm:grid-cols-2`,
  3: `${smallGrid} sm:grid-cols-2 lg:grid-cols-3`,
};

/** How many columns each card covers on small, medium and large screens. The last card fills the rest of its row. */
function cardLayout(index: number, count: number) {
  const large = index === 0 && count > 3;
  const cells = count > 3 ? count + 3 : count; // The large card takes four cells instead of one.
  const [sm, lg, xl] = [2, 3, 4].map((maxColumns) => {
    const columns = Math.min(count, maxColumns);
    const span = large ? 2 : index === count - 1 ? 1 + ((columns - (cells % columns)) % columns) : 1;
    return { span, width: `${Math.round((span / columns) * 100)}vw` };
  });
  return {
    large,
    style: { "--sm": sm.span, "--lg": lg.span, "--xl": xl.span } as CSSProperties,
    sizes: `(min-width: 80rem) ${xl.width}, (min-width: 64rem) ${lg.width}, (min-width: 40rem) ${sm.width}, 100vw`,
  };
}

export function RequestGrid({ requests }: { requests: RequestCardData[] }) {
  return (
    <ul className={smallGrids[requests.length] ?? gridClass}>
      {requests.map((request, index) => {
        const { large, style, sizes } = cardLayout(index, requests.length);
        return (
          <li
            key={request.id}
            style={style}
            className={`sm:col-span-(--sm) lg:col-span-(--lg) xl:col-span-(--xl) ${large ? "sm:row-span-2" : ""}`}
          >
            <RequestCard request={request} large={large} photoSizes={sizes} />
          </li>
        );
      })}
    </ul>
  );
}
