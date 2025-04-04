"use client";

import BannerSlider from "@/components/BannerSlider";
import CategoriesSection from "@/components/CategoriesSection";
import NewArrivals from "@/components/NewArrivals";
import FeaturedPicks from "@/components/FeaturedPicks";

export default function Home() {
	return (
		<div className="bg-[#a5dbe2] h-full">
			<BannerSlider />
			<CategoriesSection />
			<NewArrivals />
			<FeaturedPicks />
		</div>
	);
}
