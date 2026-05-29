import React from "react";
import { LucideIcon } from "lucide-react";

interface ImagePlaceholderProps {
  text?: string;
  icon?: LucideIcon;
  className?: string;
}

export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({ 
  text = "Sugestão de Imagem Aqui", 
  icon: Icon,
  className = "" 
}) => {
  return (
    <div className={`relative flex flex-col items-center justify-center p-8 overflow-hidden rounded-2xl bg-gradient-to-br from-stone-800 to-stone-900 animate-pulse min-h-[300px] w-full ${className}`}>
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full blur-2xl -mr-10 -mt-10"></div>
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary opacity-10 rounded-full blur-3xl -ml-10 -mb-10"></div>
      
      <div className="z-10 flex flex-col items-center gap-4 text-center border border-white/10 p-6 rounded-xl bg-black/20 backdrop-blur-sm">
        {Icon && <Icon className="w-10 h-10 text-accent opacity-80" strokeWidth={1.5} />}
        <span className="text-sm font-medium tracking-wide text-white/70 uppercase">
          {text}
        </span>
      </div>
    </div>
  );
};
