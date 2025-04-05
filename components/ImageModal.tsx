// components/ImageModal.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";

const fallbackImage = "/pexels-dhanno-20702674.jpg";

const ImageModal = ({ isOpen, imageSrc, onClose }: { isOpen: boolean; imageSrc: string; onClose: () => void }) => {
	const [imgSrc, setImgSrc] = useState(imageSrc);

	useEffect(() => {
		const handleEsc = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
		};
		if (isOpen) {
			document.addEventListener("keydown", handleEsc);
		}
		return () => document.removeEventListener("keydown", handleEsc);
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 bg-opacity-80 backdrop-blur-sm">
			<div className="relative w-[90vw] bg-white p-4 h-[80vh] max-w-3xl">
				<Image src={imgSrc} alt="Enlarged" fill className="object-contain rounded-lg" onError={() => setImgSrc(fallbackImage)} />
				<button onClick={onClose} className="absolute top-4 p-1 cursor-pointer right-4 text-gray-500 text-xl hover:text-black">
					<RxCross2 size={24} />
				</button>
			</div>
		</div>
	);
};

export default ImageModal;
