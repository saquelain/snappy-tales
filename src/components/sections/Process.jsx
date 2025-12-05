const Process = () => {
  const steps = [
    {
      id: 1,
      title: 'Fill Out a Basic Form',
      description: 'Provide your startup details and get an instant estimated quote.',
    },
    {
      id: 2,
      title: 'Schedule a Meeting',
      description: 'Connect with our expert team to discuss your goals, challenges, and vision.',
    },
    {
      id: 3,
      title: 'Get Free Tools & Resources',
      description: 'Receive actionable tools and resources to accelerate your startup journey.',
    },
    {
      id: 4,
      title: 'Receive a Detailed Business',
      description: 'We analyze your startup and provide a free report outlining exactly how we can help.',
    },
    {
      id: 5,
      title: 'Sign Proposal & Onboard',
      description: 'Finalize the partnership and get officially onboarded.',
    },
    {
      id: 6,
      title: "Let's Start Building",
      description: 'We kickstart your project — from tech, design, marketing, GTM strategy, to funding support — turning your vision into reality.',
    },
  ];

  return (
    <section id="process" className="bg-white py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-black mb-4">OUR PROCESS</h2>
          <p className="text-xl text-gray-600">How We Turn Your Startup Idea into Growth</p>
        </div>

        {/* Process Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Character Illustration */}
          <div className="relative order-2 lg:order-1 lg:sticky lg:top-32">
            <div className="relative w-full max-w-md mx-auto">
              <div className="bg-gray-50 rounded-3xl p-8 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="w-48 h-48 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-6xl">🎧</span>
                  </div>
                  <p className="text-gray-600 text-sm">Character with Headphones</p>
                </div>
              </div>
              
              {/* Decorative Dot */}
              <div className="absolute top-1/2 -right-8 w-4 h-4 bg-primary rounded-full animate-pulse"></div>
            </div>
          </div>

          {/* Right Side - Steps */}
          <div className="order-1 lg:order-2 space-y-12">
            {steps.map((step, index) => (
              <div key={step.id} className="relative">
                {/* Connecting Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-8 top-20 bottom-0 w-0.5 border-l-2 border-dashed border-primary hidden lg:block"></div>
                )}

                <div className="flex gap-6 items-start">
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="bg-primary text-black font-black text-xl w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg">
                      Step {step.id}
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-black mb-3">{step.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;