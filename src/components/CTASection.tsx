import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-32 bg-champion-blue/20 relative overflow-hidden">
      {/* Gradient backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-champion-blue/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 lg:px-8 text-center space-y-12 relative z-10">
        <div className="space-y-6">
          <h2 className="text-6xl md:text-7xl font-light text-white tracking-tight">
            Seja um campeão
          </h2>
          <p className="text-xl md:text-2xl text-champion-gray/60 max-w-3xl mx-auto font-light leading-relaxed">
            Prepare-se para o grande lançamento. A fragrância que vai transformar sua presença chega em 2026.
          </p>
        </div>

        <Link
          href="/comprar"
          className="inline-block group relative px-12 py-5 bg-white text-champion-dark font-light text-lg tracking-wide overflow-hidden"
        >
          <span className="relative z-10">Saiba Mais</span>
          <div className="absolute inset-0 bg-champion-dark transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
          <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20">
            Saiba Mais
          </span>
        </Link>
      </div>
    </section>
  );
}
