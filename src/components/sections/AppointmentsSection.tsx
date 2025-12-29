import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, ArrowRight, Stethoscope, Scan, Activity, FlaskConical, Bone, Eye } from "lucide-react";

const procedures = [
  {
    id: 1,
    name: "Full Body Checkup",
    description: "Comprehensive health screening including blood tests, ECG, and consultation",
    icon: Stethoscope,
    duration: "2-3 hours",
    price: 299,
  },
  {
    id: 2,
    name: "X-Ray",
    description: "Digital X-ray imaging for bones, chest, and other diagnostic needs",
    icon: Bone,
    duration: "30 mins",
    price: 75,
  },
  {
    id: 3,
    name: "MRI Scan",
    description: "Advanced magnetic resonance imaging for detailed internal examination",
    icon: Scan,
    duration: "45-60 mins",
    price: 450,
  },
  {
    id: 4,
    name: "Blood Work",
    description: "Complete blood panel including CBC, lipid profile, and diabetes markers",
    icon: FlaskConical,
    duration: "15 mins",
    price: 120,
  },
  {
    id: 5,
    name: "ECG & Heart Check",
    description: "Electrocardiogram and cardiovascular health assessment",
    icon: Activity,
    duration: "1 hour",
    price: 180,
  },
  {
    id: 6,
    name: "Eye Examination",
    description: "Comprehensive vision test and eye health screening",
    icon: Eye,
    duration: "45 mins",
    price: 95,
  },
];

const AppointmentsSection = () => {
  return (
    <section id="appointments" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm bg-primary/10 text-primary border-primary/20">
            Hospital Appointments
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Skip the Wait, Book Ahead
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Schedule your hospital visits, checkups, and medical procedures in advance. 
            Arrive at your convenience—no queues, no hassle.
          </p>
        </div>

        {/* Quick Book Card */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-hero rounded-3xl p-8 md:p-10 text-primary-foreground shadow-elevated">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold mb-3">
                  Book a Hospital Visit
                </h3>
                <p className="text-primary-foreground/80 mb-6">
                  Select your preferred date, time, and hospital. We'll confirm your appointment 
                  and send you all the details you need.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>Choose your date</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span>Pick your time slot</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    <span>Select hospital</span>
                  </div>
                </div>
              </div>
              <Button variant="heroOutline" size="xl" className="shrink-0 gap-2">
                Book Appointment
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Procedures Grid */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            Available Medical Procedures
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {procedures.map((procedure) => (
              <div
                key={procedure.id}
                className="bg-card rounded-2xl border border-border p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 group"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <procedure.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Info */}
                <h4 className="font-semibold text-foreground text-lg mb-2">
                  {procedure.name}
                </h4>
                <p className="text-muted-foreground text-sm mb-4">
                  {procedure.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{procedure.duration}</span>
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <span className="text-sm text-muted-foreground">Starting from</span>
                    <p className="text-xl font-bold text-foreground">${procedure.price}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Book Now
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Note */}
        <p className="text-center text-muted-foreground text-sm">
          * Medical expenses are to be borne by the patient. Prices shown are estimates and may vary by hospital.
        </p>
      </div>
    </section>
  );
};

export default AppointmentsSection;
