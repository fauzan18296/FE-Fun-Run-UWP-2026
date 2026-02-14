import Icon from 'feather-icons-react';

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center"
      onClick={onClose}
    >
      <div 
        className="bg-white p-8 rounded-xl w-[90%] max-w-md shadow-2xl animate-modalSlide"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-5 pb-4 border-b border-gray-100">
          <h3 className="text-xl text-primary font-semibold">{title}</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-red-500 transition-colors text-2xl"
          >
            <Icon icon="x" size={24} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;