import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Phone, MapPin, Clock, Loader2, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSubmissionSchema, type InsertContactSubmission } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      message: "",
    },
  });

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

  const sendViaMailto = (data: InsertContactSubmission) => {
    setIsSending(true);
    
    // Prepare email content
    const subject = encodeURIComponent("New Message from Astron Computers Website");
    const body = encodeURIComponent(`Message: ${data.message}\n\n---\nSubmitted via Astron Computers Website`);
    
    // Open email client with pre-filled message
    window.location.href = `mailto:mail@astroncomputers.com?subject=${subject}&body=${body}`;
    
    // Reset sending state after a short delay
    setTimeout(() => {
      setIsSending(false);
      form.reset();
      toast({
        title: "Email client opened!",
        description: "Please complete sending the message from your email client.",
        duration: 5000,
      });
    }, 1000);
  };

  const onSubmit = async (data: InsertContactSubmission) => {
    sendViaMailto(data);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#009999]/10 text-[#009999] text-sm font-medium mb-4">
            <Sparkles className="h-4 w-4" />
           Get In Touch
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Let's Discuss Your Project
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to transform your business with cutting-edge technology? Contact us today for a free consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-800">Send us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700">Message *</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us about your project requirements..."
                              className="min-h-[120px] border-gray-300"
                              data-testid="textarea-message"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full bg-[#009999] text-white hover:bg-[#008888]"
                      disabled={isSending}
                      data-testid="button-submit-contact"
                    >
                      {isSending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Opening Email Client...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          <div
            className={`space-y-8 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <div>
              <h4 className="text-2xl font-semibold text-gray-800 mb-6">Contact Information</h4>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#009999]/10 rounded-md flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-[#009999]" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-1">Business Hours</h5>
                    <p className="text-gray-600">
                      Monday - Friday: 8:30 AM - 5:30 PM EAT<br />
                      Saturday: 9:00 AM - 1PM EAT<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#009999]/10 rounded-md flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-[#009999]" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-1">Phone</h5>
                    <a
                      href="tel:+254722809507"
                      className="text-[#009999] hover:underline"
                      data-testid="link-phone"
                    >
                      +254 722 809507
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#009999]/10 rounded-md flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-[#009999]" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-1">Email</h5>
                    <a
                      href="mailto:mail@astroncomputers.com"
                      className="text-[#009999] hover:underline"
                      data-testid="link-email"
                    >
                      mail@astroncomputers.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#009999]/10 rounded-md flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-[#009999]" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-1">Office Location</h5>
                    <Card className="bg-gray-50/50 border-gray-200">
                      <CardContent className="p-6">
                        <div className="aspect-video bg-gray-100 rounded-md overflow-hidden">
                          <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.813356317366!2d36.8295586!3d-1.3050429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1126d0f11501%3A0x2df430be8392eaaf!2sAstron%20Computers%20Limited!5e0!3m2!1sen!2sus!4v1744301934864!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Location Map for Astron Computers Limited"
                          >
                          </iframe>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;