import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Award, Filter, Search } from "lucide-react";

const nurses = [
  {
    id: 1,
    name: "Sarah Johnson",
    specialty: "Geriatric Care",
    hospital: "City General Hospital",
    experience: "12 years",
    rating: 4.9,
    reviews: 156,
    hourlyRate: 45,
    skills: ["Mobility Support", "Medication Management", "Wound Care"],
    available: true,
  },
  {
    id: 2,
    name: "Michael Chen",
    specialty: "Cardiac Care",
    hospital: "Heart & Vascular Institute",
    experience: "8 years",
    rating: 4.8,
    reviews: 98,
    hourlyRate: 55,
    skills: ["Post-Surgery Care", "Vital Monitoring", "Physical Therapy"],
    available: true,
  },
  {
    id: 3,
    name: "Emily Davis",
    specialty: "Diabetes Management",
    hospital: "Metro Health Center",
    experience: "10 years",
    rating: 4.9,
    reviews: 203,
    hourlyRate: 50,
    skills: ["Insulin Administration", "Diet Planning", "Blood Sugar Monitoring"],
    available: false,
  },
  {
    id: 4,
    name: "James Wilson",
    specialty: "Physical Rehabilitation",
    hospital: "Rehabilitation Center",
    experience: "15 years",
    rating: 5.0,
    reviews: 287,
    hourlyRate: 60,
    skills: ["Mobility Training", "Pain Management", "Exercise Therapy"],
    available: true,
  },
];

const specialties = [
  "All Specialties",
  "Geriatric Care",
  "Cardiac Care",
  "Diabetes Management",
  "Physical Rehabilitation",
  "Post-Surgery Care",
];

const NursesSection = () => {
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNurses = nurses.filter((nurse) => {
    const matchesSpecialty =
      selectedSpecialty === "All Specialties" || nurse.specialty === selectedSpecialty;
    const matchesSearch =
      nurse.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      nurse.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSpecialty && matchesSearch;
  });

  return (
    <section id="nurses" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm">
            Our Care Team
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Find Your Perfect Nurse
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our certified nurses by name, skills, and experience—or let us match you
            based on your medical condition.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            {/* Filter Dropdown */}
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="h-12 pl-12 pr-8 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none cursor-pointer min-w-[200px]"
              >
                {specialties.map((specialty) => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Auto-Match CTA */}
        <div className="max-w-4xl mx-auto mb-10 p-6 rounded-2xl bg-secondary border border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">
                Not sure which nurse to choose?
              </h3>
              <p className="text-muted-foreground">
                Tell us your medical condition and we'll match you with the best nurse automatically.
              </p>
            </div>
            <Button variant="accent" size="lg">
              Auto-Match Me
            </Button>
          </div>
        </div>

        {/* Nurses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredNurses.map((nurse) => (
            <div
              key={nurse.id}
              className="bg-card rounded-2xl border border-border p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              {/* Avatar */}
              <div className="relative mb-4">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-warm flex items-center justify-center text-2xl font-bold text-primary">
                  {nurse.name.split(" ").map((n) => n[0]).join("")}
                </div>
                {nurse.available ? (
                  <span className="absolute bottom-0 right-1/2 translate-x-1/2 translate-y-1/2 w-4 h-4 rounded-full bg-success border-2 border-card" />
                ) : (
                  <span className="absolute bottom-0 right-1/2 translate-x-1/2 translate-y-1/2 w-4 h-4 rounded-full bg-muted-foreground border-2 border-card" />
                )}
              </div>

              {/* Info */}
              <div className="text-center mb-4">
                <h4 className="font-semibold text-foreground text-lg">{nurse.name}</h4>
                <p className="text-primary font-medium">{nurse.specialty}</p>
                <p className="text-sm text-muted-foreground">{nurse.hospital}</p>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-center gap-4 mb-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-warning fill-warning" />
                  <span className="font-medium text-foreground">{nurse.rating}</span>
                  <span className="text-muted-foreground">({nurse.reviews})</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Award className="w-4 h-4" />
                  <span>{nurse.experience}</span>
                </div>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 justify-center mb-4">
                {nurse.skills.slice(0, 2).map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>

              {/* Price & CTA */}
              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">per hour</span>
                  </div>
                  <span className="text-xl font-bold text-foreground">${nurse.hourlyRate}</span>
                </div>
                <Button
                  variant={nurse.available ? "default" : "secondary"}
                  className="w-full"
                  disabled={!nurse.available}
                >
                  {nurse.available ? "Book Now" : "Unavailable"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NursesSection;
