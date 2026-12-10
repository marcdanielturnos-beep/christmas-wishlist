export function DanielEagleDance() {
  return (
    <div
      className="inline-flex flex-col items-center justify-center select-none mb-3"
      role="img"
      aria-label="Cute animated character of Daniel with ash grey hair and bangs, eyeglasses, black shirt, grey trousers, and orange sneakers dancing the Eagle Dance"
    >
      <svg
        className="w-60 sm:w-64 h-auto overflow-visible"
        viewBox="0 0 180 156"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Warm Editorial Backdrop Circle */}
        <circle cx="90" cy="82" r="56" fill="#D8B77A" fillOpacity="0.16" />

        {/* Soft Ground Shadow */}
        <ellipse cx="90" cy="144" rx="40" ry="6" fill="#4E3925" fillOpacity="0.13" />

        {/* Floating Musical Notes & Sparkles */}
        <g className="animate-eagle-note">
          <path
            d="M28 42V28L38 25V39"
            stroke="#783F43"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="25.5" cy="42" r="2.8" fill="#783F43" />
          <circle cx="35.5" cy="39" r="2.8" fill="#783F43" />
        </g>

        <g className="animate-eagle-note" style={{ animationDelay: '0.6s' }}>
          <path
            d="M149 36V22L157 24"
            stroke="#78866B"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="146.5" cy="36" r="2.8" fill="#78866B" />
        </g>

        <path
          className="animate-doom-sparkle"
          d="M150 64L151.8 68.2L156 70L151.8 71.8L150 76L148.2 71.8L144 70L148.2 68.2L150 64Z"
          fill="#D8B77A"
        />
        <path
          className="animate-doom-sparkle"
          style={{ animationDelay: '0.8s' }}
          d="M30 68L31.6 71.4L35 73L31.6 74.6L30 78L28.4 74.6L25 73L28.4 71.4L30 68Z"
          fill="#D8B77A"
        />

        {/* Animated Dancing Character Body */}
        <g className="animate-eagle-body">
          {/* Left Eagle-Wing Arm (Black Sleeve + Forearm + Cute Hand) */}
          <g className="animate-eagle-wing-left">
            {/* Motion swoop line */}
            <path
              d="M24 58C20 65 20 73 24 80"
              stroke="#D8B77A"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Forearm */}
            <path
              d="M66 76C52 74 40 69 30 65"
              stroke="#F3CBB0"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M66 76C52 74 40 69 30 65"
              stroke="#4E3925"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            {/* Black T-shirt Short Sleeve */}
            <path
              d="M69 70L53 68L50 80L67 82Z"
              fill="#262423"
              stroke="#4E3925"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            {/* Cute Spread Eagle Hand */}
            <circle
              cx="27"
              cy="64"
              r="5.6"
              fill="#F3CBB0"
              stroke="#4E3925"
              strokeWidth="1.6"
            />
            <path
              d="M23 61L18 57M25 59L23 54M22 65L17 65"
              stroke="#4E3925"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>

          {/* Right Eagle-Wing Arm */}
          <g className="animate-eagle-wing-right">
            {/* Motion swoop line */}
            <path
              d="M156 58C160 65 160 73 156 80"
              stroke="#D8B77A"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Forearm */}
            <path
              d="M114 76C128 74 140 69 150 65"
              stroke="#F3CBB0"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M114 76C128 74 140 69 150 65"
              stroke="#4E3925"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            {/* Black T-shirt Short Sleeve */}
            <path
              d="M111 70L127 68L130 80L113 82Z"
              fill="#262423"
              stroke="#4E3925"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            {/* Cute Spread Eagle Hand */}
            <circle
              cx="153"
              cy="64"
              r="5.6"
              fill="#F3CBB0"
              stroke="#4E3925"
              strokeWidth="1.6"
            />
            <path
              d="M157 61L162 57M155 59L157 54M158 65L163 65"
              stroke="#4E3925"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>

          {/* Grey Trousers (Stylish Relaxed Fit in Dance Stance) */}
          <path
            d="M71 98H109L114 130H96L90 112L84 130H66L71 98Z"
            fill="#808389"
            stroke="#4E3925"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Trouser Crease Highlights */}
          <path
            d="M77 104L74 126M103 104L106 126"
            stroke="#65686E"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Cute Orange Sneakers with Crisp White Soles */}
          {/* Left Sneaker */}
          <path
            d="M64 129H85V136C85 139 83 141 80 141H61C58 141 57 138 58 135C59 131 61 129 64 129Z"
            fill="#EA7326"
            stroke="#4E3925"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M58 138H85V140.5C85 141.3 84.3 142 83.5 142H60C58.8 142 58 141 58 139.5V138Z"
            fill="#FFFDF9"
            stroke="#4E3925"
            strokeWidth="1.3"
          />
          <path
            d="M66 132H72M64 135H70"
            stroke="#FFFDF9"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Right Sneaker */}
          <path
            d="M95 129H116C119 129 121 131 122 135C123 138 122 141 119 141H100C97 141 95 139 95 136V129Z"
            fill="#EA7326"
            stroke="#4E3925"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M95 138H122V139.5C122 141 121.2 142 120 142H96.5C95.7 142 95 141.3 95 140.5V138Z"
            fill="#FFFDF9"
            stroke="#4E3925"
            strokeWidth="1.3"
          />
          <path
            d="M108 132H114M110 135H116"
            stroke="#FFFDF9"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Black T-Shirt Torso */}
          <path
            d="M68 69C68 66 71 64 75 64H105C109 64 112 66 112 69L110 100H70L68 69Z"
            fill="#262423"
            stroke="#4E3925"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Subtle Crewneck Collar & Highlight */}
          <path
            d="M82 64C84 69 96 69 98 64"
            stroke="#4B4846"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Tiny Cute Green Detail on Chest */}
          <ellipse cx="100" cy="77" rx="3" ry="1.6" fill="#78866B" />

          {/* Cute Head with Ash Grey Hair */}
          <g className="animate-eagle-head">
            {/* Neck */}
            <rect
              x="85"
              y="56"
              width="10"
              height="10"
              rx="4"
              fill="#F3CBB0"
              stroke="#4E3925"
              strokeWidth="1.5"
            />

            {/* Ears */}
            <circle
              cx="65"
              cy="44"
              r="4.8"
              fill="#F3CBB0"
              stroke="#4E3925"
              strokeWidth="1.6"
            />
            <circle
              cx="115"
              cy="44"
              r="4.8"
              fill="#F3CBB0"
              stroke="#4E3925"
              strokeWidth="1.6"
            />

            {/* Cute Rounded Face */}
            <rect
              x="67"
              y="22"
              width="46"
              height="40"
              rx="20"
              fill="#F6D5BE"
              stroke="#4E3925"
              strokeWidth="1.8"
            />

            {/* Stylish Fluffy Ash Grey Hair with Prominent Layered Bangs */}
            <path
              d="M64 41C62 25 69 13 84 12C90 9 99 10 105 14C115 17 119 27 116 41C114 35 111 32 108 32L105 37L100 31L94 38L88 31L82 38L76 31L71 36C69 34 66 36 64 41Z"
              fill="#A7ABB0"
              stroke="#4E3925"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Soft Ash Grey Hair Highlights & Bang Strands */}
            <path
              d="M78 18C84 15 93 15 100 18"
              stroke="#D2D6DB"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M76 23C75 28 74 32 72 35M88 22C88 27 87 31 85 35M101 23C102 28 103 31 105 35"
              stroke="#7F8389"
              strokeWidth="1.3"
              strokeLinecap="round"
            />

            {/* Rosy Cute Cheeks */}
            <ellipse cx="75" cy="49.5" rx="3.8" ry="2.2" fill="#E3978F" fillOpacity="0.55" />
            <ellipse cx="105" cy="49.5" rx="3.8" ry="2.2" fill="#E3978F" fillOpacity="0.55" />

            {/* Happy Smiling Eyes */}
            <path
              d="M76.5 43.5C78 41.2 81.2 41.2 82.7 43.5"
              stroke="#4E3925"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M97.3 43.5C98.8 41.2 102 41.2 103.5 43.5"
              stroke="#4E3925"
              strokeWidth="1.9"
              strokeLinecap="round"
            />

            {/* Cute Eyeglasses */}
            <g>
              {/* Side Temples */}
              <path
                d="M66 42H71M109 42H114"
                stroke="#4E3925"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              {/* Left & Right Lenses */}
              <rect
                x="71"
                y="37.5"
                width="16"
                height="11.5"
                rx="4.5"
                fill="#FFFDF9"
                fillOpacity="0.3"
                stroke="#4E3925"
                strokeWidth="1.8"
              />
              <rect
                x="93"
                y="37.5"
                width="16"
                height="11.5"
                rx="4.5"
                fill="#FFFDF9"
                fillOpacity="0.3"
                stroke="#4E3925"
                strokeWidth="1.8"
              />
              {/* Nose Bridge */}
              <path
                d="M87 42.5C88.5 41.2 91.5 41.2 93 42.5"
                stroke="#4E3925"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Subtle Lens Glints */}
              <path
                d="M74.5 40.5L76.5 39.5M96.5 40.5L98.5 39.5"
                stroke="#FFFFFF"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </g>

            {/* Big Joyful Eagle-Dance Smile */}
            <path
              d="M84.5 51C86.8 55.5 93.2 55.5 95.5 51Z"
              fill="#783F43"
              stroke="#4E3925"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M86.5 52H93.5"
              stroke="#FFFDF9"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
