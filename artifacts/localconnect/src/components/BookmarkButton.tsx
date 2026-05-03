import { Bookmark, BookmarkCheck } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiPost, apiDelete } from "@/lib/api";
import { cn } from "@/lib/utils";

interface Bookmark { id: string; referenceId: string; }
interface BookmarkResp { bookmarks: Bookmark[]; }

interface Props {
  type: "JOB" | "PRODUCT" | "SERVICE" | "PROPERTY" | "BUSINESS" | "EVENT";
  referenceId: string;
  title: string;
  description?: string;
  className?: string;
}

export function BookmarkButton({ type, referenceId, title, description, className }: Props) {
  const qc = useQueryClient();
  const { data } = useQuery<BookmarkResp>({
    queryKey: ["bookmarks"],
    queryFn: () => apiGet("/bookmarks"),
    staleTime: 30000,
  });

  const isSaved = data?.bookmarks.some((b) => b.referenceId === referenceId) ?? false;

  const save = useMutation({
    mutationFn: () => apiPost("/bookmarks", { type, referenceId, title, description }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bookmarks"] }),
  });

  const remove = useMutation({
    mutationFn: () => apiDelete(`/bookmarks/${referenceId}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bookmarks"] }),
  });

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        isSaved ? remove.mutate() : save.mutate();
      }}
      className={cn(
        "p-2 rounded-lg transition-colors",
        isSaved
          ? "text-primary bg-primary/10 hover:bg-primary/20"
          : "text-muted-foreground hover:text-primary hover:bg-primary/10",
        className
      )}
      title={isSaved ? "Remove bookmark" : "Save bookmark"}
    >
      {isSaved ? (
        <BookmarkCheck className="h-4 w-4" />
      ) : (
        <Bookmark className="h-4 w-4" />
      )}
    </button>
  );
}
