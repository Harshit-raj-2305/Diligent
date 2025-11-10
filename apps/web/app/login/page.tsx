"use client";
import { useState } from "react";
import { API_BASE } from "../../lib/api";
import { useAppDispatch } from "../../store/hooks";
import { setCredentials } from "../../store/slices/authSlice";
import { useRouter } from "next/navigation";
import { useToast } from "../../components/ToastProvider";

export default function LoginPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const dispatch = useAppDispatch();
	const router = useRouter();
	const { notify } = useToast();
	return (
		<div className="max-w-sm mx-auto">
			<h1 className="text-2xl font-semibold mb-4">Login</h1>
			<form
				className="space-y-4"
				onSubmit={async (e) => {
					e.preventDefault();
					const res = await fetch(`${API_BASE}/api/auth/login`, {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ email, password })
					});
					if (!res.ok) {
						notify({ message: "Login failed", type: "error" });
						return;
					}
					const data = await res.json();
					dispatch(setCredentials(data));
					notify({ message: "Logged in", type: "success" });
					router.push("/");
				}}
			>
				<div>
					<label className="block text-sm font-medium">Email</label>
					<input className="mt-1 w-full border rounded px-3 py-2" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
				</div>
				<div>
					<label className="block text-sm font-medium">Password</label>
					<input className="mt-1 w-full border rounded px-3 py-2" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
				</div>
				<button type="submit" className="bg-black text-white px-4 py-2 rounded">Login</button>
			</form>
		</div>
	);
}


