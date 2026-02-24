import Hero from "./components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      
      {/* Content section after hero */}
      <section className="h-screen bg-[#121212] flex items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Scroll Beyond
          </h2>
          <p className="text-xl text-gray-400">
            The animation above demonstrates smooth scroll-driven interactions
            using GSAP ScrollTrigger.
          </p>
        </div>
      </section>
    </main>
  );
}
