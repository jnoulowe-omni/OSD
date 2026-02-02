import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Code, Settings, HeadphonesIcon, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Search,
    title: "System Audit",
    description: "Comprehensive analysis of your current infrastructure with detailed recommendations for optimization and scaling.",
    price: "$1,500 - $3,500",
    features: ["Process inventory", "ROI projections", "Implementation roadmap"],
    badge: "Entry Point",
  },
  {
    icon: Code,
    title: "System Development",
    description: "Full-cycle design and development of intelligent systems tailored to your specific business requirements.",
    price: "$5,000 - $25,000",
    features: ["Custom architecture", "Full documentation", "Knowledge transfer"],
    badge: "Core Offering",
  },
  {
    icon: Settings,
    title: "Retainer Support",
    description: "Ongoing optimization, monitoring, and enhancement services to keep your systems running at peak performance.",
    price: "$2,000 - $5,000/mo",
    features: ["Priority support", "Monthly reviews", "Reserved capacity"],
    badge: "Continuous",
  },
  {
    icon: HeadphonesIcon,
    title: "Productized Solutions",
    description: "Pre-built, standardized systems for common business needs that can be deployed quickly and reliably.",
    price: "$500 - $2,500",
    features: ["Quick deployment", "Proven templates", "Immediate value"],
    badge: "Quick Start",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export function ServicesSection() {
  return (
    <section id="services" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card/30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 text-primary border-primary/30">
            Our Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            How We <span className="text-primary">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From initial assessment to ongoing support, we offer comprehensive services
            designed to transform your operations with intelligent systems.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="group h-full bg-card border-card-border hover-elevate transition-all duration-300">
                  <CardContent className="p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {service.badge}
                      </Badge>
                    </div>

                    <h3 className="text-xl font-semibold mb-2" data-testid={`service-title-${index}`}>
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-4" data-testid={`service-description-${index}`}>
                      {service.description}
                    </p>

                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl font-bold text-primary">{service.price}</span>
                    </div>

                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <ArrowRight className="w-4 h-4 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
