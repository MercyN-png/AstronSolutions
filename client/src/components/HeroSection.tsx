import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

// Import your actual different background images
import image1 from "@assets/generated_images/Hero_tech_data_center_95732238.png";
import image2 from "@assets/generated_images/Tech_pattern_background_9268d698.png";
import image3 from "@assets/generated_images/Hero_tech_data_center_95732238.png";
import image4 from "@assets/generated_images/Tech_pattern_background_9268d698.png";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [typedText1, setTypedText1] = useState("");
  const [typedText2, setTypedText2] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  
  // Use different images
  const images = [image1, image2, image3, image4];
  const fullText1 = "Empowering Your Business with";
  const fullText2 = "Cutting-Edge IT Solutions";
  const typingSpeed = 50;
  const deletingSpeed = 30;
  
  // Continuous typing cycle phases
  const typingCycle = [
    { text: fullText1, setter: setTypedText1, line: 1 },
    { text: fullText2, setter: setTypedText2, line: 2 }
  ];

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    
    // Preload images
    const imagePromises = images.map(src => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = src;
        img.onload = resolve;
        img.onerror = reject;
      });
    });
    
    Promise.all(imagePromises).then(() => {
      setImagesLoaded(true);
    });
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Continuous typewriter effect
  useEffect(() => {
    if (!imagesLoaded) return;

    let currentIndex = 0;
    let isTyping = true;
    let currentLine = 0;
    let isDeleting = false;
    let timeout: NodeJS.Timeout;

    const typeText = () => {
      const currentPhase = typingCycle[currentLine];
      
      if (isTyping && !isDeleting) {
        if (currentIndex <= currentPhase.text.length) {
          currentPhase.setter(currentPhase.text.substring(0, currentIndex));
          currentIndex++;
          timeout = setTimeout(typeText, typingSpeed);
        } else {
          isDeleting = true;
          timeout = setTimeout(typeText, 2000);
        }
      } else if (isDeleting) {
        if (currentIndex >= 0) {
          currentPhase.setter(currentPhase.text.substring(0, currentIndex));
          currentIndex--;
          timeout = setTimeout(typeText, deletingSpeed);
        } else {
          isDeleting = false;
          currentLine = (currentLine + 1) % typingCycle.length;
          currentIndex = 0;
          timeout = setTimeout(typeText, 500);
        }
      }
    };

    const startTimeout = setTimeout(() => {
      typeText();
    }, 1000);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(timeout);
    };
  }, [imagesLoaded]);

  // Image rotation effect
  useEffect(() => {
    if (!imagesLoaded) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 10000); // 10 seconds per image
    
    return () => clearInterval(interval);
  }, [imagesLoaded]);

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById("hardware");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* GENTLE ZOOM-OUT Background Images */}
     <div className="absolute inset-0 z-0">
  {images.map((image, index) => (
    <div
      key={index}
      className="absolute inset-0"
      style={{
        transform: `translateY(${scrollY * 0.5}px)`,
        opacity: index === currentImageIndex ? 1 : 0,
        transition: 'opacity 4000ms cubic-bezier(0.4, 0, 0.2, 1)',
        zIndex: index === currentImageIndex ? 10 : 0,
      }}
    >
      <img
        src={image}
        alt={`Tech background ${index + 1}`}
        className="w-full h-full object-cover brightness-90 contrast-105"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
    </div>
  ))}
</div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "100ms" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#009999]/20 border border-[#009999]/30 rounded-full mb-6 backdrop-blur-sm">
            <Sparkles className="h-5 w-4 text-white animate-pulse" />
            <span className="text-sm font-medium text-white">Enterprise Technology Solutions</span>
          </div>
        </div>

        <div className="mb-6 min-h-[200px] flex flex-col justify-center">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
            data-testid="text-hero-headline"
            style={{ fontFeatureSettings: '"liga" 1, "calt" 1' }}
          >
            <div className="mb-3 h-16 sm:h-20 flex items-center justify-center">
              <span className="text-white bg-black/30 backdrop-blur-sm px-4 py-2 rounded-lg min-w-[400px] min-h-[60px] flex items-center justify-center">
                {typedText1}
                <span className="inline-block w-[2px] h-12 sm:h-14 ml-1 bg-[#009999] animate-blink"></span>
              </span>
            </div>
            
            <div className="h-16 sm:h-20 flex items-center justify-center">
              <span className="text-[#009999] bg-clip-text bg-gradient-to-r from-[#009999] via-[#00aaaa] to-[#00bbbb] bg-black/30 backdrop-blur-sm px-4 py-2 rounded-lg min-w-[400px] min-h-[60px] flex items-center justify-center">
                {typedText2}
                <span className="inline-block w-[2px] h-12 sm:h-14 ml-1 bg-[#009999] animate-blink"></span>
              </span>
            </div>
          </h1>
        </div>

        <p
          className={`text-lg sm:text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "300ms" }}
          data-testid="text-hero-subtitle"
        >
          <span className="bg-black/30 backdrop-blur-sm px-4 py-2 rounded-lg">
            From cloud infrastructure to enterprise ERP systems, we deliver cutting-edge solutions
            that drive digital transformation and accelerate business growth.
          </span>
        </p>

        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          <Button
            size="lg"
            onClick={scrollToServices}
            className="group min-w-[200px] h-12 bg-gradient-to-r from-[#009999] to-[#006666] hover:from-[#006666] hover:to-[#009999] shadow-lg hover:shadow-xl transition-all duration-300 text-white"
            data-testid="button-get-started"
          >
            Get Started
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={scrollToContact}
            className="min-w-[200px] h-12 bg-black/30 backdrop-blur-sm border-2 border-white hover:bg-[#009999]/20 hover:border-[#009999] text-white transition-all duration-300"
            data-testid="button-hero-request-demo"
          >
            Request Demo
          </Button>
        </div>

        <div className="flex justify-center gap-3 mt-12">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-4 h-4 rounded-full transition-all duration-1000 hover:scale-125 backdrop-blur-sm ${
                index === currentImageIndex 
                  ? "bg-[#009999] scale-125 shadow-lg shadow-[#009999]/30" 
                  : "bg-[#009999]/30 hover:bg-[#009999]/50"
              }`}
              aria-label={`View image ${index + 1}`}
            />
          ))}
        </div>

        <div
          className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "500ms" }}
        >
          {[
            { number: "500+", label: "Clients Served" },
            { number: "99.9%", label: "Uptime SLA" },
            { number: "24/7", label: "Support" },
            { number: "15+", label: "Years Experience" },
          ].map((stat, index) => (
            <div 
              key={index} 
              className="text-center p-4 bg-black/30 backdrop-blur-sm rounded-lg border border-white/20 hover:bg-black/40 transition-all duration-300"
              data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#009999] mb-1">
                {stat.number}
              </div>
              <div className="text-xs sm:text-sm text-white/90 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
        
        .min-w-\[400px\] {
          min-width: 400px;
        }
        
        .min-h-\[60px\] {
          min-height: 60px;
        }
        
        @media (max-width: 640px) {
          .min-w-\[400px\] {
            min-width: 300px;
          }
        }
        
        /* Force smooth zoom transitions */
        .transition-all {
          transition-property: all !important;
          transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important;
        }
      `}</style>
    </div>
  );
};

export default HeroSection;