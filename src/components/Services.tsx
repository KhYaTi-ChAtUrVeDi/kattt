import { motion } from "framer-motion";
import { Globe, Server, Database, Code, Brain, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Globe,
    title: "Websites & E-commerce",
    description: "Beautiful, high-performance websites and online stores that convert visitors into customers.",
    href: "/services/websites-ecommerce",
  },
  {
    icon: Server,
    title: "Hosting Consultancy",
    description: "Expert guidance on infrastructure, cloud solutions, and scalable hosting architectures.",
    href: "/services/hosting-consultancy",
  },
  {
    icon: Database,
    title: "RAG & Vector Databases",
    description: "Implement cutting-edge retrieval-augmented generation with optimized vector storage.",
    href: "/services/rag-vector-databases",
  },
  {
    icon: Code,
    title: "Custom APIs & Solutions",
    description: "Tailored backend solutions and APIs designed specifically for your business needs.",
    href: "/services/custom-api-solutions",
  },
  {
    icon: Brain,
    title: "SLM Fine-Tuning",
    description: "Fine-tune small language models with your proprietary data for specialized AI applications.",
    href: "/services/slm-fine-tuning",
  },
  {
    icon: FileText,
    title: "Training Data Creation",
    description: "High-quality dataset curation and annotation for machine learning model training.",
    href: "/services/training-data-creation",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-4 mb-6">
            Everything You Need to <span className="text-gradient">Innovate</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From web development to AI solutions, we provide comprehensive services 
            to help your business thrive in the digital age.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link
                to={service.href}
                className="block group glass-card rounded-2xl p-8 hover-lift cursor-pointer h-full"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
