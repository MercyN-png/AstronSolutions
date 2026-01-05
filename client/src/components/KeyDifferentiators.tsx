import { useEffect, useState, useRef } from "react";
import { Award, Zap, Clock, TrendingUp, Users, Target, Sparkles } from "lucide-react";

const KeyDifferentiators = () => {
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

  const differentiators = [
    {
      icon: Award,
      title: "Certified Experts",
      description: "Industry-certified professionals with extensive experience in enterprise technology solutions",
    },
    {
      icon: Zap,
      title: "Rapid Implementation",
      description: "14-day deployment process with minimal disruption to your business operations",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock technical support ensuring your systems run smoothly at all times",
    },
    {
      icon: TrendingUp,
      title: "ROI-Focused",
      description: "Data-driven solutions designed to maximize return on investment and business growth",
    },
    {
      icon: Users,
      title: "15+ Years Experience",
      description: "Proven track record serving 500+ clients across diverse industries globally",
    },
    {
      icon: Target,
      title: "Strategic Consulting",
      description: "Methodical requirement mapping approach for precise alignment with business goals",
    },
  ];

  return (
    <section id="services" ref={sectionRef} className="py-20 bg-gray-50/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#009999]/10 text-[#009999] text-sm font-medium mb-4">
            <Sparkles className="h-4 w-4" />
            Why Choose Astron
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            What Sets Us Apart
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our commitment to excellence and innovation drives everything we do. Experience the Astron advantage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`text-center transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`differentiator-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="w-16 h-16 bg-[#009999]/10 rounded-md flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-8 w-8 text-[#009999]" />
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyDifferentiators;