const Hero = () => {
  return (
    <section id="home" className="relative bg-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Illustration */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Character Illustration Placeholder */}
              <div className="relative w-full max-w-md mx-auto">
                <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl p-8 aspect-square flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-48 h-48 bg-primary/30 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-6xl">👤</span>
                    </div>
                    <p className="text-gray-500 text-sm">Character Illustration</p>
                  </div>
                </div>
                
                {/* Floating Badge - APP */}
                <div className="absolute top-8 -right-4 bg-primary px-6 py-3 rounded-full shadow-lg transform rotate-12 animate-bounce">
                  <span className="font-bold text-black text-sm">APP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            {/* Large Yellow S Background */}
            <div className="relative">
              <div className="absolute -top-20 -right-20 text-[20rem] font-bold text-primary/10 select-none pointer-events-none hidden lg:block">
                S
              </div>
              
              <div className="relative z-10">
                <h1 className="text-5xl lg:text-7xl font-black mb-6 leading-tight">
                  <span className="inline-block">YOUR GROWTH.</span>
                  <br />
                  <span className="inline-block relative">
                    <span className="relative z-10">OUR MISSION.</span>
                    <div className="absolute bottom-2 left-0 w-full h-4 bg-primary/30 -z-0"></div>
                  </span>
                </h1>

                {/* Decorative Squiggle */}
                <div className="flex justify-center lg:justify-start mb-6">
                  <svg width="150" height="40" viewBox="0 0 150 40" className="text-black">
                    <path
                      d="M 10 20 Q 40 5, 70 20 T 130 20"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <p className="text-lg lg:text-xl text-gray-700 mb-8 max-w-2xl mx-auto lg:mx-0">
                  We craft brands, build experiences, and run marketing that delivers measurable results.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                  
                 <a   href="#about"
                    className="bg-black text-white font-bold px-8 py-4 rounded-full hover:bg-gray-800 transition shadow-lg hover:shadow-xl inline-block"
                  >
                    Request a Demo
                  </a>
                  
                  {/* Floating Badge - WEBSITE */}
                  <div className="bg-primary px-6 py-3 rounded-full shadow-lg transform -rotate-6 hidden sm:block">
                    <span className="font-bold text-black text-sm">WEBSITE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Dot Indicator */}
        <div className="flex justify-center gap-2 mt-16">
          <div className="w-3 h-3 rounded-full bg-blue-600"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
        </div>
      </div>

      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border-4 border-primary rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border-4 border-primary rounded-full"></div>
      </div>
    </section>
  );
};

export default Hero;