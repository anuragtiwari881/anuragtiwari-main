import { motion } from "framer-motion";
import { GraduationCap, Brain, Users, Lightbulb } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
};

const highlights = [
  { icon: Brain, label: "Analytical Thinking" },
  { icon: Users, label: "Teamwork" },
  { icon: Lightbulb, label: "Problem Solving" },
];

const AboutSection = () => (
  <section id="about" className="section-padding relative">
    <div className="container mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center mb-14"
      >
        <motion.p variants={fadeUp} custom={0} className="text-primary font-medium uppercase text-sm tracking-wider mb-2">
          About Me
        </motion.p>
        <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl md:text-4xl font-bold">
          Know More <span className="text-gradient">About Me</span>
        </motion.h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-5 text-muted-foreground leading-relaxed"
        >
          <p>
            I'm <span className="text-foreground font-semibold">Anurag Tiwari</span>, a B.Tech student in Computer Science Engineering specializing in
            <span className="text-primary"> Data Science & Artificial Intelligence</span> at Shri Ramswaroop Memorial University, expected to graduate in 2027.
          </p>
          <p>
            My journey revolves around turning raw data into meaningful stories. Through academic projects and self-directed learning, I've developed hands-on experience in Python, SQL, machine learning, and data visualization tools like Power BI.
          </p>
          <p>
            I thrive on challenges that require analytical thinking and enjoy collaborating with teams to build innovative, data-driven solutions.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            {highlights.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-foreground"
              >
                <Icon size={16} className="text-primary" />
                {label}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education timeline */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <GraduationCap size={20} className="text-primary" />
            </div>
            <h3 className="font-display text-xl font-semibold">Education</h3>
          </div>

          <div className="relative border-l-2 border-primary/30 ml-2 space-y-8">
            <div className="relative group pl-8">
              <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-accent border-2 border-background transition-shadow group-hover:shadow-[0_0_10px_hsl(var(--accent)/0.6)]" />
              <p className="text-sm text-accent font-medium">Ongoing</p>
              <h4 className="font-display font-semibold text-lg mt-1 group-hover:text-accent transition-colors">Self-Learning & Projects</h4>
              <p className="text-sm text-muted-foreground mt-1">Machine Learning, Data Analytics, Power BI</p>
            </div>
            <div className="relative group pl-8">
              <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-primary border-2 border-background transition-shadow group-hover:shadow-[0_0_10px_hsl(var(--primary)/0.6)]" />
              <p className="text-sm text-primary font-medium">2023 – 2027 (Expected)</p>
              <h4 className="font-display font-semibold text-lg mt-1 group-hover:text-primary transition-colors">B.Tech – CSE (DS & AI)</h4>
              <p className="text-sm text-muted-foreground mt-1">Shri Ramswaroop Memorial University</p>
            </div>
            <div className="relative group pl-8">
              <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-primary border-2 border-background transition-shadow group-hover:shadow-[0_0_10px_hsl(var(--primary)/0.6)]" />
              <p className="text-sm text-primary font-medium">2022 – 2023</p>
              <h4 className="font-display font-semibold text-lg mt-1 group-hover:text-primary transition-colors">Intermediate</h4>
              <p className="text-sm text-muted-foreground mt-1">Academic Global School</p>
            </div>
            <div className="relative group pl-8">
              <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-primary border-2 border-background transition-shadow group-hover:shadow-[0_0_10px_hsl(var(--primary)/0.6)]" />
              <p className="text-sm text-primary font-medium">2021 – 2022</p>
              <h4 className="font-display font-semibold text-lg mt-1 group-hover:text-primary transition-colors">High School</h4>
              <p className="text-sm text-muted-foreground mt-1">Columbus International School</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
