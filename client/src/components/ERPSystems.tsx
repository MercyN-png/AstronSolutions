import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Factory, Building2, Store, Heart, GraduationCap, ExternalLink, CheckCircle } from "lucide-react";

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

  const erpSolutions = [
    {
      icon: Factory,
      title: "Manufacturing ERP",
      description: "Streamline your manufacturing operations with comprehensive production planning and control.",
      features: [
        "Production Planning & Scheduling",
        "Inventory Management & Control",
        "Quality Control & Assurance",
        "Supply Chain Integration",
        "Real-time Analytics & Reporting",
      ],
      demoLink: "https://www.rexoerp.com/request-demo",
    },
    {
      icon: Building2,
      title: "Construction ERP",
      description: "Manage projects, resources, and costs effectively with our construction-focused ERP solution.",
      features: [
        "Project Management & Tracking",
        "Resource Allocation & Planning",
        "Cost Tracking & Budget Control",
        "Equipment Management",
        "Compliance & Safety Monitoring",
      ],
      demoLink: "https://www.rexoerp.com/request-demo",
    },
    {
      icon: Store,
      title: "Retail ERP",
      description: "Optimize retail operations with integrated POS, inventory, and customer management systems.",
      features: [
        "Point of Sale Integration",
        "Multi-location Inventory Tracking",
        "Customer Relationship Management",
        "Multi-channel Sales Support",
        "Sales Analytics & Insights",
      ],
      demoLink: "https://www.rexoerp.com/request-demo",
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
      demoLink: "https://www.rexoerp.com/request-demo",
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
      demoLink: "https://www.rexocampus.com/request-demo",
    },
  ];

  return (
    <section id="erp" ref={sectionRef} className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-sm font-semibold text-primary mb-3 uppercase tracking-wide">
            ERP Systems
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Industry-Specific ERP Solutions
          </h3>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Powerful enterprise resource planning systems tailored to your industry's unique needs and challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {erpSolutions.map((erp, index) => {
            const Icon = erp.icon;
            return (
              <Card
                key={index}
                className={`transition-all duration-700 hover-elevate active-elevate-2 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`card-erp-${erp.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2">{erp.title}</CardTitle>
                      <p className="text-muted-foreground text-base">{erp.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {erp.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-card-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="default"
                    className="w-full mt-4"
                    asChild
                    data-testid={`button-demo-${erp.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <a href={erp.demoLink} target="_blank" rel="noopener noreferrer">
                      Request Demo
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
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
