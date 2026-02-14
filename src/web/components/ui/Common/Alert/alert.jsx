import Icon from 'feather-icons-react';

const Alert = ({ message, type = 'success' }) => {
  const typeClasses = {
    success: 'bg-green-100 text-green-600 border-green-200',
    error: 'bg-red-100 text-red-600 border-red-200',
    warning: 'bg-yellow-100 text-yellow-600 border-yellow-200'
  };

  const icons = {
    success: 'check-circle',
    error: 'alert-circle',
    warning: 'alert-triangle'
  };

  return (
    <div className={`mb-5 p-3 rounded-lg flex items-center gap-2 border ${typeClasses[type]} animate-slideDown`}>
      <Icon icon={icons[type]} size={18} />
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
};

export default Alert;