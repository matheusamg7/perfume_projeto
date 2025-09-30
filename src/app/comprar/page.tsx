import Image from "next/image";

export default function ComprarPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Imagem do produto */}
          <div className="sticky top-32">
            <div className="relative h-[700px] flex items-center justify-center">
              <Image
                src="/images/perfume.png"
                alt="Perfume Champion"
                width={500}
                height={700}
                className="object-contain drop-shadow-2xl"
                priority
              />
              {/* Gradient backdrop */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-champion-blue/10 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>

          {/* Informações do produto */}
          <div className="space-y-12">
            <div className="space-y-6">
              <div>
                <h1 className="text-6xl md:text-7xl font-light text-white tracking-tight mb-3">
                  Champion
                </h1>
                <p className="text-xl text-champion-gray/60 font-light">
                  O perfume dos campeões
                </p>
              </div>

              <div className="w-24 h-[1px] bg-white/20"></div>

              <p className="text-lg text-champion-gray/70 leading-relaxed font-light">
                A fragrância unissex que combina força, elegância e determinação.
                Champion é mais que um perfume, é a essência da vitória.
              </p>
            </div>

            {/* Preço */}
            <div className="space-y-3 py-8 border-y border-white/10">
              <p className="text-5xl font-light text-white">R$ 199,90</p>
              <p className="text-sm text-champion-gray/50 font-light tracking-wide">
                Valor na data de lançamento - Copa 2026
              </p>
            </div>

            {/* Botão de lançamento */}
            <button className="w-full group relative px-12 py-6 bg-white text-champion-dark font-light text-lg tracking-wide overflow-hidden">
              <span className="relative z-10">Aguardar Lançamento</span>
              <div className="absolute inset-0 bg-champion-dark transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
              <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20">
                Aguardar Lançamento
              </span>
            </button>

            {/* Diferenciais */}
            <div className="space-y-6 p-10 border border-white/10 bg-champion-accent/20">
              <h3 className="text-2xl font-light text-white">Diferenciais</h3>
              <ul className="space-y-4">
                {[
                  "Fragrância unissex premium",
                  "Lançamento exclusivo Copa 2026",
                  "Composição única e marcante",
                  "Essência de longa duração",
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center gap-4 group">
                    <div className="w-1 h-1 bg-white rounded-full group-hover:w-6 group-hover:h-[1px] transition-all duration-500"></div>
                    <span className="text-champion-gray/70 font-light">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Notas Olfativas */}
            <div className="space-y-6 p-10 bg-champion-dark/50 border border-white/5">
              <h3 className="text-2xl font-light text-white">Notas Olfativas</h3>
              <div className="space-y-4">
                {[
                  { label: "Topo", value: "Cítricas energizantes" },
                  { label: "Corpo", value: "Especiarias nobres" },
                  { label: "Fundo", value: "Madeira e âmbar" },
                ].map((note, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="text-white/40 font-light min-w-[80px]">{note.label}:</span>
                    <span className="text-champion-gray/70 font-light">{note.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
