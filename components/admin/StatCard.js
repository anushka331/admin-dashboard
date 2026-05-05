export default function StatCard({ icon: Icon, label, value, trend, color = 'indigo' }) {
  const colors = {
    indigo: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300',
    green: 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300',
    amber: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300',
    pink: 'bg-pink-100 text-pink-600 dark:bg-pink-900/40 dark:text-pink-300',
    blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300',
  }
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:shadow-md transition">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2.5 rounded-lg ${colors[color]}`}>
          {Icon && <Icon className="h-5 w-5" />}
        </div>
        {trend && <span className="text-xs font-semibold text-green-600 dark:text-green-400">{trend}</span>}
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{value}</p>
    </div>
  )
}
