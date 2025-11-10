import { apiGet, ApiListResponse } from "../lib/api";
import { ProductCard } from "../components/ProductCard";
import { SearchBar } from "../components/SearchBar";
import { Pagination } from "../components/Pagination";
import { Suspense } from "react";
import { ProductsGrid } from "./products-grid";

export const dynamic = "force-dynamic";

export default async function HomePage({ searchParams }: { searchParams: Record<string, string> }) {
	const page = Number(searchParams.page || 1);
	const limit = Number(searchParams.limit || 12);
	const q = searchParams.q || "";
	const category = searchParams.category || "";
	const query = new URLSearchParams({ page: String(page), limit: String(limit) });
	if (q) query.set("q", q);
	if (category) query.set("category", category);
	const data = await apiGet<ApiListResponse<any>>(`/api/products?${query.toString()}`);
	return (
		<div>
			<h1 className="text-2xl font-semibold mb-4">Products</h1>
			<SearchBar />
			<Suspense>
				<ProductsGrid items={data.items} />
			</Suspense>
			<div className="mt-6">
				<Pagination page={data.page} total={data.total} limit={limit} />
			</div>
		</div>
	);
}


