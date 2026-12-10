import { Gift } from 'lucide-react';

interface CustomProductArtworkProps {
  variant?: 'gta-vi' | 'nespresso-caramel' | 'fallback';
  title: string;
}

export function CustomProductArtwork({
  variant = 'fallback',
  title,
}: CustomProductArtworkProps) {
  if (variant === 'gta-vi') {
    return (
      <div
        className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F2ECE0] via-[#EAE2D2] to-[#E2D6C3] p-6"
        role="img"
        aria-label={title}
      >
        <svg
          viewBox="0 0 360 270"
          className="w-full h-full max-w-[280px] drop-shadow-[0_18px_24px_rgba(45,32,20,0.22)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="viceSky" x1="100" y1="50" x2="260" y2="235" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B254A" />
              <stop offset="38%" stopColor="#9B4A66" />
              <stop offset="72%" stopColor="#E48F68" />
              <stop offset="100%" stopColor="#F5C982" />
            </linearGradient>
            <linearGradient id="caseSpine" x1="94" y1="22" x2="110" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1A357A" />
              <stop offset="50%" stopColor="#284FA8" />
              <stop offset="100%" stopColor="#162A60" />
            </linearGradient>
            <linearGradient id="glassGlare" x1="105" y1="22" x2="255" y2="248" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
              <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Soft Studio Contact Shadow */}
          <ellipse cx="184" cy="252" rx="86" ry="8" fill="#4E3925" fillOpacity="0.16" />

          {/* Translucent Blue PS5 Outer Case Frame */}
          <rect x="94" y="18" width="172" height="230" rx="10" fill="#1C3F94" />
          <rect x="94" y="18" width="14" height="230" rx="6" fill="url(#caseSpine)" />

          {/* Cover Artwork Insert */}
          <rect x="108" y="22" width="152" height="222" rx="4" fill="url(#viceSky)" />

          {/* PS5 Official Crisp White Top Banner */}
          <path d="M108 26C108 23.8 109.8 22 112 22H256C258.2 22 260 23.8 260 26V48H108V26Z" fill="#FDFDFC" />
          <rect x="108" y="47" width="152" height="2.5" fill="#1C3F94" />

          {/* PS5 Header Typography */}
          <text
            x="184"
            y="40"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="12.5"
            letterSpacing="3"
            fill="#141414"
          >
            PS5
          </text>

          {/* Warm Setting Sun */}
          <circle cx="184" cy="142" r="42" fill="#FDE0A6" fillOpacity="0.88" />
          <rect x="140" y="156" width="88" height="3" fill="#E69269" fillOpacity="0.55" />
          <rect x="142" y="164" width="84" height="4" fill="#D57A63" fillOpacity="0.65" />

          {/* Silhouetted Palm Fronds */}
          <path
            d="M118 244C122 206 130 176 142 152M142 152C127 146 116 150 109 158M142 152C130 137 120 135 110 138M142 152C154 142 164 144 171 151M142 152C151 135 161 132 168 134"
            stroke="#261832"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M248 244C244 212 238 188 229 168M229 168C216 162 207 166 202 173M229 168C241 160 250 163 257 170M229 168C237 154 247 152 255 155"
            stroke="#261832"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Bold Editorial VI Emblem */}
          <text
            x="184"
            y="148"
            textAnchor="middle"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontWeight="700"
            fontSize="68"
            letterSpacing="2"
            fill="#FFFDF9"
            stroke="#261832"
            strokeWidth="1.5"
          >
            VI
          </text>
          <text
            x="184"
            y="102"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="8.5"
            letterSpacing="3.5"
            fill="#FFF7EB"
          >
            GRAND THEFT AUTO
          </text>

          {/* Bottom Horizon Bar & Edition Mark */}
          <path d="M108 214H260V240C260 242.2 258.2 244 256 244H112C109.8 244 108 242.2 108 240V214Z" fill="#1E1328" fillOpacity="0.82" />
          <text
            x="120"
            y="233"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
            fontSize="7.5"
            letterSpacing="1.6"
            fill="#F5D7A4"
          >
            ASIAN · R3 EDITION
          </text>
          <rect x="234" y="222" width="16" height="14" rx="2" fill="#FFFDF9" />
          <text
            x="242"
            y="232"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="8"
            fill="#1E1328"
          >
            18
          </text>

          {/* Specular Case Sheath Reflection */}
          <rect x="108" y="22" width="152" height="222" rx="4" fill="url(#glassGlare)" />
        </svg>
      </div>
    );
  }

  if (variant === 'nespresso-caramel') {
    return (
      <div
        className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F5EFE4] via-[#EFE6D7] to-[#E7DAC6] p-6"
        role="img"
        aria-label={title}
      >
        <svg
          viewBox="0 0 360 270"
          className="w-full h-full max-w-[300px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="sleeveFront" x1="56" y1="68" x2="215" y2="215" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9C6B3B" />
              <stop offset="52%" stopColor="#C48F52" />
              <stop offset="100%" stopColor="#8A5A2E" />
            </linearGradient>
            <linearGradient id="sleeveTop" x1="56" y1="68" x2="180" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D7A76B" />
              <stop offset="100%" stopColor="#B88348" />
            </linearGradient>
            <radialGradient id="podDome" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(232 138) rotate(55) scale(64 56)">
              <stop offset="0%" stopColor="#F5D399" />
              <stop offset="45%" stopColor="#C98E4B" />
              <stop offset="100%" stopColor="#6D431D" />
            </radialGradient>
            <linearGradient id="podRim" x1="184" y1="182" x2="298" y2="182" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C4E24" />
              <stop offset="50%" stopColor="#E8BE7D" />
              <stop offset="100%" stopColor="#653D1A" />
            </linearGradient>
          </defs>

          {/* Soft Studio Contact Shadows */}
          <ellipse cx="148" cy="212" rx="92" ry="12" fill="#4E3925" fillOpacity="0.13" />
          <ellipse cx="242" cy="204" rx="58" ry="11" fill="#4E3925" fillOpacity="0.18" />

          {/* Vertuo Sleeve Box (Editorial 3D Perspective) */}
          <path d="M52 84L188 54L216 70L80 100L52 84Z" fill="url(#sleeveTop)" />
          <path d="M52 84L80 100V198L52 180V84Z" fill="#6F4521" />
          <path d="M80 100L216 70V168L80 198V100Z" fill="url(#sleeveFront)" />

          {/* Sleeve Accent Caramel Band */}
          <path d="M80 130L216 100V136L80 166V130Z" fill="#FBF5EA" fillOpacity="0.92" />
          <g transform="matrix(0.976 -0.218 0 1 92 146)">
            <text
              x="0"
              y="0"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="700"
              fontSize="7"
              letterSpacing="2.4"
              fill="#7A522B"
            >
              VERTUO · BARISTA CREATIONS
            </text>
            <text
              x="0"
              y="16"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontWeight="700"
              fontSize="16"
              fill="#4E3925"
            >
              Golden Caramel
            </text>
          </g>

          {/* Metallic Gold Vertuo Dome Capsule */}
          <path
            d="M190 176C190 136 213 114 242 114C271 114 294 136 294 176H190Z"
            fill="url(#podDome)"
          />
          {/* Specular Dome Highlight */}
          <path
            d="M214 134C224 124 236 121 247 123"
            stroke="#FFF4DE"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
          {/* Capsule Outer Rim Flange */}
          <ellipse cx="242" cy="178" rx="60" ry="15" fill="url(#podRim)" />
          <ellipse cx="242" cy="175" rx="54" ry="11.5" fill="#F8E4BE" fillOpacity="0.35" />

          {/* Tiny Second Background Capsule Hint */}
          <circle cx="294" cy="196" r="10" fill="#B57B3E" fillOpacity="0.22" />
          <text
            x="242"
            y="229"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
            fontSize="8.5"
            letterSpacing="2.5"
            fill="#765F49"
          >
            MUG 230 ML · 10 CAPSULES
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center bg-[#F3EDE2] px-6 text-center"
      role="img"
      aria-label={title}
    >
      <div className="w-12 h-12 rounded-full border border-[#D8B77A]/60 bg-[#FFFDF9] flex items-center justify-center text-[#783F43] mb-3">
        <Gift className="w-5 h-5" />
      </div>
      <p className="font-serif text-lg font-semibold text-[#4E3925] leading-snug max-w-[200px]">
        {title}
      </p>
      <p className="text-xs text-[#765F49] mt-1">Daniel&apos;s Wishlist 2026</p>
    </div>
  );
}
