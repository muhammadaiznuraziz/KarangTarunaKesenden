import React, { useState } from "react";
import { Image, User, Compass, Newspaper, FolderHeart } from "lucide-react";

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt?: string;
  className?: string;
  type?: "person" | "program" | "activity" | "news" | "gallery" | "general";
}

export default function ImageWithFallback({
  src,
  alt,
  className,
  type = "general",
  ...props
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false);

  // If the image source is empty or has failed to load, display a beautiful gradient placeholder
  if (!src || src.trim() === "" || error) {
    const getIcon = () => {
      switch (type) {
        case "person":
          return <User className="w-10 h-10 text-slate-400/50" />;
        case "program":
          return <Compass className="w-12 h-12 text-sky-400/50" />;
        case "activity":
          return <FolderHeart className="w-12 h-12 text-amber-400/50" />;
        case "news":
          return <Newspaper className="w-12 h-12 text-emerald-400/50" />;
        case "gallery":
          return <Image className="w-10 h-10 text-slate-400/50" />;
        default:
          return <Image className="w-10 h-10 text-slate-400/50" />;
      }
    };

    const getGradient = () => {
      switch (type) {
        case "person":
          return "from-slate-800 to-slate-950";
        case "program":
          return "from-slate-900 via-sky-950/20 to-slate-950";
        case "activity":
          return "from-slate-900 via-amber-950/20 to-slate-950";
        case "news":
          return "from-slate-900 via-emerald-950/20 to-slate-950";
        case "gallery":
          return "from-slate-800 to-slate-900";
        default:
          return "from-slate-800 to-slate-950";
      }
    };

    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${getGradient()} flex flex-col items-center justify-center p-4 border border-slate-800/50 rounded-2xl select-none`}
        id="fallback-image-container"
      >
        {getIcon()}
        {alt && (
          <span className="text-[10px] text-slate-500 font-mono text-center mt-2 line-clamp-1 max-w-[80%]">
            {alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      referrerPolicy="no-referrer"
      {...props}
    />
  );
}
