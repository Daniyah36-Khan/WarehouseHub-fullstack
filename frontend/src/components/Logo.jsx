// Custom Amazon-inspired wordmark (not the trademarked Amazon logo asset).
export default function Logo({ className = "", light = true }) {
  return (
    <div className={`flex flex-col leading-none select-none ${className}`}>
      <span
        className={`font-bold text-xl tracking-tight ${
          light ? "text-white" : "text-az-navy dark:text-white"
        }`}
      >
        warehouse<span className="text-az-orange">hub</span>
      </span>
      <svg width="72" height="10" viewBox="0 0 72 10" className="mt-0.5">
        <path
          d="M2 2c14 8 54 8 68 0"
          stroke="#FF9900"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M62 1l8 1-5 6z" fill="#FF9900" />
      </svg>
    </div>
  );
}
