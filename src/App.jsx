import Header from './components/sections/Header'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Portfolio from './components/sections/Portfolio'
import Services from './components/sections/Services'
import CTA from './components/sections/CTA'
import WhyChoose from './components/sections/WhyChoose'
import Process from './components/sections/Process'
import Testimonials from './components/sections/Testimonials'
import Newsletter from './components/sections/Newsletter'
import Footer from './components/sections/Footer'
import ScrollToTop from './components/ui/ScrollToTop'
import Loader from './components/ui/Loader'
import Scrollbar from 'smooth-scrollbar';

function App() {
  
  return (
    <>
      <Loader />
        <div className="min-h-screen">
          <Header />
          <main className="pt-20">
            <Hero />
            <About />
            <Portfolio />
            <Services />
            <CTA />
            <WhyChoose />
            <Process />
            <Testimonials />
            <Newsletter />
          </main>
          <Footer />
          <ScrollToTop />
        </div>
    </>
  )
}

export default App