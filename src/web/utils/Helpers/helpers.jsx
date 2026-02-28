export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const getStatusBadgeClass = (status) => {
  switch(status) {
    case 'paid':
      return 'bg-green-100 text-green-600';
    case 'pending':
      return 'bg-yellow-100 text-yellow-600';
    case 'cancelled':
      return 'bg-red-100 text-red-600';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

export const getStatusText = (status) => {
  switch(status) {
    case 'paid': return 'Lunas';
    case 'pending': return 'Pending';
    case 'cancelled': return 'Dibatalkan';
    default: return status;
  }
};

export const formatCurrency = (amount) => {
  return `Rp ${amount.toLocaleString('id-ID')}`;
};

export const formatId = (id) => {
  return `#FR${String(id).slice(-6)}`;
};
