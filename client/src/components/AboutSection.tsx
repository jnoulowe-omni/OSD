import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const principles = [
  {
    title: "Engineering-First",
    description: "Every decision is grounded in solid engineering principles. We don't take shortcuts.",
  },
  {
    title: "Reliable",
    description: "We build systems designed for 99.9% uptime. Your business depends on it.",
  },
  {
    title: "Scalable",
    description: "Our solutions grow with you. No rebuilds needed as you expand.",
  },
  {
    title: "Clean",
    description: "Simple, maintainable architecture. No unnecessary complexity.",
  },
];

const differentiators = [
  "Direct senior expertise, no account managers or junior handoffs",
  "Outcomes-focused engagement, not hourly billing",
  "Fixed-scope projects with defined deliverables",
  "Knowledge transfer included with every project",
  "30-day support period after deployment",
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-card/30 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="outline" className="mb-4 text-primary border-primary/30">
              About OMNI SYSTEMS
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              We Build Things
              <br />
              <span className="text-primary">That Don't Break</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              OMNI SYSTEMS is a team of engineers dedicated to designing and building
              intelligent systems that power modern businesses. We combine deep technical
              expertise with a pragmatic, business-focused approach.
            </p>
            <p className="text-muted-foreground mb-8">
              Our philosophy is simple: understand the problem deeply, engineer the right
              solution, and deliver systems that stand the test of time. We're not interested
              in quick fixes or band-aid solutions. We build infrastructure you can rely on.
            </p>

            <div className="space-y-3">
              {differentiators.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {principles.map((principle, index) => (
              <div
                key={index}
                className="p-6 rounded-md border border-border bg-card hover:border-primary/30 transition-all duration-300"
              >
                <h3 className="text-lg font-semibold mb-2 text-primary" data-testid={`principle-title-${index}`}>
                  {principle.title}
                </h3>
                <p className="text-sm text-muted-foreground" data-testid={`principle-description-${index}`}>
                  {principle.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
