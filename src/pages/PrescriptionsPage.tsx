import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { FileText, Upload, Trash2, Download, Eye } from "lucide-react";

interface Prescription {
  name: string;
  id: string;
  created_at: string;
}

const PrescriptionsPage = () => {
  const { user } = useAuth();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchPrescriptions();
  }, [user]);

  const fetchPrescriptions = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase.storage
        .from("prescriptions")
        .list(user.id, {
          limit: 100,
          offset: 0,
          sortBy: { column: "created_at", order: "desc" },
        });

      if (error) throw error;
      setPrescriptions(data || []);
    } catch (error) {
      console.error("Error fetching prescriptions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload a file smaller than 10MB",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);

    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${user.id}/${Date.now()}_${file.name}`;

      const { error } = await supabase.storage
        .from("prescriptions")
        .upload(fileName, file);

      if (error) throw error;

      toast({
        title: "Upload successful",
        description: "Your prescription has been uploaded.",
      });

      fetchPrescriptions();
    } catch (error) {
      console.error("Error uploading:", error);
      toast({
        title: "Upload failed",
        description: "Failed to upload prescription. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (fileName: string) => {
    if (!user) return;

    try {
      const { error } = await supabase.storage
        .from("prescriptions")
        .remove([`${user.id}/${fileName}`]);

      if (error) throw error;

      setPrescriptions((prev) => prev.filter((p) => p.name !== fileName));

      toast({
        title: "Deleted",
        description: "Prescription has been deleted.",
      });
    } catch (error) {
      console.error("Error deleting:", error);
      toast({
        title: "Delete failed",
        description: "Failed to delete prescription.",
        variant: "destructive",
      });
    }
  };

  const getDownloadUrl = (fileName: string) => {
    if (!user) return "";
    const { data } = supabase.storage
      .from("prescriptions")
      .getPublicUrl(`${user.id}/${fileName}`);
    return data.publicUrl;
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              My Prescriptions
            </h1>
            <p className="text-muted-foreground">
              Upload and manage your medical prescriptions
            </p>
          </div>
          <label>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              onChange={handleUpload}
              className="hidden"
              disabled={uploading}
            />
            <Button asChild disabled={uploading}>
              <span className="gap-2 cursor-pointer">
                <Upload className="w-4 h-4" />
                {uploading ? "Uploading..." : "Upload New"}
              </span>
            </Button>
          </label>
        </div>

        {/* Prescriptions List */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-card rounded-2xl border border-border p-6 animate-pulse"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-muted" />
                  <div className="flex-1">
                    <div className="h-5 bg-muted rounded w-48 mb-2" />
                    <div className="h-4 bg-muted rounded w-32" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : prescriptions.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-2xl border border-border">
            <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">No prescriptions uploaded yet</p>
            <label>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleUpload}
                className="hidden"
              />
              <Button asChild>
                <span className="gap-2 cursor-pointer">
                  <Upload className="w-4 h-4" />
                  Upload Your First Prescription
                </span>
              </Button>
            </label>
          </div>
        ) : (
          <div className="space-y-4">
            {prescriptions.map((prescription) => (
              <div
                key={prescription.id}
                className="bg-card rounded-2xl border border-border p-6 shadow-soft flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">
                    {prescription.name.split("_").slice(1).join("_") || prescription.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Uploaded {format(new Date(prescription.created_at), "MMM d, yyyy")}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    asChild
                  >
                    <a
                      href={getDownloadUrl(prescription.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Eye className="w-4 h-4" />
                    </a>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    asChild
                  >
                    <a
                      href={getDownloadUrl(prescription.name)}
                      download
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(prescription.name)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Upload Info */}
        <div className="mt-8 p-6 bg-secondary rounded-2xl border border-border">
          <h3 className="font-semibold text-foreground mb-2">
            About Prescription Uploads
          </h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Supported formats: PDF, JPG, PNG, DOC, DOCX</li>
            <li>• Maximum file size: 10MB</li>
            <li>• Your prescriptions are securely stored and only accessible by you</li>
            <li>• Prescriptions can be attached when booking nurse services</li>
          </ul>
        </div>
      </div>
    </AppLayout>
  );
};

export default PrescriptionsPage;
