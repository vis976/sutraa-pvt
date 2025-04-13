"use client";

import { useRef, useState, useEffect } from "react";
import { addDoc, collection, getDocs } from "firebase/firestore/lite";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, signOutUser, storage } from "@/firebase/config";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import imageCompression from "browser-image-compression";

const categories = ["men-kurta-shirts", "women", "canvas-paints", "mini-canvas", "handwork-art"];

export default function UploadProductPage() {
	const [name, setName] = useState("");
	const [price, setPrice] = useState("");
	const [description, setDescription] = useState("");
	const [image, setImage] = useState<File | null>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [category, setCategory] = useState(categories[0]);
	const [uploading, setUploading] = useState(false);
	const [message, setMessage] = useState("");

	const [availableTags, setAvailableTags] = useState<{ name: string; label: string }[]>([]);
	const [tags, setTags] = useState<string[]>([]);

	// Fetch tags from Firestore
	useEffect(() => {
		const fetchTags = async () => {
			try {
				const tagSnapshot = await getDocs(collection(db, "tags"));
				const tagData = tagSnapshot.docs.map((doc) => doc.data() as { name: string; label: string });
				setAvailableTags(tagData);
			} catch (error) {
				console.error("Failed to load tags:", error);
			}
		};
		fetchTags();
	}, []);

	const handleTagChange = (tag: string) => {
		setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setUploading(true);
		setMessage("");

		try {
			if (!image) {
				setMessage("Please select an image file.");
				setUploading(false);
				return;
			}

			// 🧠 Compress the image before uploading
			const compressedImage = await imageCompression(image, {
				maxSizeMB: 1,
				maxWidthOrHeight: 1024,
				useWebWorker: true,
			});

			const id = uuidv4();
			const storageRef = ref(storage, `products/${id}/${compressedImage.name}`);
			await uploadBytes(storageRef, compressedImage);
			const imageUrl = await getDownloadURL(storageRef);

			await addDoc(collection(db, "products"), {
				id,
				name,
				price,
				description,
				image: imageUrl,
				category,
				tags,
			});

			toast.success("Product uploaded successfully!");

			// Reset form
			setName("");
			setPrice("");
			setDescription("");
			setImage(null);
			setCategory(categories[0]);
			setTags([]);
			if (fileInputRef.current) fileInputRef.current.value = "";
		} catch (err) {
			console.error("Upload error:", err);
			setMessage("Failed to upload product.");
		} finally {
			setUploading(false);
		}
	};

	const signoutHandler = async () => {
		await signOutUser();
	};

	return (
		<div className="p-10">
			<div className="flex justify-between items-center">
				<h1 className="text-2xl font-bold">Admin Dashboard</h1>
				<button className="px-8 py-2 hover:bg-black hover:text-white border border-black transition-colors duration-300 cursor-pointer" onClick={signoutHandler}>
					Logout
				</button>
			</div>
			<div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow mt-10">
				<h2 className="text-2xl font-bold mb-4">Upload New Product</h2>
				<form onSubmit={handleSubmit} className="space-y-4">
					<input type="text" placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full border border-gray-300 px-4 py-2 rounded" />
					<input type="text" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required className="w-full border border-gray-300 px-4 py-2 rounded" />
					<textarea
						placeholder="Description"
						value={description}
						onChange={(e) => setDescription(e.target.value)}
						required
						className="w-full border border-gray-300 px-4 py-2 rounded"
					></textarea>

					<select value={category} onChange={(e) => setCategory(e.target.value)} required className="w-full border border-gray-300 px-4 py-2 rounded">
						{categories.map((cat) => (
							<option key={cat} value={cat}>
								{cat}
							</option>
						))}
					</select>

					<div>
						<label className="block mb-1 font-medium">Tags</label>
						<div className="flex flex-wrap gap-3">
							{availableTags.length === 0 && <p className="text-sm text-gray-500">No tags found.</p>}
							{availableTags.map((tag) => (
								<div key={tag.name} className="flex items-center gap-2">
									<input type="checkbox" checked={tags.includes(tag.name)} onChange={() => handleTagChange(tag.name)} />
									<span>{tag.label}</span>
								</div>
							))}
						</div>
					</div>

					<input
						type="file"
						accept="image/*"
						ref={fileInputRef}
						onChange={(e) => setImage(e.target.files?.[0] || null)}
						required
						className="w-full border border-gray-300 px-4 py-2 rounded"
					/>

					<button type="submit" disabled={uploading} className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 disabled:opacity-60">
						{uploading ? "Uploading..." : "Upload Product"}
					</button>
				</form>

				{message && <p className="mt-4 text-center">{message}</p>}
			</div>
		</div>
	);
}
