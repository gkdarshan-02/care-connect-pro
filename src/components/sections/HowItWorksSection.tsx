import { Badge } from "@/components/ui/badge";
import { UserSearch, FileText, CreditCard, Heart } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Search & Select",
    description: "Browse nurses by specialty, experience, or let us auto-match based on your condition.",
    icon: UserSearch,
  },
  {
    number: "02",
    title: "Add Prescription",
    description: "Upload your doctor's prescription and medical history for personalized care.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Book & Pay",
    description: "Choose your hours, confirm the booking, and pay securely. Hourly rates apply.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "Receive Care",
    description: "Your certified nurse arrives at your doorstep, ready to provide compassionate care.",
    icon: Heart,
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm">
            Simple Process
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How CareConnect Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Getting quality home care has never been easier. Follow these simple steps 
            to book your nurse.
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-border" />
                )}

                <div className="text-center">
                  {/* Icon */}
                  <div className="relative inline-flex mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <step.icon className="w-9 h-9 text-primary" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
