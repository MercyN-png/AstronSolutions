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
      items: ["IT Hardware Sales", "Network Equipment", "Security Systems", "Hardware Repair"],
      section: "hardware"
    },
    {
      label: "Software Solutions",
      items: ["Cyber Security", "Cloud Solutions", "Security Consultancy"],
      section: "software"
    },
    {
      label: "ERP Systems",
      items: ["Manufacturing", "Construction", "Retail", "Healthcare", "Education", "Agriculture","Insurance"],
      section: "erp"
    },
    { label: "Contact", section: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-white/95 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <img 
              src="/logo.png"
              alt="Astron Computers Logo" 
              className="w-21 h-21 object-contain"
            />
          </div>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                {item.items ? (
                  <>
                    <Button
                      variant="ghost"
                      className="gap-1 text-gray-700 hover:text-[#009999] hover:bg-[#009999]/10"
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      data-testid={`button-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {item.label}
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                    {openDropdown === item.label && (
                      <div
                        className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded-md shadow-lg py-2 z-50"
                        onMouseEnter={() => setOpenDropdown(item.label)}
                        onMouseLeave={() => setOpenDropdown(null)}
                      >
                        {item.items.map((subItem) => (
                          <button
                            key={subItem}
                            onClick={() => scrollToSection(item.section)}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-[#009999]/10 hover:text-[#009999] rounded-sm transition-colors"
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
                    className="text-gray-700 hover:text-[#009999] hover:bg-[#009999]/10"
                    data-testid={`button-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </Button>
                )}
              </div>
            ))}
            <Button
              onClick={() => scrollToSection("contact")}
              className="ml-4 bg-[#009999] text-white hover:bg-[#008888]"
              data-testid="button-request-demo"
            >
              Request Demo
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-gray-700 hover:text-[#009999] hover:bg-[#009999]/10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="px-6 py-4 space-y-2">
            {navItems.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => scrollToSection(item.section)}
                  className="w-full text-left py-3 text-base font-medium text-gray-800 hover:bg-[#009999]/10 hover:text-[#009999] rounded-md px-3 transition-colors"
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </button>
              </div>
            ))}
            <Button
              className="w-full mt-4 bg-[#009999] text-white hover:bg-[#008888]"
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