import { useCreateJob } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Briefcase } from "lucide-react";

export function JobPost() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createJob = useCreateJob();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      category: formData.get("category") as string,
      description: formData.get("description") as string,
      timings: formData.get("timings") as string,
      payAmount: Number(formData.get("payAmount")),
      payType: formData.get("payType") as string,
      totalPositions: Number(formData.get("totalPositions")),
      locationAddress: formData.get("locationAddress") as string,
      workType: formData.get("workType") as string,
      skillsRequired: (formData.get("skillsRequired") as string).split(",").map(s => s.trim()),
      isUrgent: formData.get("isUrgent") === "on",
    };

    createJob.mutate({ data }, {
      onSuccess: (job) => {
        toast({ title: "Job Posted Successfully", description: "Your job has been listed." });
        setLocation(`/jobs/${job.id}`);
      },
      onError: () => {
        toast({ title: "Failed to post job", description: "Please try again later.", variant: "destructive" });
      }
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold font-display flex items-center gap-2">
          <Briefcase className="w-8 h-8 text-primary" />
          Post a Job
        </h1>
        <p className="text-muted-foreground">Find the right talent for your business.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-card border rounded-xl p-6 md:p-8 shadow-sm space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Job Title</label>
            <input required name="title" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="e.g. Retail Sales Associate" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <select required name="category" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option value="Retail">Retail</option>
              <option value="Hospitality">Hospitality</option>
              <option value="Construction">Construction</option>
              <option value="IT">IT & Tech</option>
              <option value="Delivery">Delivery & Logistics</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Description</label>
          <textarea required name="description" className="w-full flex min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="Describe the responsibilities and requirements..."></textarea>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Pay Amount (₹)</label>
            <input required type="number" name="payAmount" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="e.g. 15000" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Pay Type</label>
            <select required name="payType" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option value="Monthly">Monthly</option>
              <option value="Daily">Daily</option>
              <option value="Hourly">Hourly</option>
              <option value="Per Task">Per Task</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Number of Positions</label>
            <input required type="number" name="totalPositions" defaultValue={1} min={1} className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Timings</label>
            <input required name="timings" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="e.g. 9 AM - 6 PM" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Work Type</label>
            <select required name="workType" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Freelance">Freelance</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Location Address</label>
          <input required name="locationAddress" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="Full address" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Skills Required (comma separated)</label>
          <input required name="skillsRequired" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="e.g. Communication, Sales, English" />
        </div>

        <div className="flex items-center space-x-2">
          <input type="checkbox" id="isUrgent" name="isUrgent" className="h-4 w-4 rounded border-primary text-primary focus:ring-primary" />
          <label htmlFor="isUrgent" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Mark as Urgent Requirement
          </label>
        </div>

        <div className="pt-4 border-t flex justify-end">
          <Button type="submit" size="lg" disabled={createJob.isPending}>
            {createJob.isPending ? "Posting..." : "Post Job"}
          </Button>
        </div>
      </form>
    </div>
  );
}
