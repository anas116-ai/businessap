import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  gradient?: string;
  action?: React.ReactNode;
  pattern?: "dots" | "grid" | "waves" | "none";
}

const GRADIENTS: Record<string, string> = {
  orange: "from-orange-500/15 via-amber-400/8 to-transparent",
  blue: "from-blue-500/12 via-indigo-400/6 to-transparent",
  green: "from-emerald-500/12 via-teal-400/6 to-transparent",
  purple: "from-violet-500/12 via-purple-400/6 to-transparent",
  pink: "from-pink-500/12 via-rose-400/6 to-transparent",
  indigo: "from-indigo-500/12 via-blue-400/6 to-transparent",
  teal: "from-teal-500/12 via-cyan-400/6 to-transparent",
};

export function PageHeader({ title, subtitle, icon, gradient = "orange", action }: PageHeaderProps) {
  const grad = GRADIENTS[gradient] ?? GRADIENTS.orange;
  return (
    <div className={cn(
      "relative -mx-4 md:-mx-8 -mt-4 md:-mt-8 mb-8 px-4 md:px-8 pt-8 pb-6 overflow-hidden",
      "border-b border-border/60"
    )}>
      {/* Gradient wash */}
      <div className={cn("absolute inset-0 bg-gradient-to-br", grad)} />
      {/* Decorative orb */}
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-20 blur-3xl bg-gradient-to-br from-primary to-transparent" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          {icon && (
            <div className="mt-0.5 p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
              {icon}
            </div>
          )}
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight">{title}</h1>
            {subtitle && <p className="mt-1 text-muted-foreground text-sm md:text-base">{subtitle}</p>}
          </div>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}
