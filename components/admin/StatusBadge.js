export default function StatusBadge({ status }) {
  const styles = {
    'Delivered': 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
    'Pending': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
    'Cancelled': 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
    'Processing': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    'Shipped': 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
    'Order Placed': 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
  }
  return <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${styles[status] || styles['Order Placed']}`}>{status}</span>
}
