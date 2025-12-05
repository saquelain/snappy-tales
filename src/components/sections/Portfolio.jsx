const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: 'AI Vendor Security',
      image: '/images/project1.jpg',
      bgColor: 'bg-purple-900',
    },
    {
      id: 2,
      title: 'Networking Platform',
      image: '/images/project2.jpg',
      bgColor: 'bg-gray-900',
    },
    {
      id: 3,
      title: 'Safety First',
      image: '/images/project3.jpg',
      bgColor: 'bg-gray-800',
    },
  ];

  return (
    <section id="portfolio" className="bg-yellow-50 py-20 lg:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Left Side - Character Illustration */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <div className="relative order-2 lg:order-1">
            {/* Character Reading Illustration Placeholder */}
            <div className="relative w-full max-w-md">
              <div className="bg-yellow-100 rounded-3xl p-8 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="w-48 h-48 bg-yellow-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-6xl">📚</span>
                  </div>
                  <p className="text-gray-600 text-sm">Character Reading Illustration</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              PORTFOLIO COMPANIES
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Some of the Startups we've helped grow:
            </p>
            
             <a href="#newsletter"
              className="inline-block bg-primary hover:bg-primary/90 text-black font-bold px-8 py-4 rounded-full transition shadow-lg hover:shadow-xl"
            >
              Request a Demo
            </a>
          </div>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Project Image/Placeholder */}
              <div className={`${project.bgColor} aspect-[4/3] flex items-center justify-center`}>
                <div className="text-center p-8">
                  <div className="w-full h-48 bg-white/10 rounded-xl mb-4 flex items-center justify-center">
                    <span className="text-white text-6xl">🖼️</span>
                  </div>
                  <p className="text-white font-bold text-lg">{project.title}</p>
                </div>
              </div>

              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button className="bg-primary text-black font-bold px-6 py-3 rounded-full transform scale-90 group-hover:scale-100 transition-transform">
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-32 h-32 border-4 border-primary/20 rounded-full"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 border-4 border-primary/20 rounded-full"></div>
    </section>
  );
};

export default Portfolio;