import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "Our website redesign by Snappy Tales completely transformed our digital presence. The development team delivered a responsive and lightning-fast experience that boosted user engagement across all devices.",
      author: "Suresh",
      position: "CEO of OrgOrbit",
      bgColor: "bg-white",
      textColor: "text-black",
    },
    {
      id: 2,
      text: "Their marketing integration and analytics setup helped us optimize conversion funnels effortlessly. From SEO to performance tracking, everything was built with growth in mind.",
      author: "Adi Vangaveti",
      position: "CEO of Medibank",
      bgColor: "bg-black",
      textColor: "text-white",
    },
    {
      id: 3,
      text: "The UI/UX work was exceptional — intuitive, visually stunning, and user-focused. Snappy Tales process combines creativity with usability, ensuring every interface feels natural and impactful.",
      author: "Sunil Ladwa",
      position: "CEO of LADWA Group",
      bgColor: "bg-white",
      textColor: "text-black",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="bg-white py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-2xl">🔥</span>
            <span className="text-lg font-bold text-gray-600">TESTIMONIAL</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-black">GET TO KNOW OUR CLIENTS</h2>
        </div>

        {/* Testimonials Grid - Desktop */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className={`${testimonial.bgColor} ${testimonial.textColor} rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-black`}
            >
              {/* Quote Icon */}
              <div className="text-5xl mb-4 opacity-50">❝❞</div>

              {/* Testimonial Text */}
              <p className="text-base leading-relaxed mb-6">{testimonial.text}</p>

              {/* Author Info */}
              <div className="border-t border-current opacity-50 pt-4">
                <h4 className="font-bold text-lg">{testimonial.author}</h4>
                <p className="text-sm opacity-75">{testimonial.position}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Carousel - Mobile */}
        <div className="md:hidden relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <div
                    className={`${testimonial.bgColor} ${testimonial.textColor} rounded-3xl p-8 shadow-lg border-2 border-black`}
                  >
                    <div className="text-5xl mb-4 opacity-50">❝❞</div>
                    <p className="text-base leading-relaxed mb-6">{testimonial.text}</p>
                    <div className="border-t border-current opacity-50 pt-4">
                      <h4 className="font-bold text-lg">{testimonial.author}</h4>
                      <p className="text-sm opacity-75">{testimonial.position}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="bg-black text-white p-3 rounded-full hover:bg-gray-800 transition"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextTestimonial}
              className="bg-black text-white p-3 rounded-full hover:bg-gray-800 transition"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          <div className="w-3 h-3 rounded-full bg-black"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;