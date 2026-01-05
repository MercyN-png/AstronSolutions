import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ShoppingCart,
  Network,
  Cctv,
  Wrench,
  ChevronRight,
  CheckCircle2,
  Sparkles
} from "lucide-react";

const HardwareSolutions = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05, rootMargin: "-50px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const hardwareCategories = [
    {
      icon: ShoppingCart,
      title: "IT Hardware Sales",
      description: "Authorized reseller for top brands. Retail & wholesale options.",
      features: ["Desktop & Laptop Sales", "Servers & Storage", "Networking Equipment", "Warranty Support"],
      color: "from-[#009999] to-[#00cccc]", // Updated to your teal gradient
    },
    {
      icon: Network,
      title: "Network Equipment",
      description: "High-performance networking with installation included.",
      features: ["Routers & Switches", "Firewalls & Security", "Access Points", "UPS & Power"],
      color: "from-[#009999] to-[#00a8a8]", // Updated to your teal gradient
    },
    {
      icon: Cctv,
      title: "Security Systems",
      description: "End-to-end surveillance and access control solutions.",
      features: ["CCTV Systems", "Biometric Access", "Intrusion Detection", "Remote Viewing"],
      color: "from-[#009999] to-[#008888]", // Updated to your teal gradient
    },
    {
      icon: Wrench,
      title: "Hardware Repair",
      description: "Fast repair services with genuine parts and transparent pricing.",
      features: ["Desktop & Laptop", "Server & Storage", "Network Equipment", "On-site Service"],
      color: "from-[#009999] to-[#006666]", // Updated to your teal gradient
    }
  ];

  return (
    <section id="hardware" ref={sectionRef} className="py-16 md:py-24 bg-gradient-to-b from-background to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with improved animation */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible 
              ? "opacity-100 translate-y-0" 
              : "opacity-0 translate-y-4"
          }`}
        >   
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#009999]/10 text-[#009999] text-sm font-medium mb-4">
            <Sparkles className="h-4 w-4" />
            Hardware Solutions
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Reliable IT Hardware
            <span className="block text-[#009999] mt-2"> & Equipment</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Comprehensive hardware solutions with expert installation, support, and maintenance.
          </p>
        </div>

        {/* Main Categories Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 transition-all duration-1000 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}>
          {hardwareCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className={`transform transition-all duration-500 ease-out ${
                  isVisible 
                    ? "opacity-100 translate-y-0" 
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <Card className="h-full border-2 border-gray-200 hover:border-[#009999]/30 bg-white/50 backdrop-blur-sm overflow-hidden group hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                  {/* Gradient accent */}
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} p-2.5 text-white shadow-lg`}>
                        <Icon className="h-full w-full" />
                      </div>
                      <ChevronRight className={`h-5 w-5 text-gray-400 transform transition-transform duration-300 ${
                        hoveredCard === index ? "translate-x-1 text-[#009999]" : ""
                      }`} />
                    </div>
                    <CardTitle className="text-xl font-bold mb-2 text-gray-800">{category.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed text-gray-600">
                      {category.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <ul className="space-y-2.5 mb-4">
                      {category.features.map((feature, idx) => (
                        <li 
                          key={idx} 
                          className="flex items-center text-sm text-gray-600 group-hover:text-gray-800 transition-colors duration-200"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#009999] mr-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Simplified CTA */}
        <div className={`text-center transition-all duration-1000 delay-500 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <Card className="border-[#009999]/20 bg-gradient-to-r from-[#009999]/5 to-[#009999]/10">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Need Custom Solutions?</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Our experts can help you select the right equipment.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button 
                  onClick={() => scrollToSection("contact")}
                  className="px-6 py-3 border-2 border-[#009999] text-[#009999] font-semibold rounded-lg hover:bg-[#009999]/10 transition-colors"
                >
                  Contact Sales
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default HardwareSolutions;