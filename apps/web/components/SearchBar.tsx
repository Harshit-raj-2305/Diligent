"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export function SearchBar() {
	const router = useRouter();
	const params = useSearchParams();
	const [query, setQuery] = useState(params.get("q") || "");
	useEffect(() => { setQuery(params.get("q") || ""); }, [params]);
	return (
		<form
			className="mb-4 flex gap-2"
			onSubmit={(e) => {
				e.preventDefault();
				const sp = new URLSearchParams(params.toString());
				if (query) sp.set("q", query); else sp.delete("q");
				sp.set("page", "1");
				router.push(`/?${sp.toString()}`);
			}}
		>
			<input
				aria-label="Search products"
				className="flex-1 border rounded px-3 py-2"
				placeholder="Search products"
				value={query}
				onChange={(e) => setQuery(e.target.value)}
			/>
			<button className="bg-black text-white px-4 py-2 rounded">Search</button>
		</form>
	);
}


