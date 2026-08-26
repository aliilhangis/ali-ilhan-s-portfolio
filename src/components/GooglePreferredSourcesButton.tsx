import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

interface GooglePreferredSourcesButtonProps {
  variant?: "default" | "outline" | "compact";
  className?: string;
}

const GooglePreferredSourcesButton = ({
  variant = "default",
  className = "",
}: GooglePreferredSourcesButtonProps) => {
  const baseStyles =
    "gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]";

  if (variant === "compact") {
    return (
      <a
        href="https://www.google.com/preferences/source?q=aliilhan.com.tr"
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-accent transition-colors ${className}`}
      >
        <Star className="w-3.5 h-3.5 fill-current" />
        Google'da Tercih Et
      </a>
    );
  }

  if (variant === "outline") {
    return (
      <Button
        variant="outline"
        size="sm"
        className={`${baseStyles} border-primary/50 hover:border-primary hover:bg-primary/10 hover:text-primary ${className}`}
        asChild
      >
        <a
          href="https://www.google.com/preferences/source?q=aliilhan.com.tr"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Star className="w-4 h-4" />
          Google'da Tercih Et
        </a>
      </Button>
    );
  }

  return (
    <Button
      size="sm"
      className={`${baseStyles} bg-gradient-accent text-accent-foreground hover:shadow-glow ${className}`}
      asChild
    >
      <a
        href="https://www.google.com/preferences/source?q=aliilhan.com.tr"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Star className="w-4 h-4" />
        Google'da Tercih Et
      </a>
    </Button>
  );
};

export default GooglePreferredSourcesButton;
