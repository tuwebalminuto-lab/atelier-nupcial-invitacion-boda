import React, { useState } from 'react';
import { ThemePalette } from '../types/wedding';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  theme: ThemePalette;
  className?: string;
  imgClassName?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  caption,
  theme,
  className = '',
  imgClassName = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center p-6 text-center overflow-hidden ${className}`}
        style={{
          background: `linear-gradient(155deg, ${theme.surface} 0%, ${theme.canvas} 100%)`,
          border: `1px solid ${theme.border}`,
        }}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-70"
        >
          <circle cx="18" cy="18" r="16" stroke={theme.accent} strokeWidth="1" />
          <path
            d="M18 10C15.5 13 14 16 14 18.5C14 21 15.8 23 18 23C20.2 23 22 21 22 18.5C22 16 20.5 13 18 10Z"
            stroke={theme.accent}
            strokeWidth="1"
          />
        </svg>
        <p className="font-editorial text-lg italic" style={{ color: theme.text }}>
          {caption || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: theme.surface }}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-700 ${imgClassName}`}
      />
    </div>
  );
};
