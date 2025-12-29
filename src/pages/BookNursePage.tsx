import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";
import {
  Star,
  Clock,
  Award,
  Upload,
  Calendar as CalendarIcon,
  ArrowLeft,
  FileText,
  X,
} from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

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

const BookNursePage = () => {
  const { nurseId } = useParams<{ nurseId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [nurse, setNurse] = useState<Nurse | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [date, setDate] = useState<Date>();
  const [startTime, setStartTime] = useState("09:00");
  const [hours, setHours] = useState(2);
  const [medicalCondition, setMedicalCondition] = useState("");
  const [notes, setNotes] = useState("");
  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchNurse = async () => {
      if (!nurseId) return;
      
      try {
        const { data, error } = await supabase
          .from("nurses")
          .select("*")
          .eq("id", nurseId)
          .maybeSingle();

        if (error) throw error;
        setNurse(data);
      } catch (error) {
        console.error("Error fetching nurse:", error);
        toast({
          title: "Error",
          description: "Failed to load nurse details.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchNurse();
  }, [nurseId]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload a file smaller than 5MB",
          variant: "destructive",
        });
        return;
      }
      setPrescriptionFile(file);
    }
  };

  const uploadPrescription = async (): Promise<string | null> => {
    if (!prescriptionFile || !user) return null;
    
    setUploading(true);
    try {
      const fileExt = prescriptionFile.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;
      
      const { error } = await supabase.storage
        .from('prescriptions')
        .upload(fileName, prescriptionFile);

      if (error) throw error;
      
      const { data: urlData } = supabase.storage
        .from('prescriptions')
        .getPublicUrl(fileName);
        
      return urlData.publicUrl;
    } catch (error) {
      console.error("Error uploading prescription:", error);
      toast({
        title: "Upload failed",
        description: "Failed to upload prescription. Please try again.",
        variant: "destructive",
      });
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!nurse || !user || !date) {
      toast({
        title: "Missing information",
        description: "Please select a date for your booking.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);

    try {
      let prescriptionUrl = null;
      if (prescriptionFile) {
        prescriptionUrl = await uploadPrescription();
      }

      const totalAmount = nurse.hourly_rate * hours;

      const { error } = await supabase.from("bookings").insert({
        user_id: user.id,
        nurse_id: nurse.id,
        booking_date: format(date, "yyyy-MM-dd"),
        start_time: startTime,
        hours,
        total_amount: totalAmount,
        medical_condition: medicalCondition,
        prescription_url: prescriptionUrl,
        notes,
        status: "pending",
      });

      if (error) throw error;

      toast({
        title: "Booking confirmed!",
        description: `Your appointment with ${nurse.name} has been scheduled.`,
      });
      
      navigate("/bookings");
    } catch (error) {
      console.error("Error creating booking:", error);
      toast({
        title: "Booking failed",
        description: "Failed to create booking. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="max-w-4xl mx-auto animate-pulse">
          <div className="h-8 bg-muted rounded w-48 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-96 bg-muted rounded-2xl" />
            <div className="h-96 bg-muted rounded-2xl" />
          </div>
        </div>
      </AppLayout>
    );
  }

  if (!nurse) {
    return (
      <AppLayout>
        <div className="max-w-4xl mx-auto text-center py-16">
          <p className="text-muted-foreground mb-4">Nurse not found</p>
          <Button onClick={() => navigate("/nurses")}>Back to Nurses</Button>
        </div>
      </AppLayout>
    );
  }

  const totalAmount = nurse.hourly_rate * hours;

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate("/nurses")}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Nurses
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Nurse Info */}
          <div className="bg-card rounded-2xl border border-border p-6 shadow-soft h-fit">
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-warm flex items-center justify-center text-3xl font-bold text-primary mb-4">
                {nurse.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <h2 className="text-2xl font-bold text-foreground">{nurse.name}</h2>
              <p className="text-primary font-medium">{nurse.specialty}</p>
              <p className="text-muted-foreground">{nurse.hospital}</p>
            </div>

            <div className="flex items-center justify-center gap-6 mb-6">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-warning fill-warning" />
                <span className="font-medium">{nurse.rating}</span>
                <span className="text-muted-foreground">({nurse.reviews_count})</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Award className="w-5 h-5" />
                <span>{nurse.experience_years} years</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {nurse.skills.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>

            {nurse.bio && (
              <p className="text-muted-foreground text-center">{nurse.bio}</p>
            )}

            <div className="mt-6 pt-6 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Hourly Rate</span>
                <span className="text-2xl font-bold text-foreground">
                  ${nurse.hourly_rate}/hr
                </span>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-card rounded-2xl border border-border p-6 shadow-soft">
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Book Appointment
              </h3>

              {/* Date */}
              <div className="space-y-2 mb-4">
                <Label>Select Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal h-12",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={(date) => date < new Date()}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Time */}
              <div className="space-y-2 mb-4">
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="h-12"
                />
              </div>

              {/* Hours */}
              <div className="space-y-2 mb-4">
                <Label htmlFor="hours">Duration (hours)</Label>
                <div className="flex items-center gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => setHours(Math.max(1, hours - 1))}
                  >
                    -
                  </Button>
                  <span className="text-xl font-semibold w-12 text-center">{hours}</span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => setHours(Math.min(12, hours + 1))}
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Medical Condition */}
              <div className="space-y-2 mb-4">
                <Label htmlFor="condition">Medical Condition</Label>
                <Input
                  id="condition"
                  placeholder="e.g., Post-surgery care, Diabetes management"
                  value={medicalCondition}
                  onChange={(e) => setMedicalCondition(e.target.value)}
                  className="h-12"
                />
              </div>

              {/* Prescription Upload */}
              <div className="space-y-2 mb-4">
                <Label>Prescription (Optional)</Label>
                {prescriptionFile ? (
                  <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                    <FileText className="w-5 h-5 text-primary" />
                    <span className="flex-1 truncate text-sm">{prescriptionFile.name}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => setPrescriptionFile(null)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary transition-colors">
                    <Upload className="w-5 h-5 text-muted-foreground" />
                    <span className="text-muted-foreground">Upload prescription</span>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Any special requirements or information..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>
            </div>

            {/* Summary */}
            <div className="bg-secondary rounded-2xl p-6 border border-border">
              <h4 className="font-semibold text-foreground mb-4">Booking Summary</h4>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Hourly Rate</span>
                  <span>${nurse.hourly_rate}/hr</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Duration</span>
                  <span>{hours} hours</span>
                </div>
              </div>
              <div className="flex justify-between pt-4 border-t border-border">
                <span className="font-semibold">Total</span>
                <span className="text-2xl font-bold text-primary">${totalAmount}</span>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={submitting || uploading || !date}
            >
              {submitting ? "Confirming..." : "Confirm Booking"}
            </Button>
          </form>
        </div>
      </div>
    </AppLayout>
  );
};

export default BookNursePage;
