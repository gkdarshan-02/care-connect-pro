import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Star, Clock, Award, Filter, Search, ArrowRight } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface Nurse {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  experience_years: number;
  hourly_rate: number;
  rating: number;
  reviews_count: number;
  skills: string[];
  bio: string;
  is_available: boolean;
}

const specialties = [
  "All Specialties",
  "Geriatric Care",
  "Cardiac Care",
  "Diabetes Management",
  "Physical Rehabilitation",
  "Post-Surgery Care",
  "Dementia Care",
];

const NursesPage = () => {
  const [nurses, setNurses] = useState<Nurse[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchNurses = async () => {
      try {
        const { data, error } = await supabase
          .from("nurses")
          .select("*")
          .order("rating", { ascending: false });

        if (error) throw error;
        setNurses(data || []);
      } catch (error) {
        console.error("Error fetching nurses:", error);
        toast({
          title: "Error",
          description: "Failed to load nurses. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchNurses();
  }, []);

  const filteredNurses = nurses.filter((nurse) => {
    const matchesSpecialty =
      selectedSpecialty === "All Specialties" || nurse.specialty === selectedSpecialty;
    const matchesSearch =
      nurse.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      nurse.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      nurse.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSpecialty && matchesSearch;
  });

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Find Nurses</h1>
          <p className="text-muted-foreground">
            Browse certified nurses and book home care services
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name, specialty, or hospital..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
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

        {/* Nurses Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-card rounded-2xl border border-border p-6 animate-pulse">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-muted mb-4" />
                <div className="h-6 bg-muted rounded mb-2 mx-auto w-32" />
                <div className="h-4 bg-muted rounded mb-4 mx-auto w-24" />
                <div className="h-10 bg-muted rounded" />
              </div>
            ))}
          </div>
        ) : filteredNurses.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground mb-4">No nurses found matching your criteria</p>
            <Button variant="outline" onClick={() => {
              setSearchQuery("");
              setSelectedSpecialty("All Specialties");
            }}>
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  {nurse.is_available ? (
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
                    <span className="text-muted-foreground">({nurse.reviews_count})</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Award className="w-4 h-4" />
                    <span>{nurse.experience_years} years</span>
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
                    <span className="text-xl font-bold text-foreground">${nurse.hourly_rate}</span>
                  </div>
                  <Button
                    asChild
                    variant={nurse.is_available ? "default" : "secondary"}
                    className="w-full"
                    disabled={!nurse.is_available}
                  >
                    <Link to={`/book-nurse/${nurse.id}`} className="gap-2">
                      {nurse.is_available ? (
                        <>
                          Book Now <ArrowRight className="w-4 h-4" />
                        </>
                      ) : (
                        "Unavailable"
                      )}
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default NursesPage;
