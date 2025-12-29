import { Link } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import {
  Stethoscope,
  Scan,
  Activity,
  FlaskConical,
  Bone,
  Eye,
  Heart,
  Brain,
  Ear,
  Clock,
  ArrowRight,
} from "lucide-react";

const procedures = [
  {
    id: "full-body-checkup",
    name: "Full Body Checkup",
    description: "Comprehensive health screening including blood tests, ECG, BMI analysis, and doctor consultation",
    icon: Stethoscope,
    duration: "2-3 hours",
    price: 299,
    includes: ["Blood Tests", "ECG", "BMI Analysis", "Doctor Consultation"],
  },
  {
    id: "x-ray",
    name: "X-Ray Imaging",
    description: "Digital X-ray imaging for bones, chest, abdomen, and other diagnostic needs",
    icon: Bone,
    duration: "30 mins",
    price: 75,
    includes: ["Chest X-Ray", "Bone X-Ray", "Abdominal X-Ray", "Digital Report"],
  },
  {
    id: "mri-scan",
    name: "MRI Scan",
    description: "Advanced magnetic resonance imaging for detailed internal examination",
    icon: Scan,
    duration: "45-60 mins",
    price: 450,
    includes: ["Full Body MRI", "Brain MRI", "Spine MRI", "Detailed Report"],
  },
  {
    id: "ct-scan",
    name: "CT Scan",
    description: "Computed tomography for detailed cross-sectional imaging",
    icon: Scan,
    duration: "30-45 mins",
    price: 350,
    includes: ["Head CT", "Chest CT", "Abdominal CT", "3D Reconstruction"],
  },
  {
    id: "blood-work",
    name: "Blood Work Panel",
    description: "Complete blood panel including CBC, lipid profile, diabetes markers, and more",
    icon: FlaskConical,
    duration: "15 mins",
    price: 120,
    includes: ["CBC", "Lipid Profile", "HbA1c", "Thyroid Panel"],
  },
  {
    id: "ecg-heart-check",
    name: "Cardiac Checkup",
    description: "Comprehensive cardiovascular health assessment including ECG and stress test",
    icon: Heart,
    duration: "1-2 hours",
    price: 250,
    includes: ["ECG", "Echo", "Stress Test", "Cardiologist Consultation"],
  },
  {
    id: "eye-examination",
    name: "Eye Examination",
    description: "Comprehensive vision test and eye health screening with specialist",
    icon: Eye,
    duration: "45 mins",
    price: 95,
    includes: ["Vision Test", "Eye Pressure", "Retinal Scan", "Prescription"],
  },
  {
    id: "neurological",
    name: "Neurological Checkup",
    description: "Brain and nervous system examination with specialist consultation",
    icon: Brain,
    duration: "1-2 hours",
    price: 320,
    includes: ["Nerve Conduction", "EEG", "Cognitive Tests", "Neurologist Consultation"],
  },
  {
    id: "ent-checkup",
    name: "ENT Examination",
    description: "Ear, nose, and throat examination with audiometry test",
    icon: Ear,
    duration: "45 mins",
    price: 110,
    includes: ["Hearing Test", "Endoscopy", "Throat Exam", "ENT Consultation"],
  },
  {
    id: "ultrasound",
    name: "Ultrasound Scan",
    description: "Non-invasive imaging using sound waves for internal organs",
    icon: Activity,
    duration: "30 mins",
    price: 150,
    includes: ["Abdominal", "Pelvic", "Thyroid", "Vascular"],
  },
];

const ProceduresPage = () => {
  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Medical Procedures
          </h1>
          <p className="text-muted-foreground">
            Browse available medical procedures and schedule your appointment
          </p>
        </div>

        {/* Procedures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {procedures.map((procedure) => (
            <div
              key={procedure.id}
              className="bg-card rounded-2xl border border-border p-6 shadow-soft hover:shadow-card transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <procedure.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Info */}
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {procedure.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {procedure.description}
              </p>

              {/* Includes */}
              <div className="flex flex-wrap gap-2 mb-4">
                {procedure.includes.slice(0, 3).map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground"
                  >
                    {item}
                  </span>
                ))}
                {procedure.includes.length > 3 && (
                  <span className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                    +{procedure.includes.length - 3} more
                  </span>
                )}
              </div>

              {/* Duration & Price */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {procedure.duration}
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">From </span>
                  <span className="text-xl font-bold text-foreground">
                    ${procedure.price}
                  </span>
                </div>
              </div>

              {/* CTA */}
              <Button asChild className="w-full gap-2">
                <Link to="/appointments">
                  Book Now <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-muted-foreground text-sm mt-8">
          * Prices are estimates and may vary by hospital. Medical expenses are to be borne by the patient.
        </p>
      </div>
    </AppLayout>
  );
};

export default ProceduresPage;
