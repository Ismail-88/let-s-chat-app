import React from "react";
import { AlertTriangle, X } from "lucide-react";

interface AlertModalProps {
  id: string;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: "danger" | "warning" | "info";
  onConfirm?: () => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

const AlertModal: React.FC<AlertModalProps> = ({
  id,
  title = "Confirm Action",
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  type = "danger",
  onConfirm,
  onCancel,
  isLoading = false,
}) => {
  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
    // Close modal after action
    const modal = document.getElementById(id) as HTMLDialogElement;
    if (modal) {
      modal.close();
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
    // Modal will close automatically due to form method="dialog"
  };

  const getTypeStyles = () => {
    switch (type) {
      case "danger":
        return {
          iconColor: "text-red-400",
          iconBg: "bg-red-500/10",
          confirmBtn:
            "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white",
          border: "border-red-500/20",
        };
      case "warning":
        return {
          iconColor: "text-yellow-400",
          iconBg: "bg-yellow-500/10",
          confirmBtn:
            "bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800 text-white",
          border: "border-yellow-500/20",
        };
      case "info":
        return {
          iconColor: "text-violet-400",
          iconBg: "bg-violet-500/10",
          confirmBtn:
            "bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white",
          border: "border-violet-500/20",
        };
      default:
        return {
          iconColor: "text-red-400",
          iconBg: "bg-red-500/10",
          confirmBtn:
            "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white",
          border: "border-red-500/20",
        };
    }
  };

  const styles = getTypeStyles();

  return (
    <dialog id={id} className="modal modal-bottom sm:modal-middle">
      {/* Backdrop with blur effect */}
      <div className="modal-backdrop bg-black/60 backdrop-blur-sm"></div>

      <div
        className={`modal-box bg-gray-800/95 backdrop-blur-xl border ${styles.border} shadow-2xl max-w-md`}
      >
        {/* Close button */}
        <form method="dialog">
          <button className="btn btn-sm btn-circle btn-ghost absolute right-4 top-4 text-gray-400 hover:text-white hover:bg-gray-700">
            <X className="w-4 h-4" />
          </button>
        </form>

        {/* Content */}
        <div className="pt-6 pb-4">
          {/* Icon */}
          <div
            className={`w-16 h-16 mx-auto mb-6 rounded-full ${styles.iconBg} flex items-center justify-center`}
          >
            <AlertTriangle className={`w-8 h-8 ${styles.iconColor}`} />
          </div>

          {/* Title */}
          <h3 className="font-bold text-xl text-white text-center mb-4">{title}</h3>

          {/* Message */}
          <p className="text-gray-300 text-center leading-relaxed">{message}</p>
        </div>

        {/* Action buttons */}
        <div className="modal-action justify-center gap-3 mt-6">
          <form method="dialog">
            <button
              onClick={handleCancel}
              className="btn bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white border-gray-600 hover:border-gray-500 px-6"
              disabled={isLoading}
            >
              {cancelText}
            </button>
          </form>

          <button
            onClick={handleConfirm}
            disabled={isLoading}
            className={`btn ${styles.confirmBtn} border-0 px-6 shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isLoading ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Processing...
              </>
            ) : (
              confirmText
            )}
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default AlertModal;
