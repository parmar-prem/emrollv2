const Modal = ({ open, onClose, children, width = 720 }) => {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-near/40 backdrop-blur-[2px]" />
      <div
        className="relative bg-white rounded-2xl border border-border shadow-sm overflow-hidden"
        style={{ width, maxHeight: '90vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
