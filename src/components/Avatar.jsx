import "./Avatar.css";

const INK = "#222";
const LINE = { stroke: INK, strokeWidth: 2.5 };

// Eyes, cheeks and a smile. y = eye height, w = how far apart the eyes are
function Face({ y, w = 8, blush = "#FFB3C7", smile = true }) {
  return (
    <>
      <ellipse cx={40 - w - 6} cy={y + 10} rx="4.5" ry="2.8" fill={blush} />
      <ellipse cx={40 + w + 6} cy={y + 10} rx="4.5" ry="2.8" fill={blush} />
      <ellipse className="avatar-eye" cx={40 - w} cy={y} rx="3.2" ry="4.2" fill={INK} />
      <ellipse className="avatar-eye" cx={40 + w} cy={y} rx="3.2" ry="4.2" fill={INK} />
      {smile && <path d={`M36 ${y + 8}q4 4 8 0`} fill="none" {...LINE} strokeLinecap="round" />}
    </>
  );
}

function Feet({ color, y = 84 }) {
  return (
    <>
      <ellipse cx="30" cy={y} rx="7" ry="4" fill={color} {...LINE} />
      <ellipse cx="50" cy={y} rx="7" ry="4" fill={color} {...LINE} />
    </>
  );
}

const BEAN_BODY = "M14 58c0-27 11-44 26-44s26 17 26 44c0 15-12 23-26 23S14 73 14 58z";
const LEAF = "M40 12c3-9 14-10 17-4-6 0-11 3-14 9";

const CHARACTERS = {
  bean: () => (
    <>
      <path d={LEAF} fill="#7BC67E" {...LINE} />
      <path d={BEAN_BODY} fill="#FEF08A" {...LINE} />
      <Face y={46} />
      <Feet color="#FEF08A" />
    </>
  ),
  cloud: () => (
    <>
      <path d="M16 74c-10 0-12-16-2-18-4-14 12-22 20-12 4-12 22-12 24 2 12-2 16 16 6 20 6 10-2 18-10 16H16z" fill="#E4D4FF" {...LINE} />
      <Face y={54} />
      <Feet color="#E4D4FF" y={83} />
    </>
  ),
  drop: () => (
    <>
      <path d="M40 8C30 28 16 42 16 60c0 14 11 23 24 23s24-9 24-23C64 42 50 28 40 8z" fill="#C7F9CC" {...LINE} />
      <Face y={56} />
    </>
  ),
  bear: () => (
    <>
      <circle cx="20" cy="30" r="7" fill="#FFD8BE" {...LINE} />
      <circle cx="60" cy="30" r="7" fill="#FFD8BE" {...LINE} />
      <path d="M10 62c0-22 12-34 30-34s30 12 30 34c0 14-12 20-30 20S10 76 10 62z" fill="#FFD8BE" {...LINE} />
      <Face y={52} />
    </>
  ),
  bot: () => (
    <>
      <line x1="40" y1="20" x2="40" y2="8" {...LINE} />
      <circle cx="40" cy="7" r="5" fill="#FEF08A" {...LINE} />
      <rect x="14" y="20" width="52" height="58" rx="22" fill="#FFD6E0" {...LINE} />
      <Face y={46} blush="#FF8FAB" />
      <Feet color="#FFD6E0" y={82} />
    </>
  ),
  chick: () => (
    <>
      <path d="M36 22q4-10 8 0M40 20q6-8 10 2" fill="none" {...LINE} strokeLinecap="round" />
      <ellipse cx="40" cy="54" rx="28" ry="30" fill="#FFE36E" {...LINE} />
      <path d="M36 58l4 5 4-5z" fill="#FFA94D" {...LINE} strokeLinejoin="round" />
      <Face y={48} w={9} smile={false} />
      <Feet color="#FFA94D" />
    </>
  ),
  cat: () => (
    <>
      <path d="M16 34l4-20 14 12M64 34l-4-20-14 12" fill="#D9D3E8" {...LINE} strokeLinejoin="round" />
      <ellipse cx="40" cy="54" rx="28" ry="26" fill="#D9D3E8" {...LINE} />
      <path d="M10 56h10M10 62h10M60 56h10M60 62h10" {...LINE} strokeLinecap="round" />
      <Face y={50} />
    </>
  ),
  bunny: () => (
    <>
      <ellipse cx="28" cy="20" rx="7" ry="18" fill="#fff" {...LINE} />
      <ellipse cx="52" cy="20" rx="7" ry="18" fill="#fff" {...LINE} transform="rotate(12 52 34)" />
      <ellipse cx="40" cy="56" rx="26" ry="26" fill="#fff" {...LINE} />
      <Face y={52} />
      <Feet color="#fff" />
    </>
  ),
  mushroom: () => (
    <>
      <rect x="26" y="44" width="28" height="36" rx="12" fill="#FFF3E0" {...LINE} />
      <path d="M8 48c0-20 14-34 32-34s32 14 32 34z" fill="#FF8FA3" {...LINE} />
      <circle cx="26" cy="30" r="4" fill="#fff" />
      <circle cx="48" cy="24" r="5" fill="#fff" />
      <circle cx="58" cy="38" r="3.5" fill="#fff" />
      <Face y={58} w={7} />
    </>
  ),
  ghost: () => (
    <>
      <path
        d="M14 80V44c0-17 12-30 26-30s26 13 26 30v36l-6-6-7 6-7-6-6 6-7-6-6 6-7-6z"
        fill="#fff"
        {...LINE}
        strokeLinejoin="round"
      />
      <Face y={44} />
    </>
  ),
  cactus: () => (
    <>
      <path d="M18 50v-10q0-6 6-6t6 6v8" fill="#A8E6A1" {...LINE} />
      <path d="M62 44v-14q0-6-6-6t-6 6v12" fill="#A8E6A1" {...LINE} />
      <rect x="24" y="16" width="32" height="60" rx="16" fill="#A8E6A1" {...LINE} />
      <rect x="20" y="72" width="40" height="14" rx="4" fill="#FFB98A" {...LINE} />
      <Face y={40} w={7} />
    </>
  ),
  frog: () => (
    <>
      <circle cx="26" cy="28" r="10" fill="#9BE58D" {...LINE} />
      <circle cx="54" cy="28" r="10" fill="#9BE58D" {...LINE} />
      <ellipse cx="40" cy="56" rx="30" ry="24" fill="#9BE58D" {...LINE} />
      <ellipse className="avatar-eye" cx="26" cy="28" rx="3.5" ry="4.5" fill={INK} />
      <ellipse className="avatar-eye" cx="54" cy="28" rx="3.5" ry="4.5" fill={INK} />
      <path d="M28 58q12 10 24 0" fill="none" {...LINE} strokeLinecap="round" />
      <ellipse cx="20" cy="56" rx="4.5" ry="2.8" fill="#FFB3C7" />
      <ellipse cx="60" cy="56" rx="4.5" ry="2.8" fill="#FFB3C7" />
      <Feet color="#9BE58D" />
    </>
  ),
  penguin: () => (
    <>
      <ellipse cx="40" cy="50" rx="26" ry="32" fill="#4A4E69" {...LINE} />
      <ellipse cx="40" cy="58" rx="17" ry="22" fill="#fff" />
      <path d="M36 52l4 5 4-5z" fill="#FFA94D" {...LINE} strokeLinejoin="round" />
      <ellipse className="avatar-eye" cx="33" cy="42" rx="3.2" ry="4.2" fill={INK} />
      <ellipse className="avatar-eye" cx="47" cy="42" rx="3.2" ry="4.2" fill={INK} />
      <ellipse cx="28" cy="52" rx="4" ry="2.5" fill="#FFB3C7" />
      <ellipse cx="52" cy="52" rx="4" ry="2.5" fill="#FFB3C7" />
      <Feet color="#FFA94D" />
    </>
  ),
  octopus: () => (
    <>
      <path d="M16 60c0-26 10-44 24-44s24 18 24 44" fill="#C9B6FF" {...LINE} />
      <path
        d="M16 60q-2 16 6 18t6-12q2 14 8 14t4-14q2 14 8 14t6-14q4 12 8 10t2-16z"
        fill="#C9B6FF"
        {...LINE}
        strokeLinejoin="round"
      />
      <Face y={44} />
    </>
  ),
  sprout: () => (
    <>
      <path
        d="M40 40V22M40 26c-4-10-16-10-18-4 8 2 12 6 18 6M40 22c4-10 16-10 18-4-8 2-12 6-18 6"
        fill="#7BC67E"
        {...LINE}
        strokeLinejoin="round"
      />
      <path d="M18 40h44l-6 42H24z" fill="#FFB98A" {...LINE} strokeLinejoin="round" />
      <rect x="14" y="36" width="52" height="10" rx="4" fill="#FF9F6B" {...LINE} />
      <Face y={58} />
    </>
  ),
  smarty: () => (
    <>
      <path d={LEAF} fill="#7BC67E" {...LINE} />
      <path d={BEAN_BODY} fill="#C7F9CC" {...LINE} />
      <Face y={46} />
      <circle cx="32" cy="46" r="8" fill="none" {...LINE} />
      <circle cx="48" cy="46" r="8" fill="none" {...LINE} />
      <line x1="38" y1="45" x2="42" y2="45" {...LINE} />
      <Feet color="#C7F9CC" />
    </>
  ),
};

// For pickers: the value the backend stores, and a name people read
export const AVATAR_OPTIONS = Object.keys(CHARACTERS).map((value) => ({
  value,
  label: value.charAt(0).toUpperCase() + value.slice(1),
}));

function Avatar({ name = "bean", size = 48, animated = true, label }) {
  const draw = CHARACTERS[name] || CHARACTERS.bean;
  const index = Math.max(0, Object.keys(CHARACTERS).indexOf(name));

  return (
    <svg
      className="avatar"
      width={size}
      height={size * 1.12}
      viewBox="0 0 80 90"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
    >
      <g
        className={animated ? "avatar-body is-animated" : "avatar-body"}
        style={{ animationDelay: `${-index * 0.37}s` }}
      >
        {draw()}
      </g>
    </svg>
  );
}

export default Avatar;