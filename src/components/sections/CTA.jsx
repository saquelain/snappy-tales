const CTA = () => {
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">
            WANT TO SEE HOW WE CAN BUILD
            <br />
            AND SCALE YOUR BUSINESS?
          </h2>
          
          <a  href="#consultation"
            className="inline-block bg-primary hover:bg-primary/90 text-black font-bold px-10 py-5 rounded-full transition shadow-lg hover:shadow-xl text-lg"
          >
            Free Strategy Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;