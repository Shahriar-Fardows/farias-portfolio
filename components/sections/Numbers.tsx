import { numbers } from "@/data/profile";

// Four real numbers from the résumé, closing the first screen under the hero. They sit on screen at
// load, so they count up once on load (data-play="load") instead of with the scroll.
export function Numbers() {
  return (
    <div className="relative border-t border-line bg-bg">
      <dl className="mx-auto grid max-w-[1320px] grid-cols-2 lg:grid-cols-4">
        {numbers.map((item, index) => (
          <div
            key={item.label}
            className={`flex flex-col gap-1.5 px-5 py-6 md:px-8 lg:py-5 xl:px-12 ${index % 2 === 1 ? "border-l border-line" : ""} ${
              index > 1 ? "border-t border-line lg:border-t-0" : ""
            } ${index === 2 ? "lg:border-l" : ""}`}
          >
            <dt className="order-2 text-[15.2px] font-bold text-ink">{item.label}</dt>
            <dd className="order-1 font-heading text-[clamp(36px,4vw,56px)] leading-[0.9] tabular-nums text-ink">
              <span data-scrub="count" data-play="load" data-value={item.value} data-decimals={item.decimals}>
                {item.value.toFixed(item.decimals)}
              </span>
            </dd>
            <dd className="order-3 text-[13.33px] text-ink-3">{item.note}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
