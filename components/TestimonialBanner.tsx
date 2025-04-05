"use client";

import Image from "next/image";
import { useState } from "react";
import { Star } from "lucide-react";

const testimonials = [
	{
		name: "Ritika Sharma",
		text: "The quality is just amazing! Loved the kurta I bought. Will definitely come back for more.",
		image: "/testimonials/ritika.jpg",
		rating: 5,
	},
	{
		name: "Aditya Mehta",
		text: "Beautiful craftsmanship, unique designs. The shipping was smooth and hassle-free.",
		image: "/testimonials/aditya.jpg",
		rating: 4,
	},
	{
		name: "Sana Khan",
		text: "I gifted the mini canvas art to my sister and she absolutely loved it. Perfect size and style.",
		image: "/testimonials/sana.jpg",
		rating: 5,
	},
	{
		name: "Ishaan Verma",
		text: "Appreciate the attention to detail and handmade touch. Great value for money.",
		image: "/testimonials/ishaan.jpg",
		rating: 4,
	},
	{
		name: "Meera Nair",
		text: "Super happy with my purchase. The fabric feels premium and eco-friendly too.",
		image: "/testimonials/meera.jpg",
		rating: 5,
	},
];

const fallbackImage = "/pexels-dhanno-20702674.jpg";

const TestimonialCards = () => {
	const [imageSrcs, setImageSrcs] = useState(testimonials.map((t) => t.image));

	const handleImageError = (idx: number) => {
		setImageSrcs((prev) => {
			const copy = [...prev];
			copy[idx] = fallbackImage;
			return copy;
		});
	};

	const renderStars = (count: number) => {
		return Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} className={i < count ? "text-yellow-500" : "text-gray-300"} fill={i < count ? "currentColor" : "none"} />);
	};

	return (
		<section className="px-6 md:px-24 py-16">
			<h2 className="text-2xl md:text-3xl font-bold mb-8">What People Are Saying</h2>

			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
				{testimonials.map((t, idx) => (
					<TestimonialCard key={idx} name={t.name} image={imageSrcs[idx]} review={t.text} rating={t.rating} renderStars={renderStars} />
				))}
			</div>
		</section>
	);
};

export default TestimonialCards;

import ImageModal from "./ImageModal";

const TestimonialCard = ({ name, image, review, rating, renderStars }: { name: string; image: string; review: string; rating: number; renderStars: any }) => {
	const [showModal, setShowModal] = useState(false);
	const [imgSrc, setImgSrc] = useState(image);

	return (
		<div className="bg-white rounded-xl shadow-md p-4 text-sm w-full flex flex-col items-center text-center">
			<div className="relative w-32 h-32 rounded-full overflow-hidden border border-gray-200 shadow mb-4" onClick={() => setShowModal(true)}>
				<Image src={imgSrc} alt={name} fill className="object-cover" onError={() => setImgSrc(fallbackImage)} />
			</div>

			<div className="flex justify-center gap-1 mb-3">{renderStars(rating)}</div>

			<p className="text-gray-700 text-sm mb-4 italic line-clamp-5">“{review}”</p>

			<p className="mt-auto font-medium text-gray-900">{name}</p>

			{/* Image viewer modal */}
			<ImageModal isOpen={showModal} imageSrc={image} onClose={() => setShowModal(false)} />
		</div>
	);
};
