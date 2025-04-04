"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const banners = [
	{
		id: 1,
		image: "https://storage.googleapis.com/my-shop-cloth.appspot.com/pexels-dhanno-20702674.png",
		heading: "Fresh Arrivals Are Here",
		subtext: "Check out the latest collection now",
	},
	{
		id: 2,
		image: "https://storage.googleapis.com/my-shop-cloth.appspot.com/pexels-dhanno-20702674.png",
		heading: "Exclusive Deals This Week",
		subtext: "Don’t miss out on limited-time offers",
	},
	{
		id: 3,
		image: "https://storage.googleapis.com/my-shop-cloth.appspot.com/pexels-dhanno-20702674.png",
		heading: "Style That Speaks",
		subtext: "Your fashion, your way",
	},
];

const BannerSlider = () => {
	return (
		<div className="w-full h-[70vh] relative">
			<Swiper modules={[Navigation, Pagination, Autoplay]} navigation pagination={{ clickable: true }} autoplay={{ delay: 4000, disableOnInteraction: false }} loop className="w-full h-full">
				{banners.map((banner) => (
					<SwiperSlide key={banner.id}>
						<div className="w-full h-full bg-cover bg-center flex items-center justify-start px-24" style={{ backgroundImage: `url(${banner.image})` }}>
							<div className="text-white max-w-xl space-y-4 bg-black/40 p-6 rounded-lg">
								<h2 className="text-4xl font-bold">{banner.heading}</h2>
								<p className="text-lg">{banner.subtext}</p>
								<button className="px-10 py-3 cursor-pointer bg-[#54838a] text-white font-semibold hover:bg-[#7d8aad] transition">Shop Now</button>
							</div>
						</div>
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	);
};

export default BannerSlider;
