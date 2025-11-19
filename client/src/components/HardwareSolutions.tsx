import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Server, Network, Database, Cpu, HardDrive } from "lucide-react";

const HardwareSolutions = () => {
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
      icon: Cloud,
      title: "Cloud Computing",
      description: "Scalable cloud infrastructure solutions with multi-cloud support, hybrid deployments, and enterprise-grade security for seamless digital transformation.",
    },
    {
      icon: Server,
      title: "Server Infrastructure",
      description: "High-performance enterprise servers, blade systems, and rack solutions optimized for reliability, redundancy, and maximum uptime.",
    },
    {
      icon: Network,
      title: "Network Solutions",
      description: "Advanced networking equipment including switches, routers, firewalls, and load balancers for secure, high-speed connectivity.",
    },
    {
      icon: Database,
      title: "Data Storage",
      description: "Enterprise storage solutions with SAN, NAS, and object storage options featuring data deduplication and disaster recovery capabilities.",
    },
    {
      icon: Cpu,
      title: "Edge Computing",
      description: "Deploy computing resources at the network edge for reduced latency, real-time processing, and improved performance for IoT applications.",
    },
    {
      icon: HardDrive,
      title: "Backup & Recovery",
      description: "Comprehensive backup solutions with automated scheduling, incremental backups, and rapid recovery options to protect critical business data.",
    },
  ];

  return (
    <section id="hardware" ref={sectionRef} className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-sm font-semibold text-primary mb-3 uppercase tracking-wide">
            Hardware Solutions
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Enterprise-Grade Infrastructure
          </h3>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Powerful hardware solutions designed to support your business operations with reliability, scalability, and cutting-edge performance.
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
                data-testid={`card-hardware-${solution.title.toLowerCase().replace(/\s+/g, '-')}`}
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

export default HardwareSolutions;
