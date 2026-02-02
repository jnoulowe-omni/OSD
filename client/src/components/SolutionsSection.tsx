import { Badge } from "@/components/ui/badge";
import { Zap, Database, BarChart3, Users, Shield, Workflow } from "lucide-react";
import { motion } from "framer-motion";

const solutions = [
  {
    icon: Zap,
    title: "Workflow Automation",
    description: "Eliminate manual data entry and repetitive tasks. Our systems handle the work so your team can focus on high-value activities.",
    pain: "Staff spending hours on copy-paste work",
  },
  {
    icon: Database,
    title: "Data Integration",
    description: "Connect your tools and create a unified data ecosystem. No more scattered information or disconnected systems.",
    pain: "Disconnected tools and fragmented data",
  },
  {
    icon: Users,
    title: "Client Onboarding",
    description: "Deliver consistent, professional onboarding experiences at scale. Every client gets the same high-quality treatment.",
    pain: "Inconsistent client experiences",
  },
  {
    icon: BarChart3,
    title: "Operational Intelligence",
    description: "Real-time dashboards and reporting that give you complete visibility into your operations. Know what's happening, always.",
    pain: "No visibility into operations",
  },
  {
    icon: Workflow,
    title: "Lead Management",
    description: "Never lose a lead again. Automated capture, routing, and follow-up systems ensure every opportunity is maximized.",
    pain: "Leads falling through cracks",
  },
  {
    icon: Shield,
    title: "Scalable Infrastructure",
    description: "Grow your revenue without proportionally growing your team. Our systems let you scale efficiently and sustainably.",
    pain: "Scaling requires linear headcount",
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export function SolutionsSection() {
  return (
    <section id="solutions" className="py-24 relative bg-card/30">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 text-primary border-primary/30">
            Solutions
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Problems We <span className="text-primary">Solve</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We address the critical pain points that hold businesses back from scaling efficiently.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group p-6 rounded-md border border-border bg-background hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-5 h-5 text-primary" />
                </div>

                <h3 className="text-lg font-semibold mb-2" data-testid={`solution-title-${index}`}>
                  {solution.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4" data-testid={`solution-description-${index}`}>
                  {solution.description}
                </p>

                <div className="pt-4 border-t border-border">
                  <p className="text-xs text-primary font-medium">
                    <span className="text-muted-foreground">Solves: </span>
                    {solution.pain}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
