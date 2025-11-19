import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Smartphone, Globe, ShoppingCart, Palette, Zap } from "lucide-react";

const SoftwareSolutions = () => {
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

  const solutions = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom web applications built with modern frameworks like React, Vue, and Angular. From enterprise portals to customer-facing platforms with responsive design.",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android. Seamless user experiences with offline capabilities and push notifications.",
    },
    {
      icon: Globe,
      title: "Custom Software",
      description: "Tailored software solutions designed to meet your unique business requirements. Full-stack development with scalable architecture and modern tech stacks.",
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Development",
      description: "Complete e-commerce platforms with payment gateway integration, inventory management, and analytics. Built for conversion and growth.",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "User-centered design with intuitive interfaces and engaging experiences. From wireframes to pixel-perfect implementations that users love.",
    },
    {
      icon: Zap,
      title: "API Integration",
      description: "Seamless integration with third-party services, payment gateways, CRM systems, and business tools. RESTful and GraphQL API development.",
    },
  ];

  return (
    <section id="software" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-sm font-semibold text-primary mb-3 uppercase tracking-wide">
            Software Solutions
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Transform Your Digital Presence
          </h3>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Custom software development services that bring your vision to life with cutting-edge technology and best practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <Card
                key={index}
                className={`transition-all duration-700 hover-elevate active-elevate-2 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`card-software-${solution.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{solution.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {solution.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SoftwareSolutions;
