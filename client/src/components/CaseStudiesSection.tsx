import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, Clock, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

const caseStudies = [
  {
    industry: "B2B Services",
    title: "Automated Client Onboarding System",
    description: "Designed and built an end-to-end client onboarding system that reduced manual work by 80% and improved client satisfaction scores.",
    metrics: [
      { icon: Clock, value: "20hrs", label: "Weekly time saved" },
      { icon: TrendingUp, value: "4x", label: "ROI in year one" },
      { icon: Users, value: "100%", label: "Consistent experience" },
    ],
    tags: ["Workflow Automation", "CRM Integration", "Document Processing"],
  },
  {
    industry: "Professional Services",
    title: "Real-Time Operations Dashboard",
    description: "Built a comprehensive dashboard consolidating data from 8 different tools into a single source of truth for executive decision-making.",
    metrics: [
      { icon: Clock, value: "15hrs", label: "Weekly time saved" },
      { icon: TrendingUp, value: "3.5x", label: "ROI in year one" },
      { icon: Users, value: "99.9%", label: "System uptime" },
    ],
    tags: ["Data Integration", "Business Intelligence", "API Development"],
  },
  {
    industry: "Digital Business",
    title: "Scalable Lead Capture System",
    description: "Developed an intelligent lead capture and routing system that eliminated lead leakage and accelerated response times by 90%.",
    metrics: [
      { icon: Clock, value: "5min", label: "Avg response time" },
      { icon: TrendingUp, value: "45%", label: "Conversion increase" },
      { icon: Users, value: "0%", label: "Lead leakage" },
    ],
    tags: ["Lead Management", "Automation", "Integration"],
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

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="py-24 relative bg-card/30">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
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
            Case Studies
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Proven <span className="text-primary">Results</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Real projects. Measurable impact. See how we've helped businesses
            transform their operations with intelligent systems.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-6"
        >
          {caseStudies.map((study, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full bg-background border-border hover:border-primary/30 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="secondary" className="text-xs">
                      {study.industry}
                    </Badge>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>

                  <h3 className="text-xl font-semibold mb-3" data-testid={`case-study-title-${index}`}>
                    {study.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6" data-testid={`case-study-description-${index}`}>
                    {study.description}
                  </p>

                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {study.metrics.map((metric, mIndex) => {
                      const Icon = metric.icon;
                      return (
                        <div key={mIndex} className="text-center p-3 rounded-md bg-card border border-card-border">
                          <Icon className="w-4 h-4 text-primary mx-auto mb-1" />
                          <div className="text-lg font-bold text-primary">{metric.value}</div>
                          <div className="text-xs text-muted-foreground">{metric.label}</div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {study.tags.map((tag, tIndex) => (
                      <Badge key={tIndex} variant="outline" className="text-xs text-muted-foreground">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
