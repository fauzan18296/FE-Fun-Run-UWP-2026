import Icon from 'feather-icons-react';
import { formatDate, getStatusBadgeClass, getStatusText, formatCurrency, formatId } from '../../../../utils/Helpers/helpers';

const RegistrationsTable = ({ 
  data, 
  onView, 
  onEdit, 
  onDelete, 
  currentFilter, 
  onFilterChange 
}) => {
  const filters = [
    { value: 'all', label: 'Semua' },
    { value: 'paid', label: 'Lunas' },
    { value: 'pending', label: 'Pending' },
    { value: 'cancelled', label: 'Dibatalkan' }
  ];

  if (data.length === 0) {
    return ( 
      <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 pb-4 border-b border-gray-100">
        <h3 className="text-xl text-primary font-semibold mb-3 sm:mb-0">Pendaftaran Terbaru</h3>
        <div className="flex gap-2">
          {filters.map(filter => (
            <button
              key={filter.value}
              onClick={() => onFilterChange(filter.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                currentFilter === filter.value
                  ? 'bg-gray-400 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
        <div className="text-center py-16 text-gray-500">
        <Icon icon="inbox" size={64} className="mx-auto mb-4 text-gray-300" />
        <p className="text-lg">Tidak ada data pendaftaran</p>
      </div>
      </>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 pb-4 border-b border-gray-100">
        <h3 className="text-xl text-primary font-semibold mb-3 sm:mb-0">Pendaftaran Terbaru</h3>
        <div className="flex gap-2">
          {filters.map(filter => (
            <button
              key={filter.value}
              onClick={() => onFilterChange(filter.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                currentFilter === filter.value
                  ? 'bg-gray-400 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-200">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-left text-sm font-semibold text-primary">ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-primary">Peserta</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-primary">Ukuran</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-primary">Tanggal Daftar</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-primary">Status</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-primary">Total</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-primary">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.slice(0, 10).map(reg => (
              <tr key={reg.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm">{formatId(reg.id)}</td>
                <td className="px-4 py-3">
                  <div className="font-medium">{reg.name}</div>
                  <div className="text-xs text-gray-500">{reg.email}</div>
                </td>
                <td className="px-4 py-3 text-sm">{reg.shirtSize}</td>
                <td className="px-4 py-3 text-sm">{formatDate(reg.registrationDate)}</td>
                <td className="px-4 py-3">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${getStatusBadgeClass(reg.paymentStatus)}`}>
                    {getStatusText(reg.paymentStatus)}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm font-medium">{formatCurrency(reg.amount)}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <button
                      onClick={() => onView(reg.id)}
                      className="p-2 bg-blue-50 text-blue-500 rounded hover:opacity-80 transition-all hover:-translate-y-0.5"
                      title="Lihat Detail"
                    >
                      <Icon icon="eye" size={16} />
                    </button>
                    <button
                      onClick={() => onEdit(reg.id)}
                      className="p-2 bg-yellow-50 text-yellow-600 rounded hover:opacity-80 transition-all hover:-translate-y-0.5"
                      title="Edit Status"
                    >
                      <Icon icon="edit-2" size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(reg.id)}
                      className="p-2 bg-red-50 text-red-500 rounded hover:opacity-80 transition-all hover:-translate-y-0.5"
                      title="Hapus"
                    >
                      <Icon icon="trash-2" size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RegistrationsTable;