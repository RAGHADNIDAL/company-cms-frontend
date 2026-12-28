import "./BeanBuddy.css";

// A small bean friend. "look" moves the eyes: -1 = left, 0 = middle, 1 = right
function BeanBuddy({ size = 48, look = 0 }) {
  const eyeShift = look * 3;

  return (
    <svg
      className="bean"
      width={size}
      height={size * 1.12}
      viewBox="0 0 80 90"
      aria-hidden="true"
    >
      <g className="bean-body">
        <path className="bean-leaf" d="M40 12c3-9 14-10 17-4-6 0-11 3-14 9" />
        <path className="bean-shape" d="M14 58c0-27 11-44 26-44s26 17 26 44c0 15-12 23-26 23S14 73 14 58z" />
        <ellipse className="bean-blush" cx="26" cy="56" rx="4.5" ry="2.8" />
        <ellipse className="bean-blush" cx="54" cy="56" rx="4.5" ry="2.8" />
        <g className="bean-eyes" style={{ transform: `translateX(${eyeShift}px)` }}>
          <ellipse cx="32" cy="46" rx="3.2" ry="4.2" />
          <ellipse cx="48" cy="46" rx="3.2" ry="4.2" />
        </g>
        <path className="bean-smile" d="M36 54q4 4 8 0" />
      </g>
      <ellipse className="bean-foot" cx="30" cy="83" rx="7.5" ry="4.5" />
      <ellipse className="bean-foot" cx="50" cy="83" rx="7.5" ry="4.5" />
    </svg>
  );
}

export default BeanBuddy;