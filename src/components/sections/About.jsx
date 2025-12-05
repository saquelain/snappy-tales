const About = () => {
  const clients = [
    { name: 'BOYCOTT', logo: 'BOYCOTT' },
    { name: 'LADWA', logo: 'LADWA' },
    { name: 'MediBank', logo: 'MediBank' },
    { name: 'OrgOrbit', logo: 'P' }, // Purple circle logo
    { name: 'Maids', logo: 'Maids X' },
    { name: 'BOYCOTT', logo: 'BOYCOTT' },
  ];

  return (
    <section id="about" className="bg-white py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <div className="inline-block relative">
            <h2 className="text-5xl lg:text-6xl font-black mb-4">ABOUT US</h2>
            {/* Decorative underlines */}
            <div className="flex justify-center gap-4 mt-2">
              <div className="w-20 h-2 bg-primary transform -rotate-2"></div>
              <div className="w-20 h-2 bg-primary transform rotate-2"></div>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <h3 className="text-2xl lg:text-3xl font-bold text-center mb-8">
          We Don't Just Build, We Build to Scale.
        </h3>

        {/* Description */}
        <p className="text-center text-gray-700 text-lg max-w-4xl mx-auto mb-16 leading-relaxed">
          Snappy Tales works as your venture studio & growth engine, helping you launch, scale, and dominate your
          market with web & app development, branding, marketing, business analytics, market analysis, and GTM
          strategy — all under one roof.
        </p>

        {/* Client Logos */}
        <div className="relative overflow-hidden">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10"></div>

          {/* Scrolling Logos Container */}
          <div className="flex gap-12 items-center justify-center flex-wrap lg:flex-nowrap">
            {clients.map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 flex items-center justify-center"
              >
                {client.name === 'OrgOrbit' ? (
                  <div className="w-24 h-24 bg-purple-600 rounded-3xl flex items-center justify-center shadow-lg">
                    <span className="text-white text-4xl font-bold">{client.logo}</span>
                  </div>
                ) : client.name === 'MediBank' ? (
                  <div className="flex flex-col items-center">
                    <div className="flex gap-1 mb-1">
                      <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
                      <div className="w-2 h-8 bg-blue-400 rounded-full"></div>
                      <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
                    </div>
                    <span className="text-blue-600 font-bold text-lg">{client.logo}</span>
                  </div>
                ) : client.name === 'LADWA' ? (
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-teal-500 rounded-lg"></div>
                    <span className="text-teal-600 font-bold text-xl">{client.logo}</span>
                  </div>
                ) : client.name === 'Maids' ? (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-800 font-bold text-xl">{client.logo}</span>
                    <div className="w-8 h-1 bg-teal-400"></div>
                  </div>
                ) : (
                  <div className="bg-blue-600 px-6 py-3 rounded-lg">
                    <span className="text-white font-bold text-lg">{client.logo}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dot */}
        <div className="flex justify-center gap-2 mt-12">
          <div className="w-3 h-3 rounded-full bg-black"></div>
        </div>
      </div>
    </section>
  );
};

export default About;