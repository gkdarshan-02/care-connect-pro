import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Pill, 
  Syringe, 
  HeartPulse, 
  Accessibility, 
  Stethoscope, 
  Brain,
  ArrowRight
} from "lucide-react";

const services = [
  {
    title: "Medication Management",
    description: "Ensuring timely administration of medications and tracking dosages",
    icon: Pill,
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Wound Care & Dressing",
    description: "Professional wound cleaning, dressing changes, and infection prevention",
    icon: Syringe,
    color: "bg-accent/10 text-accent",
  },
  {
    title: "Vital Signs Monitoring",
    description: "Regular checks of blood pressure, heart rate, temperature, and oxygen levels",
    icon: HeartPulse,
    color: "bg-success/10 text-success",
  },
  {
    title: "Mobility Assistance",
    description: "Help with walking, transfers, and physical therapy exercises",
    icon: Accessibility,
    color: "bg-warning/10 text-warning",
  },
  {
    title: "Post-Surgery Care",
    description: "Specialized care and monitoring during recovery from surgical procedures",
    icon: Stethoscope,
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Dementia & Alzheimer's Care",
    description: "Compassionate care tailored for patients with cognitive conditions",
    icon: Brain,
    color: "bg-accent/10 text-accent",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm bg-primary/10 text-primary border-primary/20">
              Our Services
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Home Care
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl">
              Our nurses are trained to handle a wide range of medical needs, 
              ensuring you receive the best care in the comfort of your home.
            </p>
          </div>
          <Button variant="outline" size="lg" className="shrink-0 gap-2">
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-card rounded-2xl border border-border p-6 shadow-soft hover:shadow-card transition-all duration-300 group cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
