export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";

export type ApiListResponse<T> = { items: T[]; page: number; total: number };

export async function apiGet<T>(path: string, init?: RequestInit): Promise<T> {
	const res = await fetch(`${API_BASE}${path}`, {
		...init,
		headers: {
			"Content-Type": "application/json",
			...(init?.headers || {})
		},
		cache: "no-store"
	});
	if (!res.ok) throw new Error(await res.text());
	return res.json();
}


