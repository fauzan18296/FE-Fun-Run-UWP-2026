import { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';

export const useAdminDashboard = () => {
  const [registrations, setRegistrations] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentFilter, setCurrentFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState('all');
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkSession();
    loadData();
  }, []);

  const checkSession = () => {
    const session = localStorage.getItem('adminSession');
    if (!session) {
      window.location.pathname = "/login"
      return 
    }

    try {
      const sessionData = JSON.parse(session);
      const currentTime = new Date().getTime();
      
      if (currentTime - sessionData.timestamp > 24 * 60 * 60 * 1000) {
        localStorage.removeItem('adminSession');
        window.location.pathname = "/login"
        return;
      }
      
      setCurrentUser(sessionData.user);
    } catch (error) {
      console.error('Session error:', error);
      window.location.pathname = "/login"
    }
  };

  const loadData = () => {
    setLoading(true);
    const storedData = localStorage.getItem('funrunRegistrations');
    let data = storedData ? JSON.parse(storedData) : [];
    
    data.length === 0 ? data = createData() : data.sort((a, b) => new Date(b.registrationDate) - new Date(a.registrationDate));
    setRegistrations(data);
    setLoading(false);
  };

  const createData = () => {
    const createData = [];
    
    localStorage.setItem('funrunRegistrations', JSON.stringify(createData));
    localStorage.setItem('totalParticipants', createData.length.toString());
    return createData;
  };

  const logout = () => {
    if (window.confirm('Apakah Anda yakin ingin logout?')) {
      localStorage.removeItem('adminSession');
      window.location.pathname = "/login"
      return
    }
  };

  const updatePaymentStatus = (id, status) => {
    const updatedRegistrations = registrations.map(reg => 
      reg.id === id ? { ...reg, paymentStatus: status } : reg
    );
    setRegistrations(updatedRegistrations);
    localStorage.setItem('funrunRegistrations', JSON.stringify(updatedRegistrations));
    showAlert(`Status pembayaran berhasil diubah!`, 'success');
  };

  const deleteRegistration = (id) => {
    const registration = registrations.find(r => r.id === id);
    if (!registration) return;
    
    if (window.confirm(`Apakah Anda yakin ingin menghapus data pendaftaran ${registration.name}?`)) {
      const updatedRegistrations = registrations.filter(r => r.id !== id);
      setRegistrations(updatedRegistrations);
      localStorage.setItem('funrunRegistrations', JSON.stringify(updatedRegistrations));
      
      const totalParticipants = parseInt(localStorage.getItem('totalParticipants') || '0');
      if (totalParticipants > 0) {
        localStorage.setItem('totalParticipants', (totalParticipants - 1).toString());
      }
      
      showAlert(`Data ${registration.name} berhasil dihapus!`, 'success');
    }
  };

  const exportData = () => {
    const data = {
      exportDate: new Date().toISOString(),
      totalRegistrations: registrations.length,
      registrations: registrations
    };
    
    const ws = XLSX.utils.json_to_sheet(data.registrations);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Registrations");
    
    const filename = `funrun-registrations-${new Date().toISOString().slice(0,10)}.xlsx`;
    XLSX.writeFile(wb, filename);
    
    showAlert('Data berhasil diekspor!', 'success');
  };

  const refreshData = () => {
    loadData();
    showAlert('Data berhasil diperbarui!', 'success');
  };

  const showAlert = (message, type = 'success') => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 5000);
  };

  const getFilteredData = () => {
    let filtered = registrations;
    
    // Apply payment status filter
    if (currentFilter !== 'all') {
      filtered = filtered.filter(r => r.paymentStatus === currentFilter);
    }
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(reg => 
        reg.name.toLowerCase().includes(query) ||
        reg.email.toLowerCase().includes(query) ||
        reg.phone.includes(query) ||
        `#FR${String(reg.id).slice(-6)}`.includes(query)
      );
    }
    
    // Apply time filter
    const now = new Date();
    switch(timeFilter) {
      case 'today':
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        filtered = filtered.filter(r => new Date(r.registrationDate) >= today);
        break;
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        filtered = filtered.filter(r => new Date(r.registrationDate) >= weekAgo);
        break;
      case 'month':
        const monthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
        filtered = filtered.filter(r => new Date(r.registrationDate) >= monthAgo);
        break;
      default:
        break;
    }
    
    return filtered;
  };

  const getStats = () => {
    const total = registrations.length;
    const paid = registrations.filter(r => r.paymentStatus === 'paid').length;
    const pending = registrations.filter(r => r.paymentStatus === 'pending').length;
    const cancelled = registrations.filter(r => r.paymentStatus === 'cancelled').length;
    
    const totalRevenue = registrations
      .filter(r => r.paymentStatus === 'paid')
      .reduce((sum, reg) => sum + reg.amount, 0);
    
    return { total, paid, pending, cancelled, totalRevenue };
  };

  const getTopParticipants = () => {
    return [...registrations]
      .filter(r => r.paymentStatus === 'paid')
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  };

  return {
    registrations,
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
  };
};