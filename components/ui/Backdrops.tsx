// Section ambient background. All motion is transform/opacity; the root uses .section-fx,
// which fades its top/bottom edges into the next section.

/* Urgency: slow conic halo + rings expanding outward like a ticking clock */
export function TimeRings() {
  return (
    <div className="section-fx" aria-hidden="true">
      <div className="halo" />
      <div className="time-rings">
        <span /><span /><span /><span />
      </div>
    </div>
  );
}
