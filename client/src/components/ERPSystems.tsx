import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Factory, Building2, Store, Truck, Briefcase, Heart, GraduationCap, Sprout, Shield, ExternalLink, CheckCircle, Building,Sparkles } from "lucide-react";

const ERPSystems = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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

  const erpSolutions = [
    {
      icon: Building,
      title: "Industries ERP",
      description: "Comprehensive ERP solutions tailored for various industries with specific operational needs.",
      industries: [
        { name: "Manufacturing", icon: Factory },
        { name: "Construction", icon: Building2 },
        { name: "Distribution", icon: Truck },
        { name: "Retail", icon: Store },
        { name: "Services", icon: Briefcase },
      ],
      features: [
        "Industry-specific modules",
        "Customizable workflows",
        "Regulatory compliance",
        "Real-time analytics",
        "Seamless integration",
      ],
    },
    {
      icon: GraduationCap,
      title: "Education ERP",
      description: "Complete educational institution management from admissions to alumni relations.",
      features: [
        "Student Information System",
        "Attendance & Grade Management",
        "Fee Collection & Accounting",
        "Parent-Teacher Portal",
        "Library & Resource Management",
      ],
    },
    {
      icon: Heart,
      title: "Healthcare ERP",
      description: "Comprehensive healthcare management system for hospitals, clinics, and medical facilities.",
      features: [
        "Patient Management System",
        "Appointment Scheduling",
        "Billing & Insurance Integration",
        "Electronic Medical Records",
        "HIPAA Compliance Tools",
      ],
    },
    {
      icon: Sprout,
      title: "Agriculture ERP",
      description: "Manage farming operations, supply chain, and resources with agriculture-specific ERP solutions.",
      features: [
        "Crop Management & Planning",
        "Livestock Management",
        "Supply Chain Tracking",
        "Weather Integration",
        "Compliance & Reporting",
      ],
    },
    {
      icon: Shield,
      title: "Insurance ERP",
      description: "Streamline insurance operations with policy management, claims processing, and compliance tools.",
      features: [
        "Policy Management",
        "Claims Processing",
        "Risk Assessment",
        "Commission Tracking",
        "Regulatory Compliance",
      ],
    },
  ];

  return (
    <section id="erp" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#009999]/10 text-[#009999] text-sm font-medium mb-4">
            <Sparkles className="h-4 w-4" />
            ERP Systems
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Industry-Specific ERP Solutions
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful enterprise resource planning systems tailored to your industry's unique needs and challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {erpSolutions.map((erp, index) => {
            const Icon = erp.icon;
            return (
              <Card
                key={index}
                className={`transition-all duration-700 hover:shadow-lg hover:-translate-y-1 border-gray-200 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`card-erp-${erp.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-[#009999]/10 rounded-md flex items-center justify-center flex-shrink-0">
                      <Icon className="h-7 w-7 text-[#009999]" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2 text-gray-800">{erp.title}</CardTitle>
                      <p className="text-gray-600 text-base">{erp.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* For Industries card, show industries list */}
                  {erp.title === "Industries ERP" && erp.industries && (
                    <div className="mb-4">
                      <h4 className="font-medium text-sm text-gray-500 mb-3">INCLUDES:</h4>
                      <div className="flex flex-wrap gap-3">
                        {erp.industries.map((industry, idx) => {
                          const IndustryIcon = industry.icon;
                          return (
                            <div 
                              key={idx}
                              className="flex flex-col items-center justify-center p-3 border border-gray-200 rounded-md bg-gray-50/50 hover:bg-gray-100 transition-colors"
                            >
                              <IndustryIcon className="h-5 w-5 text-[#009999] mb-1" />
                              <span className="text-xs font-medium text-center text-gray-700">{industry.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  
                  <div className="space-y-2">
                    {erp.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-[#009999] flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button
                    onClick={() => scrollToSection("contact")}
                    className="w-full mt-4 bg-[#009999] text-white hover:bg-[#008888]"
                    data-testid={`button-demo-${erp.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    Request Demo
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ERPSystems;