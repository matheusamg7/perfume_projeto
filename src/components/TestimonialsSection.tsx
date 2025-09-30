const testimonials = [
  {
    text: "Uso Champion todos os dias. Me faz sentir mais confiante e determinado.",
    author: "Lucas M.",
  },
  {
    text: "A fragrância perfeita para quem busca elegância e força.",
    author: "Rafael S.",
  },
  {
    text: "Champion realmente representa o espírito de um campeão.",
    author: "Pedro H.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Gradient backdrop */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <h2 className="text-5xl md:text-6xl font-light text-gray-900 text-center mb-20 tracking-tight">
          O que dizem os campeões
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative p-10 border border-gray-200 hover:border-gray-300 bg-white backdrop-blur-sm transition-all duration-500 hover:shadow-lg"
            >
              <div className="space-y-8">
                {/* Quote mark */}
                <div className="text-6xl font-light text-gray-200 leading-none">&ldquo;</div>

                <p className="text-gray-600 font-light leading-relaxed italic">
                  {testimonial.text}
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-px h-8 bg-gray-300"></div>
                  <p className="text-gray-900 font-light text-sm tracking-wider">
                    {testimonial.author}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
