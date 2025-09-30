import Image from "next/image";
import Link from "next/link";
import AboutSection from "@/components/AboutSection";
import NotesSection from "@/components/NotesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Texto */}
            <div className="space-y-8">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-tight leading-tight">
                O perfume<br />dos campeões
              </h1>

              <p className="text-lg md:text-xl text-champion-gray/70 leading-relaxed max-w-xl font-light pt-4">
                A fragrância unissex que combina força, elegância e determinação.
                Prepare-se para o lançamento na Copa do Mundo 2026.
              </p>

              <Link href="/comprar" className="inline-block pt-6">
                <button className="group relative px-8 py-4 bg-white text-champion-dark font-light overflow-hidden">
                  <span className="relative z-10">Lançamento em 2026</span>
                  <div className="absolute inset-0 bg-champion-blue transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                  <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 px-8 py-4">
                    Lançamento em 2026
                  </span>
                </button>
              </Link>
            </div>

            {/* Imagem */}
            <div className="relative h-[600px] flex items-center justify-center group">
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src="/images/perfume.png"
                  alt="Perfume Champion"
                  width={500}
                  height={600}
                  className="object-contain drop-shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-6 group-hover:scale-105"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Gradient backdrop - MAIS INTENSO */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-champion-blue/30 rounded-full blur-3xl -z-10"></div>
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-champion-blue/20 rounded-full blur-3xl -z-10"></div>
      </section>

      {/* Outras Seções */}
      <AboutSection />
      <NotesSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
