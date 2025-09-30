export default function SobrePage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="space-y-20">
          {/* Header */}
          <div className="space-y-6">
            <h1 className="text-6xl md:text-7xl font-light text-white tracking-tight">
              Sobre Champion
            </h1>
            <div className="w-24 h-[1px] bg-white/20"></div>
          </div>

          {/* Conteúdo */}
          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-light text-white">A Origem</h2>
                <p className="text-lg text-champion-gray/70 leading-relaxed font-light">
                  Champion nasceu da visão de criar uma fragrância que representa a essência
                  do sucesso, da determinação e da elegância atlética.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-light text-white">Nossa Filosofia</h2>
                <p className="text-lg text-champion-gray/70 leading-relaxed font-light">
                  Nossa fórmula exclusiva combina ingredientes nobres cuidadosamente selecionados
                  para criar uma experiência olfativa única e marcante.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-light text-white">Nossa Missão</h2>
                <p className="text-lg text-champion-gray/70 leading-relaxed font-light">
                  Despertar o atleta que existe em cada pessoa, proporcionando confiança e
                  elegância através de uma fragrância incomparável.
                </p>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl font-light text-white">Nossos Valores</h2>
                <ul className="space-y-4">
                  {[
                    "Excelência em cada detalhe",
                    "Determinação e superação",
                    "Elegância e sofisticação",
                    "Qualidade sem compromissos",
                  ].map((value, index) => (
                    <li key={index} className="flex items-center gap-4 group">
                      <div className="w-12 h-[1px] bg-white/20 group-hover:bg-white/40 transition-colors duration-500"></div>
                      <span className="text-champion-gray/70 font-light">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Quote destacada */}
          <div className="relative py-20 px-12 border border-white/10 bg-champion-accent/30">
            <div className="text-8xl font-light text-white/5 absolute top-8 left-8">&ldquo;</div>
            <p className="text-2xl md:text-3xl font-light text-white/90 leading-relaxed text-center relative z-10">
              Cada fragrância conta uma história. <br className="hidden md:block" />
              Champion conta a história dos vencedores.
            </p>
          </div>
        </div>
      </div>

      {/* Gradient backdrop */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-champion-blue/5 rounded-full blur-3xl -z-10"></div>
    </div>
  );
}
