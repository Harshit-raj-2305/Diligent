"use client";
import Link from "next/link";
import { useAppSelector } from "../store/hooks";

export function Header() {
	const cartItems = useAppSelector((state) => state.cart.items);
	const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

	return (
		<header className="border-b">
			<div className="container mx-auto px-4 py-4 flex justify-between items-center">
				<Link href="/" className="text-xl font-semibold">
					Diligent
				</Link>
				<nav className="flex gap-4 items-center">
					<Link 
						href="/cart" 
						className="hover:underline relative flex items-center gap-2"
					>
						Cart
						{cartItemCount > 0 && (
							<span className="bg-black text-white text-xs font-semibold px-2 py-1 rounded-full min-w-[20px] text-center">
								{cartItemCount}
							</span>
						)}
					</Link>
					<Link href="/login" className="hover:underline">
						Login
					</Link>
					<Link href="/register" className="hover:underline">
						Register
					</Link>
					<Link href="/profile" className="hover:underline">
						Profile
					</Link>
					<Link href="/admin" className="hover:underline">
						Admin
					</Link>
				</nav>
			</div>
		</header>
	);
}

