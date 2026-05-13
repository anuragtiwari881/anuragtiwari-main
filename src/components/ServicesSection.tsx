import { motion } from "framer-motion";
import { BarChart3, Database, BrainCircuit, Sparkles } from "lucide-react";

const services = [
  {
    icon: BarChart3,
    title: "Data Analysis",
    description: "Extracting meaningful insights from complex datasets to drive informed decisions.",
  },
  {
    icon: Database,
    title: "Power BI Dashboards",
    description: "Building interactive, visually compelling dashboards for real-time monitoring.",
  },
  {
    icon: BrainCircuit,
    title: "ML Model Building",
    description: "Developing classification and regression models for predictive analytics.",
  },
  {
    icon: Sparkles,
    title: "Data Cleaning & EDA",
    description: "Preparing raw data and performing exploratory analysis to uncover patterns.",
  },
];

const ServicesSection = () => (
  <section id="services" className="section-padding bg-secondary/20">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <p className="text-primary font-medium uppercase text-sm tracking-wider mb-2">What I Offer</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">
          My <span className="text-gradient">Services</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map(({ icon: Icon, title, description }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="glass rounded-2xl p-6 text-center group hover:border-primary/40 transition-all duration-300 hover:glow-primary"
          >
            <div className="w-14 h-14 mx-auto rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
              <Icon size={24} className="text-primary" />
            </div>
            <h3 className="font-display font-semibold text-lg mb-2">{title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
