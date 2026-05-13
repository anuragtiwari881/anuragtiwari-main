import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Send } from "lucide-react";
import profileImg from "@/assets/profile.png";
import ResumeModal from "./ResumeModal";

const HeroSection = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-hero bg-dots overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-accent/10 blur-[100px] pointer-events-none" />

      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 pt-24 pb-16">
        {/* Text */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-medium mb-2 tracking-wider uppercase text-sm">
            Welcome to my portfolio
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            <span className="text-gradient">ANURAG TIWARI</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mb-8">
            Data Analytics undergraduate skilled in Python, SQL, and Power BI,
            with hands-on experience in data cleaning, visualization, and
            predictive modeling.
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:glow-primary transition-all duration-300 hover:scale-105"
            >
              View Projects <ArrowDown size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary/50 text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-105"
            >
              Contact Me <Send size={16} />
            </a>
            <button
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300 hover:scale-105"
            >
              Resume
            </button>
          </div>
        </motion.div>

        {/* Profile */}
        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-primary/30 glow-primary">
              <img
                src={profileImg}
                alt="Anurag Tiwari"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-3 rounded-full border border-primary/20 animate-pulse-glow pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
    <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
};

export default HeroSection;
