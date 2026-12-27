import { useState } from "react";
import "./HangingCard.css";

const CLIP_COLORS = ["var(--peach)", "var(--lavender)", "var(--mint)", "var(--yellow)", "var(--pink)"];
const TILTS = [-2, 1.5, -1, 2, -1.5];

function HangingCard({ title, description, image, tag, duration, index = 0 }) {
  const [flipped, setFlipped] = useState(false);

  function toggle() {
    setFlipped(!flipped);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  }

  const style = {
    "--clip": CLIP_COLORS[index % CLIP_COLORS.length],
    "--tilt": `${TILTS[index % TILTS.length]}deg`,
    "--delay": `${index * -1.3}s`,
  };

  return (
    <div className={flipped ? "hanging-card is-flipped" : "hanging-card"} style={style}>
      <span className="hanging-card-clip" aria-hidden="true" />

      <div
        className="hanging-card-inner"
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${title}. Click to ${flipped ? "see the picture" : "read more"}`}
        onClick={toggle}
        onKeyDown={handleKeyDown}
      >
        <div className="hanging-card-face hanging-card-front">
          <div className="hanging-card-top">
            {tag ? <span className="tag">{tag}</span> : <span />}
            {duration && <span className="hanging-card-duration">{duration}</span>}
          </div>
          <div className="hanging-card-image">
            <img src={image} alt="" />
          </div>
          <h3>{title}</h3>
          <span className="hanging-card-hint">click to flip ↻</span>
        </div>

        <div className="hanging-card-face hanging-card-back">
          <span className="tag">about this course</span>
          <h3>{title}</h3>
          {duration && <span className="hanging-card-duration">{duration}</span>}
          <p>{description}</p>
          <span className="hanging-card-hint">click to flip back ↻</span>
        </div>
      </div>
    </div>
  );
}

export default HangingCard;