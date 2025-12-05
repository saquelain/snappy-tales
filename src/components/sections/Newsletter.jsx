const Newsletter = () => {
  return (
    <section id="newsletter" className="bg-white py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-black mb-4">
            SAVE SMART. ACHIEVE MORE.
          </h2>
        </div>

        {/* Newsletter Form */}
        <div className="bg-black text-white rounded-3xl p-8 lg:p-16 relative overflow-hidden">
          {/* Decorative Icon */}
          <div className="absolute top-8 left-8">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <span className="text-2xl">📧</span>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Text */}
              <div>
                <h3 className="text-3xl lg:text-4xl font-bold mb-4">
                  Keep up with the latest
                </h3>
                <p className="text-gray-400">
                  Join our newsletter to stay up to date on features and releases.
                </p>
              </div>

              {/* Right Side - Form */}
              <div>
                <form className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 px-6 py-4 rounded-full bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    <button
                      type="submit"
                      className="bg-primary hover:bg-primary/90 text-black font-bold px-8 py-4 rounded-full transition whitespace-nowrap"
                    >
                      Subscribe
                    </button>
                  </div>
                  <p className="text-sm text-gray-500">
                    By subscribing you agree to our{' '}
                    <a href="#privacy" className="underline hover:text-white">
                      Privacy Policy
                    </a>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;