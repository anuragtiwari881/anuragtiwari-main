import { motion } from "framer-motion";

interface Skill {
  name: string;
  level: number;
}

const technicalSkills: Skill[] = [
  { name: "Python", level: 75 },
  { name: "SQL", level: 70 },
  { name: "Machine Learning", level: 55 },
  { name: "Data Analysis", level: 72 },
  { name: "Power BI", level: 68 },
];

const coreCompetencies = [
  "Data Cleaning",
  "Exploratory Data Analysis (EDA)",
  "Predictive Modeling",
  "Dashboard Development",
];

const softSkills = ["Problem-solving", "Analytical Thinking", "Teamwork"];

const SkillBar = ({ name, level, index }: Skill & { index: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.4 }}
    className="space-y-2"
  >
    <div className="flex justify-between text-sm">
      <span className="text-foreground font-medium">{name}</span>
      <span className="text-primary">{level}%</span>
    </div>
    <div className="h-2 rounded-full bg-secondary overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: index * 0.1 }}
      />
    </div>
  </motion.div>
);

const SkillsSection = () => (
  <section id="skills" className="section-padding bg-secondary/20 relative">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <p className="text-primary font-medium uppercase text-sm tracking-wider mb-2">My Skills</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">
          Technical <span className="text-gradient">Proficiency</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Technical */}
        <div className="glass rounded-2xl p-6 space-y-5">
          <h3 className="font-display font-semibold text-lg text-primary">Technical Skills</h3>
          {technicalSkills.map((s, i) => (
            <SkillBar key={s.name} {...s} index={i} />
          ))}
        </div>

        {/* Core */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg text-primary mb-5">Core Competencies</h3>
          <ul className="space-y-3">
            {coreCompetencies.map((c, i) => (
              <motion.li
                key={c}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 text-muted-foreground"
              >
                <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                {c}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Soft */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display font-semibold text-lg text-primary mb-5">Soft Skills</h3>
          <ul className="space-y-3">
            {softSkills.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 text-muted-foreground"
              >
                <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                {s}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default SkillsSection;
