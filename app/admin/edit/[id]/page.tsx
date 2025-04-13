"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { collection, doc, getDoc, getDocs, updateDoc } from "firebase/firestore/lite";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/firebase/config";
import { v4 as uuidv4 } from "uuid";
import imageCompression from "browser-image-compression";
import ImageModal from "@/components/ImageModal";
import Image from "next/image";

const categories = ["men-kurta-shirts", "women", "canvas-paints", "mini-canvas", "handwork-art"];

export default function EditProductPage() {
	const { id } = useParams();
	const fileInputRef = useRef<HTMLInputElement>(null);

	const [loading, setLoading] = useState(true);
	const [updating, setUpdating] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");
	const [isOpen, setIsOpen] = useState(false);

	const [form, setForm] = useState({
		name: "",
		price: "",
		description: "",
		category: "",
		image: "",
		tags: [] as string[],
	});

	const [newImageFile, setNewImageFile] = useState<File | null>(null);
	const [availableTags, setAvailableTags] = useState<{ name: string; label: string }[]>([]);

	// Load tags from Firestore
	useEffect(() => {
		const fetchTags = async () => {
			const tagSnapshot = await getDocs(collection(db, "tags"));
			const tags = tagSnapshot.docs.map((doc) => doc.data() as { name: string; label: string });
			setAvailableTags(tags);
		};
		fetchTags();
	}, []);

	// Load product details
	useEffect(() => {
		const fetchProduct = async () => {
			if (!id) return;

			try {
				const docSnap = await getDoc(doc(db, "products", id as string));
				if (docSnap.exists()) {
					const data = docSnap.data();
					setForm({
						name: data.name || "",
						price: data.price || "",
						description: data.description || "",
						category: data.category || "",
						image: data.image || "",
						tags: data.tags || [],
					});
				} else {
					setError("Product not found.");
				}
			} catch (err) {
				console.error(err);
				setError("Failed to load product.");
			} finally {
				setLoading(false);
			}
		};

		fetchProduct();
	}, [id]);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files?.[0]) {
			setNewImageFile(e.target.files[0]);
		}
	};

	const handleTagChange = (tag: string) => {
		setForm((prev) => ({
			...prev,
			tags: prev.tags.includes(tag) ? prev.tags.filter((t) => t !== tag) : [...prev.tags, tag],
		}));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setUpdating(true);
		setError("");
		setSuccess("");

		try {
			let imageUrl = form.image;

			if (newImageFile) {
				const compressed = await imageCompression(newImageFile, {
					maxSizeMB: 1,
					maxWidthOrHeight: 1024,
					useWebWorker: true,
				});
				const imageRef = ref(storage, `products/${uuidv4()}-${compressed.name}`);
				await uploadBytes(imageRef, compressed);
				imageUrl = await getDownloadURL(imageRef);
			}

			const docRef = doc(db, "products", id as string);
			await updateDoc(docRef, {
				name: form.name,
				price: form.price,
				description: form.description,
				category: form.category,
				image: imageUrl,
				tags: form.tags,
			});

			setSuccess("Product updated successfully!");
			if (fileInputRef.current) fileInputRef.current.value = "";
			setNewImageFile(null);
		} catch (err) {
			console.error(err);
			setError("Failed to update product.");
		} finally {
			setUpdating(false);
		}
	};

	if (loading) return <p className="p-6">Loading...</p>;
	if (error) return <p className="p-6 text-red-500">{error}</p>;

	return (
		<div className="max-w-xl mx-auto py-10 px-4">
			<h2 className="text-2xl font-bold mb-4">Edit Product</h2>

			<form onSubmit={handleSubmit} className="space-y-4">
				{error && <p className="text-red-500">{error}</p>}
				{success && <p className="text-green-600">{success}</p>}

				<input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Product Name" required className="w-full border px-4 py-2 rounded" />

				<input type="text" name="price" value={form.price} onChange={handleChange} placeholder="Price" required className="w-full border px-4 py-2 rounded" />

				<textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" required className="w-full border px-4 py-2 rounded" />

				<select name="category" value={form.category} onChange={handleChange} required className="w-full border px-4 py-2 rounded">
					{categories.map((cat) => (
						<option key={cat} value={cat}>
							{cat}
						</option>
					))}
				</select>

				{/* ✅ TAGS SECTION */}
				<div>
					<label className="block mb-1 font-medium">Tags</label>
					<div className="flex flex-wrap gap-3">
						{availableTags.map((tag) => (
							<label key={tag.name} className="flex items-center gap-2">
								<input type="checkbox" checked={form.tags.includes(tag.name)} onChange={() => handleTagChange(tag.name)} />
								<span>{tag.label}</span>
							</label>
						))}
					</div>
				</div>

				{/* ✅ IMAGE SECTION */}
				<div>
					<p className="text-sm text-gray-600 mb-1">Current Image:</p>
					<Image src={form.image} alt="Current" className="w-full h-48 object-cover rounded cursor-pointer" onClick={() => setIsOpen(true)} />
				</div>

				<input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="w-full" />

				<button type="submit" disabled={updating} className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 disabled:opacity-50">
					{updating ? "Updating..." : "Save Changes"}
				</button>
			</form>

			<ImageModal imageSrc={form.image} isOpen={isOpen} onClose={() => setIsOpen(false)} />
		</div>
	);
}
