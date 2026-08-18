export default function KpiCard({ label, value, icon: Icon, accent = "orange", sub }) {
  const accents = {
    orange: "bg-az-orange/15 text-az-orange-dark dark:text-az-orange",
    green: "bg-emerald-100 text-az-success dark:bg-emerald-900/30",
    red: "bg-red-100 text-az-danger dark:bg-red-900/30",
    blue: "bg-sky-100 text-sky-700 dark:bg-sky-900/30",
  };
  return (
    <div className="bg-white dark:bg-az-surface-dark rounded-xl border border-gray-100 dark:border-az-border-dark p-4 shadow-sm flex items-start justify-between">
      <div>
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
          {label}
        </p>
        <p className="text-2xl font-bold text-az-navy dark:text-white mt-1">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
      </div>
      {Icon && (
        <div className={`p-2.5 rounded-lg ${accents[accent]}`}>
          <Icon size={20} />
        </div>
      )}
    </div>
  );
}
