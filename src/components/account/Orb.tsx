/** A glossy gold ball with seams. Size and place are in auth.css. */
export default function Orb({ name }: { name: 'large' | 'middle' | 'small' }) {
  return (
    <div className={`orb orb--${name}`}>
      <div>
        <span>
          <svg viewBox="0 0 100 100" fill="none" stroke="#fff" strokeWidth="0.9">
            <ellipse cx="50" cy="50" rx="49" ry="17" />
            <ellipse cx="50" cy="50" rx="17" ry="49" />
            <ellipse cx="50" cy="50" rx="49" ry="17" transform="rotate(62 50 50)" />
          </svg>
        </span>
      </div>
    </div>
  );
}
