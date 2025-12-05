const WhyChoose = () => {
  const reasons = [
    {
      id: 1,
      icon: '🏢',
      title: 'Everything Under One Roof',
      description: 'From design to development to marketing - we handle it all.',
    },
    {
      id: 2,
      icon: '⚡',
      title: 'Fast Execution, Real Results',
      description: 'We move quickly and deliver measurable outcomes.',
    },
    {
      id: 3,
      icon: '🎯',
      title: 'Startup-Focused Approach',
      description: 'Built specifically for founders and growing companies.',
    },
    {
      id: 4,
      icon: '💰',
      title: 'Cost-Effective Solutions',
      description: 'Get enterprise-level results without enterprise prices.',
    },
  ];

  return (
    <section className="bg-black text-white py-20 lg:py-32 relative overflow-hidden">
      {/* Large Logo Background */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-20">
        <div className="w-96 h-96 rounded-full bg-primary/20 flex items-center justify-center">
          <div className="flex flex-col gap-4">
            <span className="w-64 h-16 bg-primary rounded-full"></span>
            <span className="w-64 h-16 bg-primary rounded-full"></span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <h2 className="text-4xl lg:text-5xl font-black mb-16 text-center">
          WHY FOUNDERS CHOOSE SNAPPY TALES
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
          {reasons.map((reason) => (
            <div
              key={reason.id}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="text-5xl">{reason.icon}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
                  <p className="text-gray-300">{reason.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;