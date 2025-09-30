export default function AboutSection() {
  return (
    <section className="py-32 bg-champion-accent/50 relative overflow-hidden">
      {/* Gradient backdrop */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-champion-blue/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-5xl md:text-6xl font-light text-white tracking-tight">
            A essência da vitória
          </h2>
          <p className="text-lg md:text-xl text-champion-gray/70 leading-relaxed font-light">
            Champion é a fragrância unissex criada para pessoas determinadas, que buscam excelência em cada detalhe.
            Sua composição única representa força, elegância e a confiança de quem sabe o que quer.
          </p>
          <p className="text-lg md:text-xl text-champion-gray/60 leading-relaxed font-light">
            Cada nota foi cuidadosamente selecionada para criar uma fragrância marcante,
            que acompanha você desde os treinos matinais até os momentos mais importantes.
          </p>
        </div>
      </div>
    </section>
  );
}
