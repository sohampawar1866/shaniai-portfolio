import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Instagram, Twitter, Github, Linkedin, Send } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import FloatingCube from "./FloatingCube";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const sectionRef = useScrollAnimation();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", botcheck: "" });
  const [sending, setSending] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const loadingMessages = [
    "Connecting to server...",
    "Securing data...",
    "Sending your message...",
    "Almost there...",
    "Finalizing..."
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Honeypot check (Spam Protection)
    if (form.botcheck) {
      // Pretend to send
      setSending(true);
      setTimeout(() => {
        setSending(false);
        toast({ title: "Message sent!", description: "Thanks for reaching out." });
        setForm({ name: "", email: "", phone: "", message: "", botcheck: "" });
      }, 1000);
      return;
    }

    // 2. Rate Limit check (1 minute cooldown)
    const lastSent = localStorage.getItem("lastContactSent");
    if (lastSent && Date.now() - parseInt(lastSent) < 60000) {
      toast({
        title: "Whoa, slow down!",
        description: "Please wait a minute before sending another message.",
        variant: "destructive",
      });
      return;
    }

    // Phone validation
    const phoneRegex = /^[0-9+\-\s]+$/;
    if (!phoneRegex.test(form.phone)) {
      toast({
        title: "Invalid Phone Number",
        description: "Please enter a valid phone number (digits, +, -, spaces only).",
        variant: "destructive",
      });
      return;
    }

    setSending(true);
    setLoadingStep(0);

    // Cycle through loading messages
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
    }, 800);

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS configuration is missing. Please check your .env file.");
      }

      const templateParams = {
        from_name: form.name,
        from_email: form.email,
        phone: form.phone,
        message: form.message,
        to_name: "Soham",
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      // Set rate limit timestamp
      localStorage.setItem("lastContactSent", Date.now().toString());

      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setForm({ name: "", email: "", phone: "", message: "", botcheck: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast({
        title: "Error sending message",
        description: "Please try again later or contact me directly via email/phone.",
        variant: "destructive",
      });
    } finally {
      clearInterval(interval);
      setSending(false);
      setLoadingStep(0);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-12 md:py-24 overflow-hidden">
      <FloatingCube size={40} className="top-16 right-[5%]" />
      <FloatingCube size={30} className="bottom-24 left-[8%]" variant="slow" hideOnMobile />

      <div className="container mx-auto px-6 md:px-16">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Left info */}
          <div className="scroll-left flex-1">
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
              Get a <span className="text-primary">Quote</span>
            </h2>
            <p className="text-muted-foreground mb-8 text-lg max-w-md">
              Have a project in mind? Let's work together to build something amazing.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail size={18} className="text-primary" />
                <span>soham@shaniai.tech</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Phone size={18} className="text-primary" />
                <span>+91 80871 67841</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin size={18} className="text-primary" />
                <span>Pune, India</span>
              </div>
            </div>

            <div className="flex gap-4">
              {[
                { icon: Instagram, href: "https://www.instagram.com/sohampawar1866/" },
                { icon: Twitter, href: "https://x.com/SohamPawar1866" },
                { icon: Github, href: "https://github.com/sohampawar1866" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/sohampawar1866/" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div className="scroll-right flex-1">
            <form onSubmit={handleSubmit} className="bg-card rounded-xl border border-border p-5 md:p-8 space-y-5">
              {/* Honeypot field - hidden from humans */}
              <input
                type="text"
                name="botcheck"
                value={form.botcheck}
                onChange={(e) => setForm({ ...form, botcheck: e.target.value })}
                style={{ display: 'none' }}
                autoComplete="off"
              />

              <input
                type="text"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <input
                type="tel"
                placeholder="Your Phone"
                value={form.phone}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^[0-9+\-\s]*$/.test(val)) {
                    setForm({ ...form, phone: val });
                  }
                }}
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <textarea
                placeholder="Your Message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
              />
              <button
                type="submit"
                disabled={sending}
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:bg-primary/80 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? (
                  <span className="animate-pulse">{loadingMessages[loadingStep]}</span>
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
