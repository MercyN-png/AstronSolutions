import { Mail, Phone, MapPin } from "lucide-react";
import { SiLinkedin, SiFacebook, SiX, SiInstagram } from "react-icons/si";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/20 overflow-hidden">
      {/* Background Image - Very Visible */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80")', // Data center - very clear
          // Alternative options:
          // backgroundImage: 'url("https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80")', // Server room
          // backgroundImage: 'url("https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80")', // Circuit board
        }}
      />
      
      {/* Dark overlay for text readability - adjust opacity as needed */}
      <div className="absolute inset-0 bg-black/10" />
      
      {/* Content - All text in white */}
      <div className="relative z-10 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-[#009999] rounded-md flex items-center justify-center">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <span className="text-xl font-bold text-white">Astron Computers</span>
              </div>
              <p className="text-white/90 mb-6 leading-relaxed">
                Empowering businesses with next-generation technology solutions. Your trusted partner in digital transformation.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-white/90">
                  <MapPin className="h-4 w-4 text-white" />
                  <span>Industrial Area, Nairobi</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-white" />
                  <a href="tel:+254722809507" className="text-white/90 hover:text-white transition-colors">
                    +254 722 809507
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-white" />
                  <a href="mailto:mail@astroncomputers.com" className="text-white/90 hover:text-white transition-colors">
                    mail@astroncomputers.com
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Hardware Solutions</h4>
              <ul className="space-y-3">
                {["Cloud Computing", "Server Infrastructure", "Network Solutions", "Data Storage", "Edge Computing"].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToSection("hardware")}
                      className="text-white/80 hover:text-white transition-colors text-sm"
                      data-testid={`link-footer-${item.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Software & ERP</h4>
              <ul className="space-y-3">
                {[
                  "Web Development",
                  "Mobile Applications",
                  "Manufacturing ERP",
                  "Construction ERP",
                  "Healthcare ERP",
                ].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToSection(item.includes("ERP") ? "erp" : "software")}
                      className="text-white/80 hover:text-white transition-colors text-sm"
                      data-testid={`link-footer-${item.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-3 mb-6">
                {["About Us", "Careers", "Blog", "Case Studies", "Contact"].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => item === "Contact" ? scrollToSection("contact") : null}
                      className="text-white/80 hover:text-white transition-colors text-sm"
                      data-testid={`link-footer-${item.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
              <div>
                <h5 className="text-sm font-semibold text-white mb-3">Follow Us</h5>
                <div className="flex items-center gap-3">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-md flex items-center justify-center text-white hover:bg-[#009999] hover:text-white transition-all"
                    aria-label="LinkedIn"
                    data-testid="link-linkedin"
                  >
                    <SiLinkedin className="h-4 w-4" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-md flex items-center justify-center text-white hover:bg-[#009999] hover:text-white transition-all"
                    aria-label="Facebook"
                    data-testid="link-facebook"
                  >
                    <SiFacebook className="h-4 w-4" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-md flex items-center justify-center text-white hover:bg-[#009999] hover:text-white transition-all"
                    aria-label="X (Twitter)"
                    data-testid="link-twitter"
                  >
                    <SiX className="h-4 w-4" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-md flex items-center justify-center text-white hover:bg-[#009999] hover:text-white transition-all"
                    aria-label="Instagram"
                    data-testid="link-instagram"
                  >
                    <SiInstagram className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-white/80">
                © {currentYear} Astron Computers. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <button className="text-sm text-white/80 hover:text-white transition-colors">
                  Privacy Policy
                </button>
                <button className="text-sm text-white/80 hover:text-white transition-colors">
                  Terms of Service
                </button>
                <button className="text-sm text-white/80 hover:text-white transition-colors">
                  Cookie Policy
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;