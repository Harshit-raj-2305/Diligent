"use client";
import { createContext, useContext, useState } from "react";

type Toast = { id: number; message: string; type?: "success" | "error" };
const ToastCtx = createContext<{ notify: (t: Omit<Toast, "id">) => void } | null>(null);

export function useToast() {
	const ctx = useContext(ToastCtx);
	if (!ctx) throw new Error("useToast must be used within ToastProvider");
	return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
	const [items, setItems] = useState<Toast[]>([]);
	const notify = (t: Omit<Toast, "id">) => {
		const id = Date.now();
		setItems((prev) => [...prev, { ...t, id }]);
		setTimeout(() => setItems((prev) => prev.filter((x) => x.id !== id)), 2500);
	};
	return (
		<ToastCtx.Provider value={{ notify }}>
			{children}
			<div className="fixed bottom-4 right-4 space-y-2 z-50">
				{items.map((t) => (
					<div key={t.id} className={`px-4 py-2 rounded text-white ${t.type === "error" ? "bg-red-600" : "bg-green-600"}`}>
						{t.message}
					</div>
				))}
			</div>
		</ToastCtx.Provider>
	);
}


