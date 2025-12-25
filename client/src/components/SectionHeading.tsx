import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  light?: boolean;
}

export function SectionHeading({ title, subtitle, centered, className, light }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12", centered && "text-center", className)}>
      <h2 className={cn(
        "text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4",
        light ? "text-white" : "text-white"
      )}>
        {title} <span className="text-primary">.</span>
      </h2>
      {subtitle && (
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className={cn(
        "h-1.5 w-20 bg-primary rounded-full mt-6",
        centered && "mx-auto"
      )} />
    </div>
  );
}
