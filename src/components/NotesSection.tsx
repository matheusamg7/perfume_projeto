const notes = [
  {
    type: "Notas de Topo",
    description: "Cítricas energizantes",
    icon: "01",
  },
  {
    type: "Notas de Corpo",
    description: "Especiarias nobres",
    icon: "02",
  },
  {
    type: "Notas de Fundo",
    description: "Madeira e âmbar",
    icon: "03",
  },
];

export default function NotesSection() {
  return (
    <section className="py-32 bg-champion-dark">
      <div className="container mx-auto px-6 lg:px-8">
        <h2 className="text-5xl md:text-6xl font-light text-white text-center mb-20 tracking-tight">
          Notas Olfativas
        </h2>

        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {notes.map((note, index) => (
            <div
              key={index}
              className="group relative p-12 border border-white/10 hover:border-white/20 transition-all duration-500 bg-champion-accent/30 hover:bg-champion-accent/50"
            >
              <div className="space-y-6">
                <div className="text-7xl font-light text-white/10 group-hover:text-white/20 transition-colors duration-500">
                  {note.icon}
                </div>
                <h3 className="text-xl font-light text-white">{note.type}</h3>
                <p className="text-champion-gray/60 font-light leading-relaxed">{note.description}</p>
              </div>

              {/* Hover effect line */}
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-700"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
