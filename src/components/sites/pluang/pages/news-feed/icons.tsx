import type { CSSProperties } from "react";

interface IconProps {
  className?: string;
  style?: CSSProperties;
}

export function TitleLeadIcon({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="auraAiIconGradient0" x1="5.92853" y1="18.075" x2="18.0786" y2="5.92495" gradientUnits="userSpaceOnUse">
          <stop stopColor="#58F23C" />
          <stop offset="0.394231" stopColor="#178BFF" />
          <stop offset="0.850962" stopColor="#A755FF" />
        </linearGradient>
        <linearGradient id="auraAiIconGradient1" x1="17.8182" y1="6.18567" x2="21.9742" y2="2.02962" gradientUnits="userSpaceOnUse">
          <stop offset="0.158654" stopColor="#9F52F2" />
          <stop offset="0.713784" stopColor="#4CA8FE" />
        </linearGradient>
      </defs>
      <path d="M23.6891 12.3502L19.9797 12.7897C16.2096 13.2364 13.2364 16.2096 12.7898 19.9797L12.3502 23.6891C12.3002 24.1036 11.6962 24.1036 11.6498 23.6891L11.2102 19.9797C10.7635 16.2096 7.79035 13.2364 4.02025 12.7897L0.310899 12.3502C-0.103633 12.3002 -0.103633 11.6962 0.310899 11.6498L4.02025 11.2102C7.79035 10.7635 10.7635 7.79035 11.2102 4.02025L11.6498 0.310899C11.6998 -0.103633 12.3037 -0.103633 12.3502 0.310899L12.7898 4.02025C13.2364 7.79035 16.2096 10.7635 19.9797 11.2102L23.6891 11.6498C24.1036 11.6998 24.1036 12.3037 23.6891 12.3502Z" fill="url(#auraAiIconGradient0)" />
      <path d="M15.8992 4.22736L17.1678 4.37745C18.4579 4.53111 19.4763 5.546 19.6264 6.83605L19.7765 8.10466C19.7944 8.24761 19.9981 8.24761 20.0159 8.10466L20.166 6.83605C20.3197 5.546 21.3346 4.52754 22.6246 4.37745L23.8932 4.22736C24.0362 4.20949 24.0362 4.0058 23.8932 3.98793L22.6246 3.83784C21.3346 3.68418 20.3161 2.66929 20.166 1.37924L20.0159 0.110625C19.9981 -0.0323176 19.7944 -0.0323176 19.7765 0.110625L19.6264 1.37924C19.4728 2.66929 18.4579 3.68775 17.1678 3.83784L15.8992 3.98793C15.7563 4.0058 15.7563 4.20949 15.8992 4.22736Z" fill="url(#auraAiIconGradient1)" />
    </svg>
  );
}
