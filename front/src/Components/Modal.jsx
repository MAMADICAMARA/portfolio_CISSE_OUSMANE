import { useEffect } from 'react';

const Modal = ({ isOpen, onClose, title, children }) => {
	useEffect(() => {
		const onKey = (e) => {
			if (e.key === 'Escape') onClose();
		};
		if (isOpen) document.addEventListener('keydown', onKey);
		return () => document.removeEventListener('keydown', onKey);
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center px-4"
			aria-modal="true"
			role="dialog"
		>
			{/* Backdrop */}
			<div
				className="absolute inset-0 bg-black/50"
				onClick={onClose}
			></div>

			{/* Modal panel */}
			<div className="relative bg-white rounded-2xl shadow-xl max-w-3xl w-full mx-auto p-6 z-10">
				<div className="flex items-start justify-between mb-4">
					<h3 className="text-xl font-semibold">{title}</h3>
					<button
						onClick={onClose}
						className="text-gray-500 hover:text-gray-800 ml-4"
						aria-label="Close modal"
					>
						✕
					</button>
				</div>

				<div className="max-h-[60vh] overflow-y-auto">{children}</div>
			</div>
		</div>
	);
};

export default Modal;
