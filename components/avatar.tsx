// Custom hand-drawn SVG character of Suraj.
// Built from scratch — not a template, not AI-generated.
// Designed to match the site's dark/emerald aesthetic.

type Props = {
  size?: number;
  className?: string;
};

export default function Avatar({ size = 96, className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 320 400"
      width={size}
      height={(size * 400) / 320}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Suraj Khonde"
      className={className}
    >
      <defs>
        <radialGradient id="av-glow" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#34d399" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="av-skin" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#b88456" />
          <stop offset="55%" stopColor="#c9986a" />
          <stop offset="100%" stopColor="#94673e" />
        </linearGradient>
        <linearGradient id="av-shirt" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#15171a" />
          <stop offset="100%" stopColor="#08090a" />
        </linearGradient>
        <linearGradient id="av-hair" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#1d1612" />
          <stop offset="100%" stopColor="#0a0706" />
        </linearGradient>
        <linearGradient id="av-hairhi" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2a1f17" />
          <stop offset="100%" stopColor="#0a0706" />
        </linearGradient>
      </defs>

      <circle cx="160" cy="180" r="160" fill="url(#av-glow)" />

      {/* shirt */}
      <path
        d="M 56 400 L 76 338 Q 118 318 160 318 Q 202 318 244 338 L 264 400 Z"
        fill="url(#av-shirt)"
        stroke="#1d1f23"
        strokeWidth="1.2"
      />
      {/* emerald collar accent */}
      <path
        d="M 138 332 L 152 350 L 168 350 L 182 332"
        fill="none"
        stroke="#34d399"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* neck */}
      <path
        d="M 142 286 Q 142 318 153 334 L 167 334 Q 178 318 178 286 Z"
        fill="url(#av-skin)"
        opacity="0.95"
      />
      <path
        d="M 142 290 Q 160 304 178 290 Q 178 296 174 302 L 146 302 Q 142 296 142 290 Z"
        fill="#000"
        opacity="0.18"
      />

      {/* hair back */}
      <path
        d="M 86 254 C 78 145 130 96 162 96 C 200 96 244 138 240 224 C 240 248 232 244 232 244 C 232 196 224 178 212 168 C 198 156 178 152 160 154 C 142 152 122 158 110 174 C 98 188 92 220 92 252 Z"
        fill="url(#av-hair)"
      />

      {/* face */}
      <path
        d="M 108 218 Q 105 178 130 162 Q 162 152 192 168 Q 218 180 220 220 Q 220 256 210 280 Q 198 300 178 308 Q 160 312 142 308 Q 122 300 110 280 Q 100 256 108 218 Z"
        fill="url(#av-skin)"
        stroke="#7a4f2c"
        strokeWidth="0.4"
        strokeOpacity="0.3"
      />
      {/* face shadow right */}
      <path
        d="M 195 175 Q 218 200 218 240 Q 215 275 200 295 Q 188 305 178 308 Q 200 270 200 220 Z"
        fill="#000"
        opacity="0.11"
      />
      {/* stubble suggestion */}
      <path
        d="M 138 290 Q 160 296 182 290 Q 180 300 160 304 Q 140 300 138 290 Z"
        fill="#3a2618"
        opacity="0.18"
      />

      {/* ears */}
      <path
        d="M 105 232 Q 96 238 99 256 Q 103 268 110 264"
        fill="url(#av-skin)"
        stroke="#7a4f2c"
        strokeWidth="0.5"
        strokeOpacity="0.4"
      />
      <path
        d="M 220 232 Q 228 238 226 256 Q 222 268 215 264"
        fill="url(#av-skin)"
        stroke="#7a4f2c"
        strokeWidth="0.5"
        strokeOpacity="0.4"
      />

      {/* hair front sweep */}
      <path
        d="M 218 165 C 230 170 232 188 224 208 C 218 218 206 218 196 212 C 184 204 168 206 158 210 C 144 213 128 210 116 200 C 108 190 102 175 104 162 C 110 150 130 142 158 138 C 195 142 215 152 218 165 Z"
        fill="url(#av-hairhi)"
      />
      <path
        d="M 180 178 Q 175 192 178 200"
        stroke="#2a1f17"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      {/* eyebrows */}
      <path
        d="M 118 218 Q 132 211 150 215"
        stroke="#0a0706"
        strokeWidth="4.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 170 215 Q 188 211 202 218"
        stroke="#0a0706"
        strokeWidth="4.2"
        fill="none"
        strokeLinecap="round"
      />

      {/* LEFT eye */}
      <path
        d="M 118 236 Q 134 228 150 236 Q 144 250 132 250 Q 121 250 118 236 Z"
        fill="#f0ece8"
      />
      <ellipse cx="134" cy="240" rx="7" ry="9" fill="#34d399" />
      <ellipse cx="134" cy="240" rx="4.5" ry="6" fill="#065f46" />
      <ellipse cx="134" cy="240" rx="2.5" ry="3.5" fill="#000" />
      <circle cx="137" cy="236" r="1.8" fill="#ffffff" />
      <circle cx="131" cy="243" r="1" fill="#ffffff" opacity="0.55" />
      <path
        d="M 118 236 Q 134 228 150 236"
        stroke="#0a0706"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 117 238 Q 119 236 121 237"
        stroke="#0a0706"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* RIGHT eye */}
      <path
        d="M 172 236 Q 188 228 204 236 Q 200 250 188 250 Q 177 250 172 236 Z"
        fill="#f0ece8"
      />
      <ellipse cx="188" cy="240" rx="7" ry="9" fill="#34d399" />
      <ellipse cx="188" cy="240" rx="4.5" ry="6" fill="#065f46" />
      <ellipse cx="188" cy="240" rx="2.5" ry="3.5" fill="#000" />
      <circle cx="191" cy="236" r="1.8" fill="#ffffff" />
      <circle cx="185" cy="243" r="1" fill="#ffffff" opacity="0.55" />
      <path
        d="M 172 236 Q 188 228 204 236"
        stroke="#0a0706"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 203 238 Q 205 236 207 237"
        stroke="#0a0706"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* nose */}
      <path
        d="M 158 256 Q 154 270 156 277 Q 162 280 167 276"
        stroke="#7a4f2c"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M 158 275 Q 161 277 164 275"
        stroke="#7a4f2c"
        strokeWidth="0.8"
        fill="none"
        strokeLinecap="round"
        opacity="0.4"
      />

      {/* mouth */}
      <path
        d="M 148 287 Q 160 292 172 287"
        stroke="#3a2018"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 152 292 Q 160 295 168 292"
        stroke="#7a4f2c"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
