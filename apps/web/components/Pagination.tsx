"use client";
import { useRouter, useSearchParams } from "next/navigation";

export function Pagination({ page, total, limit }: { page: number; total: number; limit: number }) {
	const router = useRouter();
	const params = useSearchParams();
	const totalPages = Math.max(1, Math.ceil(total / limit));
	const go = (p: number) => {
		const sp = new URLSearchParams(params.toString());
		sp.set("page", String(p));
		router.push(`/?${sp.toString()}`);
	};
	return (
		<div className="flex items-center gap-2">
			<button disabled={page <= 1} className="px-3 py-1 border rounded disabled:opacity-50" onClick={() => go(page - 1)}>Prev</button>
			<span className="text-sm">Page {page} of {totalPages}</span>
			<button disabled={page >= totalPages} className="px-3 py-1 border rounded disabled:opacity-50" onClick={() => go(page + 1)}>Next</button>
		</div>
	);
}


