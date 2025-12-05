const Footer = () => {
  const footerLinks = {
    products: [
      { name: 'Personal', href: '#' },
      { name: 'Business', href: '#' },
      { name: 'Invoices', href: '#' },
    ],
    company: [
      { name: 'About', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Book A Slot', href: '#' },
    ],
    services: [
      { name: 'Website & App development', href: '#' },
      { name: 'Branding & UI/UX design', href: '#' },
      { name: 'Marketing & Growth', href: '#' },
      { name: 'GTM & Scaling', href: '#' },
      { name: 'Accelerator Support & Investor Connect', href: '#' },
    ],
    community: [
      { name: 'Host a meetup', href: '#' },
      { name: 'Join', href: '#' },
    ],
    support: [
      { name: 'Help', href: '#' },
      { name: 'FAQ', href: '#' },
      { name: 'Contact', href: '#' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
  };

  return (
    <footer id="contact" className="bg-black text-white py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex flex-col">
                <span className="w-8 h-1 bg-primary rounded"></span>
                <span className="w-8 h-1 bg-primary rounded mt-1"></span>
              </div>
              <span className="text-xl font-bold">SNAPPY TALES</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">SAVE SMART & ACHIEVE MORE</p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold mb-4">Products</h4>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-bold mb-4">Community</h4>
            <ul className="space-y-2">
              {footerLinks.community.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-12 pb-8 border-b border-gray-800">
          <h4 className="font-bold mb-4">Services</h4>
          <ul className="space-y-2">
            {footerLinks.services.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-gray-400 hover:text-white transition text-sm">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div className="mb-8 pb-8 border-b border-gray-800">
          <h4 className="font-bold mb-4">Legal</h4>
          <ul className="flex flex-wrap gap-6">
            {footerLinks.legal.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-gray-400 hover:text-white transition text-sm">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Snappy Tales. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;