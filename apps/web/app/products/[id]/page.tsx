import Image from "next/image";
import { AddToCartButton } from "../../../components/AddToCartButton";
import { apiGet } from "../../../lib/api";

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
	const product = await apiGet<any>(`/api/products/${params.id}`);
	const images: string[] = product.images?.length ? product.images : ["/placeholder.png"];
	return (
		<div className="grid md:grid-cols-2 gap-6">
			<div className="space-y-3">
				<div className="relative w-full h-80">
					<Image src={images[0]} alt={product.title} fill className="object-cover rounded" loading="lazy" />
				</div>
				<div className="grid grid-cols-4 gap-2">
					{images.slice(1).map((img, i) => (
						<div key={i} className="relative w-full h-20">
							<Image src={img} alt={`${product.title} ${i + 2}`} fill className="object-cover rounded" loading="lazy" />
						</div>
					))}
				</div>
			</div>
			<div>
				<h1 className="text-2xl font-semibold">{product.title}</h1>
				<div className="text-xl my-2">${Number(product.price).toFixed(2)}</div>
				<p className="text-gray-700 mb-4">{product.description}</p>
				<AddToCartButton 
					productId={product._id} 
					name={product.title} 
					price={Number(product.price)}
					image={images[0]}
				/>
			</div>
		</div>
	);
}


