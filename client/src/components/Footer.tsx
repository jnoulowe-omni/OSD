import logoImage from "@assets/ChatGPT_Image_Feb_2,_2026,_05_23_46_PM_(1)_1770071315030.png";

const footerLinks = {
  services: [
    { name: "System Audit", href: "#services" },
    { name: "System Development", href: "#services" },
    { name: "Retainer Support", href: "#services" },
    { name: "Productized Solutions", href: "#services" },
  ],
  solutions: [
    { name: "Workflow Automation", href: "#solutions" },
    { name: "Data Integration", href: "#solutions" },
    { name: "Client Onboarding", href: "#solutions" },
    { name: "Operational Intelligence", href: "#solutions" },
  ],
  company: [
    { name: "About", href: "#about" },
    { name: "Case Studies", href: "#case-studies" },
    { name: "Contact", href: "#contact" },
  ],
};

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <button
              onClick={() => scrollToSection("#hero")}
              className="flex items-center gap-3 mb-4"
              data-testid="footer-logo"
            >
              <img
                src={logoImage}
                alt="OMNI SYSTEMS"
                className="h-24 w-auto drop-shadow-[0_0_10px_rgba(0,200,220,0.4)]"
                data-testid="footer-logo-img"
              />
            </button>
            <p className="text-sm text-muted-foreground max-w-sm mb-6">
              We design and build intelligent systems that scale.
              Engineering-first solutions that don't break.
            </p>
            <p className="text-xs text-muted-foreground">
              Intelligent systems built to scale.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`footer-link-${link.name.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`footer-link-${link.name.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`footer-link-${link.name.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} OMNI SYSTEMS. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            We build things that don't break.
          </p>
        </div>
      </div>
    </footer>
  );
}
