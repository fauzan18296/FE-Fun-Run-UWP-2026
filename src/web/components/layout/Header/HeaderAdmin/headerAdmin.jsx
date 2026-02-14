import Icon from 'feather-icons-react';

const HeaderAdmin = ({ 
  onSearch, 
  onExport, 
  onRefresh, 
  searchQuery,
  onTimeFilterChange,
  timeFilter 
}) => {
  return (
    <header className="flex flex-col md:flex-row justify-between items-start md:items-center py-5 mb-8 border-b border-gray-200">
      <div className="mb-4 md:mb-0">
        <h1 className="text-3xl text-primary font-bold mb-2">Dashboard Overview</h1>
        <p className="text-gray-500 text-sm">Selamat datang kembali! Berikut ringkasan aktivitas Fun Run 10K.</p>
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative">
          <Icon icon="search" size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari peserta, email, atau ID..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            className="pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg w-64 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all"
          />
        </div>

        <select
          value={timeFilter}
          onChange={(e) => onTimeFilterChange(e.target.value)}
          className="px-3 py-2.5 border border-gray-300 rounded-lg bg-white text-sm focus:border-secondary focus:outline-none"
        >
          <option value="all">Semua Waktu</option>
          <option value="today">Hari Ini</option>
          <option value="week">Minggu Ini</option>
          <option value="month">Bulan Ini</option>
        </select>

        <div className="relative">
          <button className="p-2.5 text-gray-500 hover:bg-gray-100 rounded-full transition-colors relative">
            <Icon icon="bell" size={20} />
            <span className="absolute -top-1 -right-1 bg-accent text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">3</span>
          </button>
        </div>

        <button
          onClick={onRefresh}
          className="px-4 py-2.5 bg-green-500 cursor-pointer text-white rounded-lg hover:bg-green-400 transition-all hover:-translate-y-0.5 flex items-center gap-2 text-sm font-medium"
        >
          <Icon icon="refresh-cw" size={16} />
          Refresh
        </button>

        <button
          onClick={onExport}
          className="px-4 py-2.5 bg-green-500 text-white rounded-lg cursor-pointer hover:bg-green-400 transition-all hover:-translate-y-0.5 flex items-center gap-2 text-sm font-medium"
        >
          <Icon icon="download" size={16} />
          Export
        </button>
      </div>
    </header>
  );
};

export default HeaderAdmin;