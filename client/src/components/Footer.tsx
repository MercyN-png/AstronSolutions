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
    <footer className="bg-muted/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">A</span>
              </div>
              <span className="text-xl font-bold text-foreground">Astron Computers</span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Empowering businesses with next-generation technology solutions. Your trusted partner in digital transformation.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Silicon Valley, CA</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+1-800-ASTRON-1" className="text-muted-foreground hover:text-primary transition-colors">
                  +1 (800) ASTRON-1
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:info@astroncomputers.com" className="text-muted-foreground hover:text-primary transition-colors">
                  info@astroncomputers.com
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Hardware Solutions</h4>
            <ul className="space-y-3">
              {["Cloud Computing", "Server Infrastructure", "Network Solutions", "Data Storage", "Edge Computing"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection("hardware")}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-testid={`link-footer-${item.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Software & ERP</h4>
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
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-testid={`link-footer-${item.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3 mb-6">
              {["About Us", "Careers", "Blog", "Case Studies", "Contact"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => item === "Contact" ? scrollToSection("contact") : null}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-testid={`link-footer-${item.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
            <div>
              <h5 className="text-sm font-semibold text-foreground mb-3">Follow Us</h5>
              <div className="flex items-center gap-3">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-muted rounded-md flex items-center justify-center text-muted-foreground hover-elevate active-elevate-2"
                  aria-label="LinkedIn"
                  data-testid="link-linkedin"
                >
                  <SiLinkedin className="h-4 w-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-muted rounded-md flex items-center justify-center text-muted-foreground hover-elevate active-elevate-2"
                  aria-label="Facebook"
                  data-testid="link-facebook"
                >
                  <SiFacebook className="h-4 w-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-muted rounded-md flex items-center justify-center text-muted-foreground hover-elevate active-elevate-2"
                  aria-label="X (Twitter)"
                  data-testid="link-twitter"
                >
                  <SiX className="h-4 w-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-muted rounded-md flex items-center justify-center text-muted-foreground hover-elevate active-elevate-2"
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

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Astron Computers. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </button>
              <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </button>
              <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
