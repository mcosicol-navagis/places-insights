import type { CSSProperties } from "react";

const ROWS: {
  items: string[];
  direction: "left" | "right";
  duration: number;
}[] = [
  {
    direction: "left",
    duration: 54,
    items: [
      "electric_vehicle_charging_station",
      "primary_school",
      "specialty_store",
      "fine_dining_restaurant",
      "convenience_store",
      "fitness_center",
      "hiking_area",
      "night_club",
      "art_gallery",
      "bakery",
    ],
  },
  {
    direction: "right",
    duration: 54,
    items: [
      "financial_institution",
      "car_dealer",
      "beauty_salon",
      "medical_clinic",
      "shopping_mall",
      "performing_arts_theater",
      "parking_lot",
      "pharmacy",
      "lodging",
      "gas_station",
    ],
  },
  {
    direction: "left",
    duration: 54,
    items: [
      "coffee_shop",
      "warehouse",
      "supermarket",
      "electronics_store",
      "public_transport_station",
      "museum",
      "yoga_studio",
      "veterinary_care",
      "hardware_store",
      "farmers_market",
    ],
  },
];

function MarqueeRow({
  items,
  direction,
  duration,
}: {
  items: string[];
  direction: "left" | "right";
  duration: number;
}) {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden">
      <div
        className={`flex w-max gap-4 marquee-${direction}`}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {doubled.map((item, i) => {
          const highlighted = i % 5 === 2;
          return (
            <span
              key={`${item}-${i}`}
              className={
                highlighted
                  ? "inline-flex items-center whitespace-nowrap rounded-full bg-blue-btn px-6 py-3 font-roboto-mono font-medium text-white shadow-sm"
                  : "inline-flex items-center whitespace-nowrap rounded-full border border-blue-200 bg-white px-6 py-3 font-roboto-mono font-semibold text-blue-btn"
              }
            >
              {item}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function PlaceTypesSection() {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-24 md:py-28">
      <div
        className="max-w-4xl mx-auto text-center px-6 mb-14"
        data-aos="fade-up"
      >
        <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-btn border border-blue-200 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse-dot" />
          Rich Attributes
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          <span className="text-blue-btn">480+ Place</span>{" "}
          <span className="text-slate-900">Types Supported</span>
        </h2>
        <p className="text-slate-500 text-xl">
          Go beyond generic labels to pinpoint specific business categories,
          identifying exactly how specialized niche markets impact your bottom
          line.
        </p>
      </div>

      <div className="space-y-6">
        {ROWS.map((row, i) => (
          <MarqueeRow
            key={i}
            items={row.items}
            direction={row.direction}
            duration={row.duration}
          />
        ))}
      </div>
    </section>
  );
}
