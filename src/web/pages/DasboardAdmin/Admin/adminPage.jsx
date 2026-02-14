import { useState } from 'react';
import Icon from 'feather-icons-react';
import { useAdminDashboard } from '../../../hooks/UseDasboard/useDasboard';
import Sidebar from '../../../components/layout/Sidebar/sidebar';
import HeaderAdmin from '../../../components/layout/Header/HeaderAdmin/headerAdmin';
import StatsCard from '../../../components/ui/Dasboard/StatsCard/statsCard';
import Leaderboard from '../../../components/ui/Dasboard/LeaderBoard/leaderBoard';
import RegistrationsTable from '../../../components/ui/Dasboard/RegistrationTable/registrationTable';
import Modal from '../../../components/ui/Common/Modal/modal';
import Alert from '../../../components/ui/Common/Alert/alert';
import { formatDate, formatId, formatCurrency, getStatusText } from '../../../utils/Helpers/helpers';

const AdminDashboard = () => {
  const {
    currentUser,
    currentFilter,
    searchQuery,
    timeFilter,
    alert,
    loading,
    setCurrentFilter,
    setSearchQuery,
    setTimeFilter,
    logout,
    updatePaymentStatus,
    deleteRegistration,
    exportData,
    refreshData,
    getFilteredData,
    getStats,
    getTopParticipants,
    showAlert
  } = useAdminDashboard();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editStatus, setEditStatus] = useState('pending');

  const stats = getStats();
  const filteredData = getFilteredData();
  const topParticipants = getTopParticipants();

  const handleView = (id) => {
    const reg = filteredData.find(r => r.id === id);
    setSelectedRegistration(reg);
    setModalOpen(true);
  };

  const handleEdit = (id) => {
    const reg = filteredData.find(r => r.id === id);
    setSelectedRegistration(reg);
    setEditStatus(reg.paymentStatus);
    setEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    if (selectedRegistration) {
      updatePaymentStatus(selectedRegistration.id, editStatus);
      setEditModalOpen(false);
      setSelectedRegistration(null);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-secondary rounded-full animate-spin-slow mx-auto mb-4"></div>
          <p className="text-gray-500">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar currentUser={currentUser} onLogout={logout} />
      
      <main className="flex-1 ml-64 p-5 transition-all duration-300">
        <HeaderAdmin 
          onSearch={setSearchQuery}
          onExport={exportData}
          onRefresh={refreshData}
          searchQuery={searchQuery}
          onTimeFilterChange={setTimeFilter}
          timeFilter={timeFilter}
        />

        {alert && <Alert message={alert.message} type={alert.type} />}

        {/* Stats Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <StatsCard 
            icon="users"
            title="Total Peserta"
            value={stats.total.toLocaleString('id-ID')}
            trendValue="12% dari minggu lalu"
            trendDirection="up"
            bgGradient="users"
          />
          <StatsCard 
            icon="credit-card"
            title="Total Pendapatan"
            value={`Rp ${(stats.totalRevenue / 1000000).toFixed(1)} Jt`}
            trendValue="8% dari target"
            trendDirection="up"
            bgGradient="money"
          />
          <StatsCard 
            icon="check-circle"
            title="Pembayaran Lunas"
            value={stats.paid.toLocaleString('id-ID')}
            trendValue="79% dari total"
            trendDirection="up"
            bgGradient="check"
          />
          <StatsCard 
            icon="clock"
            title="Menunggu Konfirmasi"
            value={stats.pending.toLocaleString('id-ID')}
            trendValue="21% perlu tindakan"
            trendDirection="down"
            bgGradient="pending"
          />
        </section>

        {/* Charts & Leaderboard */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-5 pb-4 border-b border-gray-100">
              <h3 className="text-xl text-primary font-semibold">Statistik Pendaftaran</h3>
            </div>
            <div className="h-64 bg-gray-50 rounded-lg flex flex-col items-center justify-center text-gray-500">
              <Icon icon="activity" size={48} className="mb-4 text-secondary" />
              <p>Grafik Pendaftaran 7 Hari Terakhir</p>
              <p className="text-xs text-gray-400 mt-2">
                Sen • Sel • Rab • Kam • Jum • Sab • Min
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="mb-5 pb-4 border-b border-gray-100">
              <h3 className="text-xl text-primary font-semibold">Top 5 Peserta</h3>
            </div>
            <Leaderboard participants={topParticipants} />
          </div>
        </section>

        {/* Registrations Table */}
        <RegistrationsTable 
          data={filteredData}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={deleteRegistration}
          currentFilter={currentFilter}
          onFilterChange={setCurrentFilter}
        />

        {/* Footer */}
        <footer className="text-center py-5 text-gray-500 text-sm border-t border-gray-200">
          <p>&copy; 2026 Fun Run 10K Admin Dashboard. Sistem Version 2.1.0</p>
          <p className="text-xs mt-1">Terakhir diperbarui: {new Date().toLocaleString('id-ID')}</p>
        </footer>
      </main>

      {/* View Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Detail Pendaftaran">
        {selectedRegistration && (
          <div>
            <div className="grid grid-cols-2 gap-5 mb-5">
              <div>
                <p className="text-xs text-gray-500">ID Registrasi</p>
                <p className="font-medium">{formatId(selectedRegistration.id)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Status</p>
                <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-medium ${selectedRegistration.paymentStatus === 'paid' ? 'bg-green-100 text-green-600' : selectedRegistration.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'}`}>
                  {getStatusText(selectedRegistration.paymentStatus)}
                </span>
              </div>
            </div>

            <h4 className="font-semibold text-secondary mb-3">Data Peserta</h4>
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div>
                <p className="text-xs text-gray-500">Nama Lengkap</p>
                <p className="text-sm">{selectedRegistration.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm">{selectedRegistration.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">No. Telepon</p>
                <p className="text-sm">{selectedRegistration.phone}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Jenis Kelamin</p>
                <p className="text-sm">{selectedRegistration.gender === 'male' ? 'Laki-laki' : 'Perempuan'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Tanggal Lahir</p>
                <p className="text-sm">{new Date(selectedRegistration.birthDate).toLocaleDateString('id-ID')}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Ukuran Kaos</p>
                <p className="text-sm">{selectedRegistration.shirtSize}</p>
              </div>
            </div>

            <h4 className="font-semibold text-secondary mb-3">Informasi Tambahan</h4>
            <div className="mb-5">
              <p className="text-xs text-gray-500">Kontak Darurat</p>
              <p className="text-sm mb-3">{selectedRegistration.emergencyContact}</p>
              <p className="text-xs text-gray-500">Informasi Kesehatan</p>
              <p className="text-sm">{selectedRegistration.healthInfo || 'Tidak ada'}</p>
            </div>

            <h4 className="font-semibold text-secondary mb-3">Detail Pembayaran</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500">Paket</p>
                <p className="text-sm">{selectedRegistration.package}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Total Biaya</p>
                <p className="text-sm font-medium">{formatCurrency(selectedRegistration.amount)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Tanggal Daftar</p>
                <p className="text-sm">{formatDate(selectedRegistration.registrationDate)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Status Pembayaran</p>
                <p className="text-sm">{getStatusText(selectedRegistration.paymentStatus)}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={editModalOpen} onClose={() => setEditModalOpen(false)} title="Edit Status Pembayaran">
        {selectedRegistration && (
          <div>
            <p className="mb-5">
              <span className="font-medium">Peserta:</span> {selectedRegistration.name}
            </p>
            <p className="mb-5">
              <span className="font-medium">ID:</span> {formatId(selectedRegistration.id)}
            </p>

            <div className="mb-6">
              <label className="block mb-2 text-sm font-medium">Status Pembayaran:</label>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-secondary focus:outline-none"
              >
                <option value="pending">Pending</option>
                <option value="paid">Lunas</option>
                <option value="cancelled">Dibatalkan</option>
              </select>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setEditModalOpen(false)}
                className="flex-1 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={handleSaveEdit}
                className="flex-1 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                Simpan Perubahan
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminDashboard;