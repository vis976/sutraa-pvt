"use client";

import BannerSlider from "@/components/BannerSlider";
import CategoriesSection from "@/components/CategoriesSection";
import NewArrivals from "@/components/NewArrivals";
import FeaturedPicks from "@/components/FeaturedPicks";
import TestimonialBanner from "@/components/TestimonialBanner";

export default function Home() {
	return (
		<div className="h-full">
			<BannerSlider />
			<CategoriesSection />
			<NewArrivals />
			<FeaturedPicks />
			<TestimonialBanner />
		</div>
	);
}
