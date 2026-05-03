import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  gradient?: string;
  action?: React.ReactNode;
  pattern?: "dots" | "nodes" | "none";
}

const GRADIENT_CONFIG: Record<string, {
  bg: string; iconBg: string; iconText: string; orb1: string; orb2: string; text: string;
}> = {
  orange: {
    bg: "from-orange-500 via-amber-500 to-orange-600",
    iconBg: "bg-white/20", iconText: "text-white",
    orb1: "from-yellow-300/40 to-transparent", orb2: "from-red-400/30 to-transparent",
    text: "text-white",
  },
  blue: {
    bg: "from-blue-600 via-indigo-500 to-blue-700",
    iconBg: "bg-white/20", iconText: "text-white",
    orb1: "from-cyan-300/40 to-transparent", orb2: "from-violet-400/30 to-transparent",
    text: "text-white",
  },
  green: {
    bg: "from-emerald-600 via-teal-500 to-emerald-700",
    iconBg: "bg-white/20", iconText: "text-white",
    orb1: "from-lime-300/40 to-transparent", orb2: "from-cyan-400/30 to-transparent",
    text: "text-white",
  },
  purple: {
    bg: "from-violet-600 via-purple-500 to-violet-700",
    iconBg: "bg-white/20", iconText: "text-white",
    orb1: "from-pink-300/40 to-transparent", orb2: "from-indigo-400/30 to-transparent",
    text: "text-white",
  },
  pink: {
    bg: "from-pink-600 via-rose-500 to-pink-700",
    iconBg: "bg-white/20", iconText: "text-white",
    orb1: "from-orange-300/40 to-transparent", orb2: "from-violet-400/30 to-transparent",
    text: "text-white",
  },
  indigo: {
    bg: "from-indigo-600 via-blue-500 to-indigo-700",
    iconBg: "bg-white/20", iconText: "text-white",
    orb1: "from-sky-300/40 to-transparent", orb2: "from-purple-400/30 to-transparent",
    text: "text-white",
  },
  teal: {
    bg: "from-teal-600 via-cyan-500 to-teal-700",
    iconBg: "bg-white/20", iconText: "text-white",
    orb1: "from-emerald-300/40 to-transparent", orb2: "from-blue-400/30 to-transparent",
    text: "text-white",
  },
  amber: {
    bg: "from-amber-500 via-orange-400 to-amber-600",
    iconBg: "bg-white/20", iconText: "text-white",
    orb1: "from-yellow-300/50 to-transparent", orb2: "from-orange-400/30 to-transparent",
    text: "text-white",
  },
};

export function PageHeader({ title, subtitle, icon, gradient = "orange", action }: PageHeaderProps) {
  const cfg = GRADIENT_CONFIG[gradient] ?? GRADIENT_CONFIG.orange;

  return (
    <div className="relative -mx-4 md:-mx-8 -mt-4 md:-mt-8 mb-8 overflow-hidden">
      {/* Full gradient background */}
      <div className={cn("absolute inset-0 bg-gradient-to-br", cfg.bg)} />

      {/* Motion.ai-style dot/node pattern overlay */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle 1.5px at 12% 30%, white 0%, transparent 100%),
            radial-gradient(circle 1px at 28% 60%, white 0%, transparent 100%),
            radial-gradient(circle 2px at 45% 20%, white 0%, transparent 100%),
            radial-gradient(circle 1px at 62% 70%, white 0%, transparent 100%),
            radial-gradient(circle 1.5px at 78% 35%, white 0%, transparent 100%),
            radial-gradient(circle 1px at 90% 55%, white 0%, transparent 100%),
            radial-gradient(circle 1px at 35% 85%, white 0%, transparent 100%),
            radial-gradient(circle 2px at 55% 50%, white 0%, transparent 100%),
            radial-gradient(circle 1px at 8% 75%, white 0%, transparent 100%)`,
        }}
      />

      {/* Connection lines pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="xMidYMid slice">
        <line x1="12%" y1="30%" x2="28%" y2="60%" stroke="white" strokeWidth="0.5"/>
        <line x1="28%" y1="60%" x2="45%" y2="20%" stroke="white" strokeWidth="0.5"/>
        <line x1="45%" y1="20%" x2="62%" y2="70%" stroke="white" strokeWidth="0.5"/>
        <line x1="62%" y1="70%" x2="78%" y2="35%" stroke="white" strokeWidth="0.5"/>
        <line x1="78%" y1="35%" x2="90%" y2="55%" stroke="white" strokeWidth="0.5"/>
        <line x1="8%" y1="75%" x2="28%" y2="60%" stroke="white" strokeWidth="0.5"/>
        <line x1="45%" y1="20%" x2="78%" y2="35%" stroke="white" strokeWidth="0.5"/>
      </svg>

      {/* Radial glow orbs */}
      <div className={cn("absolute -top-16 -right-16 w-64 h-64 rounded-full blur-3xl bg-gradient-to-br opacity-50", cfg.orb1)} />
      <div className={cn("absolute -bottom-12 -left-12 w-48 h-48 rounded-full blur-3xl bg-gradient-to-br opacity-40", cfg.orb2)} />

      {/* Large decorative text watermark */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 text-8xl font-display font-black text-white/5 select-none pointer-events-none tracking-tighter hidden md:block">
        {title.slice(0, 2).toUpperCase()}
      </div>

      {/* Content */}
      <div className="relative px-4 md:px-8 pt-8 pb-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-6xl mx-auto">
          <div className="flex items-start gap-4">
            {icon && (
              <div className={cn("mt-0.5 p-3 rounded-2xl backdrop-blur-sm border border-white/25 shrink-0", cfg.iconBg)}>
                <span className={cfg.iconText}>{icon}</span>
              </div>
            )}
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-white drop-shadow-sm">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-1.5 text-white/75 text-sm md:text-base max-w-xl leading-relaxed">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          {action && (
            <div className="shrink-0">
              {action}
            </div>
          )}
        </div>
      </div>

      {/* Bottom fade edge */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
    </div>
  );
}
