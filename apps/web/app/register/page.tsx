"use client";
import { useState } from "react";
import { API_BASE } from "../../lib/api";
import { useRouter } from "next/navigation";
import { useToast } from "../../components/ToastProvider";

export default function RegisterPage() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const router = useRouter();
	const { notify } = useToast();
	return (
		<div className="max-w-sm mx-auto">
			<h1 className="text-2xl font-semibold mb-4">Register</h1>
			<form
				className="space-y-4"
				onSubmit={async (e) => {
					e.preventDefault();
					const res = await fetch(`${API_BASE}/api/auth/register`, {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ name, email, password })
					});
					if (!res.ok) {
						notify({ message: "Registration failed", type: "error" });
						return;
					}
					notify({ message: "Registration successful", type: "success" });
					router.push("/login");
				}}
			>
				<div>
					<label className="block text-sm font-medium">Name</label>
					<input className="mt-1 w-full border rounded px-3 py-2" required value={name} onChange={(e) => setName(e.target.value)} />
				</div>
				<div>
					<label className="block text-sm font-medium">Email</label>
					<input className="mt-1 w-full border rounded px-3 py-2" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
				</div>
				<div>
					<label className="block text-sm font-medium">Password</label>
					<input className="mt-1 w-full border rounded px-3 py-2" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
				</div>
				<button type="submit" className="bg-black text-white px-4 py-2 rounded">Register</button>
			</form>
		</div>
	);
}


