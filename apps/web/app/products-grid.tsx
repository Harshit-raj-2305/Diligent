import Link from "next/link";
import { ProductCard } from "../components/ProductCard";

export function ProductsGrid({ items }: { items: any[] }) {
	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
			{items.map((p) => (
				<Link key={p._id} href={`/products/${p._id}`} className="focus:outline-none focus:ring">
					<ProductCard product={p} />
				</Link>
			))}
		</div>
	);
}


