import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
{
  title: "Customer Churn Prediction",
  description:
  "Built a machine learning classification model in Python. Performed data cleaning, EDA, and applied classification algorithms to improve prediction accuracy.",
  techs: ["Python", "Scikit-learn", "Pandas", "Matplotlib"]
},
{
  title: "Sales Dashboard",
  description:
  "Interactive Power BI dashboard showcasing KPIs, revenue trends, and regional performance. Designed for data-driven decision-making.",
  techs: ["Power BI", "DAX", "Data Modeling"]
},
{
  title: "Coffee Sales Dashboard",
  description:
  "Visualized sales performance, product-wise revenue, and monthly trends. Provided insights into business growth and customer preferences.",
  techs: ["Power BI", "Excel", "Data Visualization"]
}];


const ProjectsSection = () =>
<section id="projects" className="section-padding relative">
    <div className="container mx-auto">
      <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-14">

        <p className="text-primary font-medium uppercase text-sm tracking-wider mb-2">Portfolio</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">My <span className="text-gradient">Projects</span></h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p, i) =>
      <motion.div
        key={p.title}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.15, duration: 0.5 }}
        className="glass rounded-2xl p-6 group hover:border-primary/40 transition-all duration-300 hover:glow-primary flex flex-col">

            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
              <ExternalLink size={20} className="text-primary" />
            </div>
            <h3 className="font-display text-xl font-semibold mb-3">{p.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
              {p.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-5">
              {p.techs.map((t) =>
          <span
            key={t}
            className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">

                  {t}
                </span>
          )}
            </div>
            <a
          href="https://github.com/anuragtiwari881"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">

              <Github size={16} /> View on GitHub
            </a>
          </motion.div>
      )}
      </div>
    </div>
  </section>;


export default ProjectsSection;
