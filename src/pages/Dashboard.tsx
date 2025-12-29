import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import {
  Users,
  Calendar,
  ClipboardList,
  FileText,
  ArrowRight,
  Clock,
  CheckCircle,
} from "lucide-react";

interface Stats {
  activeBookings: number;
  upcomingAppointments: number;
  completedCare: number;
}

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats>({
    activeBookings: 0,
    upcomingAppointments: 0,
    completedCare: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;

      try {
        // Fetch bookings count
        const { count: bookingsCount } = await supabase
          .from("bookings")
          .select("*", { count: "exact", head: true })
          .eq("user_id", user.id)
          .in("status", ["pending", "confirmed"]);

        // Fetch appointments count
        const { count: appointmentsCount } = await supabase
          .from("appointments")
          .select("*", { count: "exact", head: true })
          .eq("user_id", user.id)
          .eq("status", "scheduled");

        // Fetch completed bookings
        const { count: completedCount } = await supabase
          .from("bookings")
          .select("*", { count: "exact", head: true })
          .eq("user_id", user.id)
          .eq("status", "completed");

        setStats({
          activeBookings: bookingsCount || 0,
          upcomingAppointments: appointmentsCount || 0,
          completedCare: completedCount || 0,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  const quickActions = [
    {
      title: "Book a Nurse",
      description: "Find and book certified nurses for home care",
      href: "/nurses",
      icon: Users,
      color: "bg-primary/10 text-primary",
    },
    {
      title: "Schedule Appointment",
      description: "Book hospital visits and medical procedures",
      href: "/appointments",
      icon: Calendar,
      color: "bg-accent/10 text-accent",
    },
    {
      title: "View Bookings",
      description: "Manage your nurse bookings and appointments",
      href: "/bookings",
      icon: ClipboardList,
      color: "bg-success/10 text-success",
    },
    {
      title: "Upload Prescription",
      description: "Add your medical prescriptions for care",
      href: "/prescriptions",
      icon: FileText,
      color: "bg-warning/10 text-warning",
    },
  ];

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back{user?.user_metadata?.full_name ? `, ${user.user_metadata.full_name}` : ""}!
          </h1>
          <p className="text-muted-foreground">
            Manage your healthcare services and appointments from your dashboard.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card rounded-2xl border border-border p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <Badge variant="secondary">Active</Badge>
            </div>
            <p className="text-3xl font-bold text-foreground mb-1">
              {loading ? "..." : stats.activeBookings}
            </p>
            <p className="text-muted-foreground">Active Bookings</p>
          </div>

          <div className="bg-card rounded-2xl border border-border p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
              <Badge variant="secondary">Upcoming</Badge>
            </div>
            <p className="text-3xl font-bold text-foreground mb-1">
              {loading ? "..." : stats.upcomingAppointments}
            </p>
            <p className="text-muted-foreground">Hospital Appointments</p>
          </div>

          <div className="bg-card rounded-2xl border border-border p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-success" />
              </div>
              <Badge variant="secondary">Total</Badge>
            </div>
            <p className="text-3xl font-bold text-foreground mb-1">
              {loading ? "..." : stats.completedCare}
            </p>
            <p className="text-muted-foreground">Completed Sessions</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.title}
                to={action.href}
                className="bg-card rounded-2xl border border-border p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center shrink-0`}>
                    <action.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Homepage Link */}
        <div className="bg-secondary rounded-2xl p-6 border border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-foreground mb-1">
                Explore Our Services
              </h3>
              <p className="text-muted-foreground">
                Visit the homepage to learn more about our care services
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/" className="gap-2">
                Visit Homepage
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
