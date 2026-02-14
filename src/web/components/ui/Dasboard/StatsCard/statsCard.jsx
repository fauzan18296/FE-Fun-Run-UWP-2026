import Icon from 'feather-icons-react';

const StatsCard = ({ icon, title, value, trend, trendValue, trendDirection, bgGradient }) => {
  const gradientClasses = {
    users: 'from-purple-500 to-indigo-600',
    money: 'from-pink-500 to-red-500',
    check: 'from-blue-400 to-cyan-400',
    pending: 'from-yellow-400 to-orange-400'
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100 flex items-center">
      <div className={`w-14 h-14 rounded-xl bg-linear-to-br ${gradientClasses[bgGradient]} flex items-center justify-center mr-5 text-white`}>
        <Icon icon={icon} size={24} />
      </div>
      <div>
        <h3 className="text-3xl font-bold text-primary mb-1 leading-none">{value}</h3>
        <p className="text-gray-500 text-sm mb-2">{title}</p>
        <div className={`text-xs flex items-center gap-1 ${trendDirection === 'up' ? 'text-green-500' : 'text-red-500'}`}>
          <Icon icon={`trending-${trendDirection}`} size={14} />
          {trendValue}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;