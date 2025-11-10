import Image from "next/image";

export function ProductCard({ product }: { product: any }) {
	return (
		<div className="border rounded-md p-3 hover:shadow">
			<div className="relative w-full h-48">
				<Image src={product.images?.[0] || "https://picsum.photos/seed/placeholder/400/300"} alt={product.title} fill className="object-cover rounded" loading="lazy" />
			</div>
			<div className="mt-3">
				<div className="font-medium line-clamp-1">{product.title}</div>
				<div className="text-sm text-gray-500">⭐ {product.rating ?? 0}</div>
				<div className="text-primary">${Number(product.price).toFixed(2)}</div>
			</div>
		</div>
	);
}


