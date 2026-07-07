import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center px-6 py-16">
      {/* Decorative blue glow blob */}
      <div
        className="absolute top-[20px] -left-[450px] w-[1500px] h-[350px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #bdd8f0 0%, #f2f6f8 55%, transparent 70%)",
          filter: "blur(40px)",
          opacity: "70%",
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left column — copy */}
        <div className="flex flex-col">
          {/* Logos */}
          <div className="flex items-center gap-6 mb-8">
            <Image
              src="/assets/images/gmp.png"
              alt="Google Maps Platform"
              width={260}
              height={28}
              className="object-contain"
              priority
            />
            <Image
              src="/assets/images/cloud.png"
              alt="Google Cloud"
              width={160}
              height={28}
              className="object-contain"
            />
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-none mb-4">
            Places Insights
          </h1>

          {/* Subheading */}
          <p className="text-xl font-semibold text-slate-700 mb-10 max-w-lg">
            Turn location data into decisions. Understand foot traffic,
            demographics, and market opportunity anywhere in the world.
          </p>

          <div>
            <a
              href="#"
              className="inline-block bg-blue-btn text-white font-semibold px-8 py-4 rounded-xl hover:bg-navy-dark transition-colors"
            >
              Get Started
            </a>
          </div>
        </div>

        {/* Right column — hero image */}
        <div className="relative flex justify-center lg:justify-end">
          <Image
            src="/assets/images/hero.png"
            alt="Places Insights"
            width={800}
            height={800}
            className="w-full max-w-lg h-auto rounded-3xl object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}
