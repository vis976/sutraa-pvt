"use client";

import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/firebase/config";
import imageCompression from "browser-image-compression";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "@/firebase/config";
import { addDoc, collection, serverTimestamp } from "firebase/firestore/lite";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/Modal";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

const CustomOrderPage = () => {
	const [user, loading] = useAuthState(auth);
	const [showModal, setShowModal] = useState(false);
	const [isLoading, setIsLoading] = useState(true);
	const [image, setImage] = useState<File | null>(null);
	const [quantity, setQuantity] = useState(1);
	const [description, setDescription] = useState("");
	const [form, setForm] = useState({
		name: "",
		phone: "",
		address: "",
		city: "",
		state: "",
		zip: "",
	});
	const [submitting, setSubmitting] = useState(false);
	const router = useRouter();

	useEffect(() => {
		setIsLoading(false);
	}, [user, loading]);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files[0]) {
			setImage(e.target.files[0]);
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!user) {
			setShowModal(true);
			return;
		}

		if (isNaN(Number(quantity))) {
			toast.error("Quantity must be a number");
			return;
		}

		if (Number(quantity) < 1) {
			toast.error("Quantity must be at least 1");
			return;
		}

		if (!image || !description) {
			toast.error("Please upload an image and add a description.");
			return;
		}

		try {
			setSubmitting(true);

			const compressedImage = await imageCompression(image, {
				maxSizeMB: 1,
				maxWidthOrHeight: 1024,
				useWebWorker: true,
			});
			const id = uuidv4();
			const storageRef = ref(storage, `custom-orders/${id}-${image.name}`);
			await uploadBytes(storageRef, compressedImage);
			const imageURL = await getDownloadURL(storageRef);

			// 2. Save order to Firestore
			const orderData = {
				...form,
				description,
				items: [
					{
						id,
						name: "Custom",
						price: "To be decided",
						quantity,
						image: imageURL,
					},
				],
				userId: user.uid,
				email: user.email,
				createdAt: serverTimestamp(),
				status: "pending",
				type: "custom",
			};

			await addDoc(collection(db, "orders"), orderData);
			toast.success("Order Placed!");
			router.push("/orders");
		} catch (err) {
			console.error(err);
			toast.error("Something went wrong.");
		} finally {
			setSubmitting(false);
		}
	};

	if (isLoading) return <div className="p-6">Loading...</div>;

	return (
		<div className="max-w-3xl mx-auto px-6 py-12">
			<h1 className="text-3xl font-bold mb-6">Customized Order</h1>

			<form onSubmit={handleSubmit} className="space-y-6">
				<div>
					<label className="block mb-1 font-medium">Upload Reference Image</label>
					<input type="file" accept="image/*" onChange={handleImageUpload} required />
				</div>
				<div>
					<label className="block mb-1 font-medium">Quantity</label>
					<input type="number" name="quantity" placeholder="Quantity" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className="w-full border rounded-md px-4 py-2" />
				</div>

				<div>
					<label className="block mb-1 font-medium">Description</label>
					<textarea name="description" value={description} onChange={(e) => setDescription(e.target.value)} required rows={4} className="w-full border rounded-md px-4 py-2" />
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required className="border rounded-md px-4 py-2" />
					<input type="tel" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required className="border rounded-md px-4 py-2" />
				</div>
				<textarea name="address" placeholder="Address" value={form.address} onChange={handleChange} required rows={2} className="w-full border rounded-md px-4 py-2" />

				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					<input type="text" name="city" placeholder="City" value={form.city} onChange={handleChange} required className="border rounded-md px-4 py-2" />
					<input type="text" name="state" placeholder="State" value={form.state} onChange={handleChange} required className="border rounded-md px-4 py-2" />
					<input type="text" name="zip" placeholder="ZIP Code" value={form.zip} onChange={handleChange} required className="border rounded-md px-4 py-2" />
				</div>

				<button type="submit" disabled={submitting} className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition">
					{submitting ? "Submitting..." : "Place Custom Order"}
				</button>
			</form>
			<Modal isOpen={showModal} onClose={() => setShowModal(false)} />
		</div>
	);
};

export default CustomOrderPage;
