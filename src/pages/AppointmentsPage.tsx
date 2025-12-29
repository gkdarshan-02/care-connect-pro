import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
  Stethoscope,
  Scan,
  Activity,
  FlaskConical,
  Bone,
  Eye,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
} from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const procedures = [
  {
    id: "full-body-checkup",
    name: "Full Body Checkup",
    description: "Comprehensive health screening including blood tests, ECG, and consultation",
    icon: Stethoscope,
    duration: "2-3 hours",
    price: 299,
  },
  {
    id: "x-ray",
    name: "X-Ray",
    description: "Digital X-ray imaging for bones, chest, and other diagnostic needs",
    icon: Bone,
    duration: "30 mins",
    price: 75,
  },
  {
    id: "mri-scan",
    name: "MRI Scan",
    description: "Advanced magnetic resonance imaging for detailed internal examination",
    icon: Scan,
    duration: "45-60 mins",
    price: 450,
  },
  {
    id: "blood-work",
    name: "Blood Work",
    description: "Complete blood panel including CBC, lipid profile, and diabetes markers",
    icon: FlaskConical,
    duration: "15 mins",
    price: 120,
  },
  {
    id: "ecg-heart-check",
    name: "ECG & Heart Check",
    description: "Electrocardiogram and cardiovascular health assessment",
    icon: Activity,
    duration: "1 hour",
    price: 180,
  },
  {
    id: "eye-examination",
    name: "Eye Examination",
    description: "Comprehensive vision test and eye health screening",
    icon: Eye,
    duration: "45 mins",
    price: 95,
  },
];

const hospitals = [
  "City General Hospital",
  "Heart & Vascular Institute",
  "Metro Health Center",
  "Rehabilitation Center",
  "Surgical Care Hospital",
  "Memory Care Center",
];

const timeSlots = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00",
];

const AppointmentsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedProcedure, setSelectedProcedure] = useState<string | null>(null);
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<string>("");
  const [hospital, setHospital] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const procedure = procedures.find((p) => p.id === selectedProcedure);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user || !selectedProcedure || !date || !time || !hospital) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await supabase.from("appointments").insert({
        user_id: user.id,
        procedure_type: procedure?.name || selectedProcedure,
        hospital,
        appointment_date: format(date, "yyyy-MM-dd"),
        appointment_time: time,
        estimated_price: procedure?.price,
        notes,
        status: "scheduled",
      });

      if (error) throw error;

      toast({
        title: "Appointment scheduled!",
        description: `Your ${procedure?.name} appointment has been booked.`,
      });

      navigate("/bookings");
    } catch (error) {
      console.error("Error creating appointment:", error);
      toast({
        title: "Booking failed",
        description: "Failed to schedule appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Schedule Hospital Appointment
          </h1>
          <p className="text-muted-foreground">
            Book medical procedures and checkups at your preferred hospital
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Procedures */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Select Procedure
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {procedures.map((proc) => (
                <button
                  key={proc.id}
                  type="button"
                  onClick={() => setSelectedProcedure(proc.id)}
                  className={cn(
                    "bg-card rounded-2xl border p-6 text-left transition-all hover:shadow-card",
                    selectedProcedure === proc.id
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-border"
                  )}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <proc.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{proc.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{proc.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {proc.duration}
                    </div>
                    <span className="font-bold text-foreground">${proc.price}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-1">
            <form onSubmit={handleSubmit} className="sticky top-8 space-y-6">
              <div className="bg-card rounded-2xl border border-border p-6 shadow-soft">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Appointment Details
                </h3>

                {procedure && (
                  <div className="p-4 bg-primary/5 rounded-xl mb-4">
                    <div className="flex items-center gap-3">
                      <procedure.icon className="w-5 h-5 text-primary" />
                      <span className="font-medium">{procedure.name}</span>
                    </div>
                    <p className="text-2xl font-bold text-primary mt-2">
                      ${procedure.price}
                    </p>
                  </div>
                )}

                {/* Hospital */}
                <div className="space-y-2 mb-4">
                  <Label>Hospital</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <select
                      value={hospital}
                      onChange={(e) => setHospital(e.target.value)}
                      className="w-full h-12 pl-10 pr-4 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none cursor-pointer"
                    >
                      <option value="">Select hospital</option>
                      {hospitals.map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="space-y-2 mb-4">
                  <Label>Date</Label>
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
                  <Label>Time Slot</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={cn(
                          "py-2 px-3 rounded-lg text-sm font-medium transition-all",
                          time === slot
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any specific requirements..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={submitting || !selectedProcedure || !date || !time || !hospital}
              >
                {submitting ? "Scheduling..." : "Schedule Appointment"}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                * Medical expenses are to be borne by the patient
              </p>
            </form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default AppointmentsPage;
