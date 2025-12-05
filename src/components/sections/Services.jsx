const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Design',
      description: 'Websites, apps, products, and powerful brand identities.',
      icon: '📱',
      image: 'design-image',
      badge: 'NICE',
      badgeColor: 'bg-primary',
    },
    {
      id: 2,
      title: 'Market',
      description: 'SEO, SMM, SEM, content & performance campaigns convert.',
      icon: '🎯',
      image: 'market-image',
    },
    {
      id: 3,
      title: 'Build',
      description: 'Websites, apps, products, and powerful brand identities.',
      icon: '💻',
      image: 'build-image',
    },
    {
      id: 4,
      title: 'Scale',
      description: 'GTM strategies, growth marketing, and investor connections.',
      icon: '♟️',
      image: 'scale-image',
    },
  ];

  return (
    <section id="services" className="bg-white py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-5xl lg:text-6xl font-black mb-6">What We Do</h2>
          <p className="text-xl text-gray-700 max-w-3xl">
            Define, position, and grow your brand with clarity and consistency. We help you create a brand identity that
            connects with your audience.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white border-2 border-black rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative group"
            >
              {/* Badge */}
              {service.badge && (
                <div className="absolute top-4 right-4 z-10">
                  <div className={`${service.badgeColor} px-4 py-2 rounded-full transform rotate-12`}>
                    <span className="font-black text-black text-sm">{service.badge}</span>
                  </div>
                </div>
              )}

              {/* Card Header */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-2xl">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-black">{service.title}</h3>
                </div>
                <p className="text-gray-700 mb-6">{service.description}</p>
                <button className="bg-primary hover:bg-primary/90 text-black font-bold px-6 py-3 rounded-full transition w-full sm:w-auto">
                  Explore More
                </button>
              </div>

              {/* Image Placeholder */}
              <div className="relative h-48 overflow-hidden">
                {service.id === 1 && (
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                    <div className="grid grid-cols-3 gap-2 p-4">
                      {[...Array(9)].map((_, i) => (
                        <div key={i} className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                          {i === 4 ? '▶️' : i === 7 ? '🎨' : '📱'}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {service.id === 2 && (
                  <div className="absolute inset-0 bg-gradient-to-br from-green-900 to-black flex items-center justify-center">
                    <div className="text-8xl">🕵️</div>
                  </div>
                )}
                {service.id === 3 && (
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                    <div className="text-white text-6xl font-bold">{'</>'}</div>
                  </div>
                )}
                {service.id === 4 && (
                  <div className="absolute inset-0 bg-gradient-to-br from-red-900 to-red-700 flex items-center justify-center">
                    <div className="grid grid-cols-6 gap-2 p-4">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="text-white text-3xl">
                          ♟️
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Request Demo Button */}
        <div className="text-center mt-16">
          
         <a   href="#newsletter"
            className="inline-block bg-primary hover:bg-primary/90 text-black font-bold px-8 py-4 rounded-full transition shadow-lg hover:shadow-xl"
          >
            Request a Demo
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;