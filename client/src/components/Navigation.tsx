import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setIsMobileMenuOpen(false);
      setOpenDropdown(null);
    }
  };

  const navItems = [
    {
      label: "Hardware Solutions",
      items: ["Cloud Computing", "Server Infrastructure", "Network Solutions", "Data Storage"],
      section: "hardware"
    },
    {
      label: "Software Solutions",
      items: ["Web Development", "Mobile Apps", "Custom Software", "E-commerce"],
      section: "software"
    },
    {
      label: "ERP Systems",
      items: ["Manufacturing", "Construction", "Retail", "Healthcare", "Education"],
      section: "erp"
    },
    { label: "Training & Services", section: "services" },
    { label: "Contact", section: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">A</span>
            </div>
            <span className="text-2xl font-bold text-foreground">Astron Computers</span>
          </div>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                {item.items ? (
                  <>
                    <Button
                      variant="ghost"
                      className="gap-1"
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      data-testid={`button-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {item.label}
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                    {openDropdown === item.label && (
                      <div
                        className="absolute top-full left-0 mt-1 w-56 bg-popover border border-popover-border rounded-md shadow-lg py-2 z-50"
                        onMouseEnter={() => setOpenDropdown(item.label)}
                        onMouseLeave={() => setOpenDropdown(null)}
                      >
                        {item.items.map((subItem) => (
                          <button
                            key={subItem}
                            onClick={() => scrollToSection(item.section)}
                            className="w-full text-left px-4 py-2 text-sm text-popover-foreground hover-elevate active-elevate-2"
                            data-testid={`link-${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                          >
                            {subItem}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Button
                    variant="ghost"
                    onClick={() => scrollToSection(item.section)}
                    data-testid={`button-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </Button>
                )}
              </div>
            ))}
            <Button
              variant="default"
              onClick={() => scrollToSection("contact")}
              className="ml-4"
              data-testid="button-request-demo"
            >
              Request Demo
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <div className="px-6 py-4 space-y-2">
            {navItems.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => scrollToSection(item.section)}
                  className="w-full text-left py-3 text-base font-medium text-foreground hover-elevate active-elevate-2 rounded-md px-3"
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </button>
              </div>
            ))}
            <Button
              variant="default"
              className="w-full mt-4"
              onClick={() => scrollToSection("contact")}
              data-testid="button-mobile-request-demo"
            >
              Request Demo
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
