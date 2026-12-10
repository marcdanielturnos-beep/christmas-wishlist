export function DrDoomIllustration() {
  return (
    <div
      className="inline-flex flex-col items-center justify-center select-none"
      role="img"
      aria-label="Animated Dr. Doom waving hello"
    >
      <svg
        className="w-40 h-auto overflow-visible"
        viewBox="0 0 168 158"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Warm Editorial Aura */}
        <circle cx="80" cy="80" r="62" fill="#D8B77A" fillOpacity="0.14" />
        {/* Soft Ground Shadow */}
        <ellipse cx="78" cy="146" rx="42" ry="6" fill="#4E3925" fillOpacity="0.12" />

        {/* Subtle Gold Holiday Sparkles */}
        <path
          className="animate-doom-sparkle"
          d="M24 38L26.2 43.3L31.5 45.5L26.2 47.7L24 53L21.8 47.7L16.5 45.5L21.8 43.3L24 38Z"
          fill="#D8B77A"
        />
        <path
          className="animate-doom-sparkle"
          style={{ animationDelay: '0.9s' }}
          d="M142 22L143.8 26.2L148 28L143.8 29.8L142 34L140.2 29.8L136 28L140.2 26.2L142 22Z"
          fill="#D8B77A"
        />

        <g className="animate-doom-bob">
          {/* Flowing Sage Cloak Cape */}
          <path
            d="M44 76C34 94 30 124 33 140L121 140C123 124 118 96 108 76Z"
            fill="#56664B"
            stroke="#4E3925"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Subtle Cape Fold Lines */}
          <path
            d="M44 108L41 138M112 108L115 138"
            stroke="#43503A"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Armored Boots */}
          <rect
            x="56"
            y="128"
            width="17"
            height="14"
            rx="4"
            fill="#8D8982"
            stroke="#4E3925"
            strokeWidth="1.8"
          />
          <rect
            x="83"
            y="128"
            width="17"
            height="14"
            rx="4"
            fill="#8D8982"
            stroke="#4E3925"
            strokeWidth="1.8"
          />

          {/* Sage Green Tunic */}
          <path
            d="M52 96L104 96L108 131L48 131Z"
            fill="#78866B"
            stroke="#4E3925"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M78 98V130"
            stroke="#5D6B51"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Brushed Steel Armored Chestplate */}
          <rect
            x="53"
            y="66"
            width="50"
            height="34"
            rx="8"
            fill="#AAA69F"
            stroke="#4E3925"
            strokeWidth="1.8"
          />
          {/* Chestplate Highlight */}
          <path
            d="M60 72H96"
            stroke="#DDD9D0"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Leather Belt & Champagne Gold Buckle */}
          <rect x="51" y="92" width="54" height="9" rx="3" fill="#4E3925" />
          <rect
            x="72"
            y="91"
            width="12"
            height="11"
            rx="2"
            fill="#D8B77A"
            stroke="#4E3925"
            strokeWidth="1.4"
          />

          {/* Signature Gold Cloak Medallion Clasps */}
          <circle
            cx="58"
            cy="72"
            r="5.2"
            fill="#D8B77A"
            stroke="#4E3925"
            strokeWidth="1.4"
          />
          <circle
            cx="98"
            cy="72"
            r="5.2"
            fill="#D8B77A"
            stroke="#4E3925"
            strokeWidth="1.4"
          />
          <path
            d="M63 73C71 78 85 78 93 73"
            stroke="#D8B77A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Left Arm Relaxed */}
          <path
            d="M53 71C42 75 37 89 39 104"
            stroke="#8D8982"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M53 71C42 75 37 89 39 104"
            stroke="#4E3925"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle
            cx="39"
            cy="106"
            r="6.2"
            fill="#B5B1A9"
            stroke="#4E3925"
            strokeWidth="1.6"
          />

          {/* Right Arm Waving Hello */}
          <g className="animate-doom-wave">
            <path
              d="M102 72C115 66 125 52 128 38"
              stroke="#9D9992"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M102 72C115 66 125 52 128 38"
              stroke="#4E3925"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Armored Gauntlet Palm */}
            <circle
              cx="129"
              cy="34"
              r="8.2"
              fill="#C2BEB6"
              stroke="#4E3925"
              strokeWidth="1.7"
            />
            {/* Waving Gauntlet Fingers */}
            <path
              d="M123 27L120 20M128 25L128 17M133 27L136 20M136 32L141 29"
              stroke="#4E3925"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Subtle Motion Arcs */}
            <path
              d="M142 29C146 34 146 41 142 46"
              stroke="#783F43"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M148 26C153 33 153 42 148 49"
              stroke="#D8B77A"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>

          {/* Hooded Cowl */}
          <path
            d="M47 46C47 23 59 13 78 13C97 13 109 23 109 46C109 60 100 69 78 69C56 69 47 60 47 46Z"
            fill="#78866B"
            stroke="#4E3925"
            strokeWidth="1.8"
          />
          {/* Deep Hood Interior */}
          <path
            d="M55 46C55 29 65 21 78 21C91 21 101 29 101 46C101 56 92 63 78 63C64 63 55 56 55 46Z"
            fill="#3B4633"
          />

          {/* Iconic Steel Mask */}
          <path
            d="M61 34C61 27 68 23 78 23C88 23 95 27 95 34V49C95 57 87 63 78 63C69 63 61 57 61 49V34Z"
            fill="#CCC8BF"
            stroke="#4E3925"
            strokeWidth="1.7"
          />
          {/* Mask Bridge & Rivets */}
          <path
            d="M78 24V46"
            stroke="#9B968D"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M64 35L74 38M92 35L82 38"
            stroke="#4E3925"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Expressive Friendly Eyes */}
          <ellipse
            cx="70"
            cy="40.5"
            rx="3.4"
            ry="2.2"
            fill="#FFFDF9"
            stroke="#4E3925"
            strokeWidth="1.1"
          />
          <ellipse
            cx="86"
            cy="40.5"
            rx="3.4"
            ry="2.2"
            fill="#FFFDF9"
            stroke="#4E3925"
            strokeWidth="1.1"
          />
          {/* Mouth Grille */}
          <rect
            x="69.5"
            y="49.5"
            width="17"
            height="7.5"
            rx="2"
            fill="#8D8982"
            stroke="#4E3925"
            strokeWidth="1.2"
          />
          <path
            d="M74 49.5V57M78 49.5V57M82 49.5V57"
            stroke="#4E3925"
            strokeWidth="1.1"
          />

          {/* Festive Burgundy Holly Accent on Hood */}
          <path
            d="M95 20C101 16 108 17 110 22C105 24 100 24 95 20Z"
            fill="#56664B"
            stroke="#4E3925"
            strokeWidth="1.1"
          />
          <circle
            cx="98"
            cy="24"
            r="3"
            fill="#783F43"
            stroke="#4E3925"
            strokeWidth="1"
          />
          <circle
            cx="103"
            cy="26"
            r="2.6"
            fill="#783F43"
            stroke="#4E3925"
            strokeWidth="1"
          />
        </g>
      </svg>
    </div>
  );
}
