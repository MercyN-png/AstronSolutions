import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Shield, 
  Cloud, 
  Lock, 
  Eye, 
  Mail, 
  AlertTriangle,
  Database,
  Users,
  FileSearch,
  Building,
  Smartphone,
  Server,
  Wifi,
  Key,
  ChevronRight,
  Check,
  ArrowUpRight,
   Sparkles 
} from "lucide-react";

const SoftwareSolutions = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("cybersecurity");
  const [hoveredCards, setHoveredCards] = useState<number[]>([]);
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

  // Animation for tab switching
  const [isTabTransitioning, setIsTabTransitioning] = useState(false);
  
  const handleTabChange = (tab: string) => {
    if (tab === activeTab) return;
    
    setIsTabTransitioning(true);
    setTimeout(() => {
      setActiveTab(tab);
      setIsTabTransitioning(false);
      setHoveredCards([]); // Reset hover states
    }, 200);
  };

  const cybersecurityServices = [
    {
      icon: Shield,
      title: "Network & Infrastructure Security",
      description: "Secure your IT infrastructure against unauthorized access, malware, and attacks.",
      features: [
        "Firewall installation & configuration",
        "Network segmentation & access control",
        "Secure VPN setup for remote access",
        "Intrusion detection & prevention (IDS/IPS)",
        "Secure Wi-Fi configuration"
      ],
      cta: "Secure Your Network"
    },
    {
      icon: Smartphone,
      title: "Endpoint & Device Protection",
      description: "Protect all user devices across your organization with comprehensive security.",
      features: [
        "Antivirus & anti-malware solutions",
        "Endpoint Detection & Response (EDR)",
        "Device security policies enforcement",
        "Patch management & vulnerability mitigation",
        "Mobile device security"
      ],
      cta: "Protect Devices"
    },
    {
      icon: Database,
      title: "Cloud & Data Security",
      description: "Secure your data whether it's on-premises or in the cloud.",
      features: [
        "Cloud firewall & security gateway setup",
        "Secure cloud access controls",
        "Data encryption & access policies",
        "Secure backup & disaster recovery planning",
        "Cloud compliance management"
      ],
      cta: "Secure Your Data"
    },
    {
      icon: Mail,
      title: "Email & User Security",
      description: "Strengthen the human layer - often the weakest link in security.",
      features: [
        "Email security & anti-phishing protection",
        "Advanced spam filtering",
        "Domain protection & DKIM/DMARC",
        "User access controls & password policies",
        "Security awareness training"
      ],
      cta: "Enhance Email Security"
    },
    {
      icon: Eye,
      title: "Security Audits & Assessments",
      description: "Identify weaknesses before attackers do with comprehensive audits.",
      features: [
        "Network & system vulnerability scanning",
        "Firewall & security policy review",
        "User access & privilege analysis",
        "Compliance checks (ISO 27001, HIPAA)",
        "Risk rating & remediation roadmap"
      ],
      cta: "Schedule an Audit"
    },
    {
      icon: AlertTriangle,
      title: "Incident Response & Recovery",
      description: "Fast action when security incidents occur to minimize damage.",
      features: [
        "Incident investigation & containment",
        "Malware removal & system cleanup",
        "Data recovery support",
        "Post-incident security hardening",
        "Prevention planning & lessons learned"
      ],
      cta: "Emergency Response"
    }
  ];

  const cloudSolutions = [
    {
      icon: Cloud,
      title: "Cloud Networking Solutions",
      description: "Modernize your IT infrastructure with cloud-based networking services.",
      features: [
        "Cloud-Based Network Management",
        "Hybrid Cloud Integration",
        "Cloud VPN & Remote Access",
        "Cloud Storage & Backup",
        "Cloud Firewalls & Security Gateways"
      ],
      benefits: [
        "Reduced Hardware Costs",
        "Remote Scalability",
        "Real-Time Monitoring & Alerts",
        "24/7 Uptime Guarantee"
      ],
      cta: "Explore Cloud Solutions"
    },
    {
      icon: Server,
      title: "Hybrid Cloud Management",
      description: "Combine local infrastructure with cloud resources for flexibility.",
      features: [
        "Multi-cloud strategy planning",
        "Workload migration services",
        "Cost optimization & monitoring",
        "Disaster recovery planning",
        "Performance optimization"
      ],
      cta: "Optimize Cloud Strategy"
    },
    {
      icon: Database,
      title: "Cloud Storage & Backup",
      description: "Reliable data storage with redundancy and recovery features.",
      features: [
        "Automated backup scheduling",
        "Data deduplication",
        "Cross-region replication",
        "Version control & retention",
        "Fast recovery options"
      ],
      cta: "Backup Solutions"
    }
  ];

  const securityConsultancy = [
    {
      icon: Building,
      title: "Security Consultancy",
      description: "Expert security consultancy tailored to your organization's needs.",
      features: [
        "Security architecture planning",
        "CCTV & access control system blueprinting",
        "Incident response planning",
        "Digital-physical security integration",
        "Vendor-neutral technology recommendations"
      ],
      cta: "Talk to a Consultant"
    }
  ];

  // Animation variants
  const getCardAnimation = (index: number) => {
    const baseDelay = 100;
    const delay = index * baseDelay;
    
    return {
      transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.95)',
      opacity: isVisible ? 1 : 0
    };
  };

  const getFeatureAnimation = (index: number) => {
    const delay = index * 50;
    return {
      transition: `all 0.3s ease ${delay}ms`,
      transform: hoveredCards.includes(index) ? 'translateX(5px)' : 'translateX(0)',
      opacity: hoveredCards.includes(index) ? 1 : 0.9
    };
  };

  return (
    <section id="software" ref={sectionRef} className="py-20 bg-gray-50/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header Section with enhanced animation */}
        <div
          className={`text-center mb-12 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#009999]/10 text-[#009999] text-sm font-medium mb-4">
            <Sparkles className="h-4 w-4" />
            Software Solutions
          </div>
          <div className="overflow-hidden">
            <h3 
              className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 transition-all duration-1000"
              style={{
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                opacity: isVisible ? 1 : 0,
                transitionDelay: '100ms'
              }}
            >
              Secure & Scalable Digital Solutions
            </h3>
          </div>
          
          <div className="overflow-hidden">
            <p 
              className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 transition-all duration-1000"
              style={{
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                opacity: isVisible ? 1 : 0,
                transitionDelay: '200ms'
              }}
            >
              Comprehensive cybersecurity, cloud solutions, and software services to protect and transform your business.
            </p>
          </div>
          
          {/* Navigation Tabs with enhanced hover */}
          <div 
            className="flex flex-wrap justify-center gap-2 mb-8 transition-all duration-500"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
              transitionDelay: '300ms'
            }}
          >
            {["cybersecurity", "cloud", "consultancy"].map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 relative overflow-hidden group ${
                  activeTab === tab
                    ? "bg-[#009999] text-white shadow-lg"
                    : "bg-white text-gray-800 hover:bg-gray-100 hover:shadow-md"
                }`}
              >
                <span className="relative z-10">
                  {tab === "cybersecurity" ? "Cybersecurity" : 
                   tab === "cloud" ? "Cloud Solutions" : "Security Consultancy"}
                </span>
                {/* Hover effect */}
                <div className={`absolute inset-0 bg-gradient-to-r from-[#009999]/20 to-transparent transition-transform duration-300 ${
                  activeTab === tab ? 'translate-x-0' : '-translate-x-full group-hover:translate-x-0'
                }`} />
              </button>
            ))}
          </div>
        </div> {/* This was the missing closing div for the header section */}

        {/* Tab Content with smooth transition */}
        <div 
          className={`transition-all duration-500 ${
            isTabTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}
        >
          {/* Cybersecurity Services */}
          {activeTab === "cybersecurity" && (
            <div>
              <div 
                className="mb-10 transition-all duration-700"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
                }}
              >
                <h4 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                  Comprehensive Cybersecurity Services
                </h4>
                <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
                  Protect your business from evolving cyber threats with our multi-layered security approach.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cybersecurityServices.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <Card
                      key={index}
                      className="border-gray-200/50 hover:border-[#009999]/30 transition-all duration-300 group hover:shadow-xl hover:-translate-y-1"
                      style={getCardAnimation(index)}
                      onMouseEnter={() => setHoveredCards(prev => [...prev, index])}
                      onMouseLeave={() => setHoveredCards(prev => prev.filter(i => i !== index))}
                    >
                      <CardHeader className="relative">
                        {/* Animated icon hover */}
                        <div className="w-12 h-12 bg-[#009999]/10 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#009999]/20">
                          <Icon className="h-6 w-6 text-[#009999] transition-transform duration-300 group-hover:scale-110" />
                        </div>
                        
                        {/* Floating arrow on hover */}
                        <ArrowUpRight className="absolute top-6 right-6 h-4 w-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        
                        <CardTitle className="text-xl mb-2 transition-colors duration-300 group-hover:text-[#009999] text-gray-800">
                          {service.title}
                        </CardTitle>
                        <CardDescription className="text-sm text-gray-600">
                          {service.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <h5 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">
                            Services Include:
                          </h5>
                          <ul className="space-y-2">
                            {service.features.slice(0, 3).map((feature, idx) => (
                              <li 
                                key={idx} 
                                className="flex items-start text-sm transition-all duration-300 hover:text-gray-800 text-gray-600"
                                style={getFeatureAnimation(idx)}
                              >
                                <span className="text-[#009999] mr-2 transition-transform duration-300 group-hover:scale-125">•</span>
                                <span className="transition-all duration-300 group-hover:pl-1">{feature}</span>
                              </li>
                            ))}
                            {service.features.length > 3 && (
                              <li 
                                className="text-xs text-gray-500 transition-all duration-300 hover:text-[#009999]"
                                style={getFeatureAnimation(3)}
                              >
                                + {service.features.length - 3} more services
                              </li>
                            )}
                          </ul>
                          <button className="w-full mt-4 px-4 py-2 bg-[#009999] text-white text-sm font-medium rounded-md hover:bg-[#008888] transition-all duration-300 group-hover:shadow-md group-hover:scale-[1.02]">
                            {service.cta}
                          </button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Cloud Solutions */}
          {activeTab === "cloud" && (
            <div>
              <div 
                className="mb-10 transition-all duration-700"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transitionDelay: '100ms'
                }}
              >
                <h4 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                  Scalable Cloud Networking Solutions
                </h4>
                <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
                  Modernize your IT infrastructure with cloud services that support remote work, data accessibility, and seamless scalability.
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {cloudSolutions.map((solution, index) => {
                  const Icon = solution.icon;
                  return (
                    <Card
                      key={index}
                      className="border-gray-200/50 hover:border-[#009999]/30 transition-all duration-300 group hover:shadow-xl hover:-translate-y-1"
                      style={getCardAnimation(index)}
                      onMouseEnter={() => setHoveredCards(prev => [...prev, index])}
                      onMouseLeave={() => setHoveredCards(prev => prev.filter(i => i !== index))}
                    >
                      <CardHeader>
                        <div className="w-12 h-12 bg-[#009999]/10 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#009999]/20">
                          <Icon className="h-6 w-6 text-[#009999] transition-transform duration-300 group-hover:scale-110" />
                        </div>
                        <CardTitle className="text-xl mb-2 transition-colors duration-300 group-hover:text-[#009999] text-gray-800">
                          {solution.title}
                        </CardTitle>
                        <CardDescription className="text-sm text-gray-600">
                          {solution.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-semibold text-sm text-gray-500 uppercase tracking-wide mb-2">
                              Offerings:
                            </h5>
                            <ul className="space-y-1">
                              {solution.features.map((feature, idx) => (
                                <li 
                                  key={idx} 
                                  className="flex items-start text-sm transition-all duration-300 hover:text-gray-800 text-gray-600"
                                  style={getFeatureAnimation(idx)}
                                >
                                  <span className="text-[#009999] mr-2 transition-transform duration-300 group-hover:scale-125">✓</span>
                                  <span className="transition-all duration-300 group-hover:pl-1">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          {solution.benefits && (
                            <div className="pt-4 border-t border-gray-200/30 transition-all duration-300 group-hover:border-[#009999]/20">
                              <h5 className="font-semibold text-sm text-gray-500 uppercase tracking-wide mb-2">
                                Benefits:
                              </h5>
                              <ul className="space-y-1">
                                {solution.benefits.map((benefit, idx) => (
                                  <li 
                                    key={idx} 
                                    className="text-sm text-[#009999] transition-all duration-300 hover:pl-1"
                                    style={getFeatureAnimation(idx)}
                                  >
                                    {benefit}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          
                          <button className="w-full mt-4 px-4 py-2 bg-[#009999] text-white text-sm font-medium rounded-md hover:bg-[#008888] transition-all duration-300 group-hover:shadow-md group-hover:scale-[1.02]">
                            {solution.cta}
                          </button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Security Consultancy */}
          {activeTab === "consultancy" && (
            <div>
              <div 
                className="mb-10 transition-all duration-700"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transitionDelay: '100ms'
                }}
              >
                <h4 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                  Expert Security Consultancy
                </h4>
                <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
                  Security is not one-size-fits-all. Our consultants design integrated security strategies based on your organization's specific needs.
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {securityConsultancy.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <Card
                      key={index}
                      className="border-gray-200/50 hover:border-[#009999]/30 transition-all duration-300 group hover:shadow-xl hover:-translate-y-1"
                      style={getCardAnimation(index)}
                      onMouseEnter={() => setHoveredCards(prev => [...prev, index])}
                      onMouseLeave={() => setHoveredCards(prev => prev.filter(i => i !== index))}
                    >
                      <CardHeader>
                        <div className="w-12 h-12 bg-[#009999]/10 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#009999]/20">
                          <Icon className="h-6 w-6 text-[#009999] transition-transform duration-300 group-hover:scale-110" />
                        </div>
                        <CardTitle className="text-2xl mb-3 transition-colors duration-300 group-hover:text-[#009999] text-gray-800">
                          {service.title}
                        </CardTitle>
                        <CardDescription className="text-base text-gray-600">
                          {service.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-semibold text-sm text-gray-500 uppercase tracking-wide mb-3">
                              Our Consultancy Services:
                            </h5>
                            <ul className="space-y-2">
                              {service.features.map((feature, idx) => (
                                <li 
                                  key={idx} 
                                  className="flex items-start transition-all duration-300 hover:text-gray-800 text-gray-600"
                                  style={getFeatureAnimation(idx)}
                                >
                                  <span className="text-[#009999] mr-2 transition-transform duration-300 group-hover:scale-125">•</span>
                                  <span className="text-sm transition-all duration-300 group-hover:pl-1">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="bg-gray-100/30 rounded-lg p-4 transition-all duration-300 group-hover:bg-gray-100/40">
                            <h5 className="font-semibold text-sm text-gray-500 uppercase tracking-wide mb-2">
                              Our Process:
                            </h5>
                            <ol className="space-y-2 text-sm">
                              {["Initial consultation & requirements gathering", "Site evaluation & threat modeling", "Custom security strategy presentation", "Implementation support & ongoing guidance"].map((step, idx) => (
                                <li 
                                  key={idx} 
                                  className="flex items-start transition-all duration-300 hover:text-gray-800 text-gray-600"
                                  style={getFeatureAnimation(idx)}
                                >
                                  <span className="bg-[#009999] text-white text-xs rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                                    {idx + 1}
                                  </span>
                                  <span className="transition-all duration-300 group-hover:pl-1">{step}</span>
                                </li>
                              ))}
                            </ol>
                          </div>
                          
                          <button className="w-full mt-4 px-4 py-3 bg-[#009999] text-white font-medium rounded-md hover:bg-[#008888] transition-all duration-300 group-hover:shadow-md group-hover:scale-[1.02]">
                            {service.cta}
                          </button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                
                {/* Security Equipment Sales */}
                <Card
                  className="border-gray-200/50 hover:border-[#009999]/30 transition-all duration-300 group hover:shadow-xl hover:-translate-y-1"
                  style={getCardAnimation(1)}
                  onMouseEnter={() => setHoveredCards(prev => [...prev, 1])}
                  onMouseLeave={() => setHoveredCards(prev => prev.filter(i => i !== 1))}
                >
                  <CardHeader>
                    <div className="w-12 h-12 bg-[#009999]/10 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#009999]/20">
                      <Shield className="h-6 w-6 text-[#009999] transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <CardTitle className="text-2xl mb-3 transition-colors duration-300 group-hover:text-[#009999] text-gray-800">
                      Security Equipment
                    </CardTitle>
                    <CardDescription className="text-base text-gray-600">
                      Advanced security hardware from leading manufacturers for comprehensive protection.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <h5 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">
                        Equipment Range:
                      </h5>
                      <ul className="space-y-2">
                        {["CCTV Systems – HD/IP cameras, DVRs/NVRs", "Biometric Access Control – Fingerprint, facial recognition", "Intrusion Detection Systems", "Fire & Smoke Detection Systems"].map((item, idx) => (
                          <li 
                            key={idx} 
                            className="flex items-start text-sm transition-all duration-300 hover:text-gray-800 text-gray-600"
                            style={getFeatureAnimation(idx)}
                          >
                            <span className="text-[#009999] mr-2 transition-transform duration-300 group-hover:scale-125">•</span>
                            <span className="transition-all duration-300 group-hover:pl-1">{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4">
                        <p className="text-sm text-gray-500 mb-2 transition-colors duration-300 group-hover:text-gray-700">
                          Brands: Hikvision, Dahua, Honeywell
                        </p>
                        <button className="w-full px-4 py-2 border border-[#009999] text-[#009999] font-medium rounded-md hover:bg-[#009999]/10 transition-all duration-300 group-hover:shadow-md group-hover:scale-[1.02]">
                          Explore Security Equipment
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>

        {/* CTA Section with enhanced animation */}
        <div 
          className={`text-center mt-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: '500ms' }}
        >
          <div className="bg-white border border-gray-200 rounded-2xl p-8 md:p-10 transition-all duration-500 hover:border-[#009999]/50 hover:shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 transition-colors duration-300 hover:text-[#009999]">
              Need a Custom Security Assessment?
            </h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto transition-colors duration-300 hover:text-gray-700/80">
              Get a comprehensive security evaluation tailored to your organization's specific risks and compliance requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-[#009999] text-white font-semibold rounded-lg hover:bg-[#008888] transition-all duration-300 hover:scale-105 hover:shadow-lg">
                 Request Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SoftwareSolutions;