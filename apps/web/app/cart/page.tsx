"use client";
import Image from "next/image";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { removeFromCart, updateQuantity } from "../../store/slices/cartSlice";

export default function CartPage() {
	const items = useAppSelector(s => s.cart.items);
	const dispatch = useAppDispatch();
	const total = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
	
	return (
		<div className="container mx-auto px-4 py-8 max-w-4xl">
			<h1 className="text-3xl font-bold mb-6">Your Cart</h1>
			{items.length === 0 ? (
				<div className="text-center py-12">
					<p className="text-gray-600 text-lg mb-4">Your cart is empty.</p>
					<Link href="/" className="text-blue-600 hover:underline">
						Continue Shopping
					</Link>
				</div>
			) : (
				<div className="space-y-4">
					{items.map(it => (
						<div key={it.productId} className="flex gap-4 border rounded-lg p-4 hover:shadow-md transition-shadow">
							{it.image && (
								<Link href={`/products/${it.productId}`} className="flex-shrink-0">
									<div className="relative w-24 h-24 md:w-32 md:h-32">
										<Image 
											src={it.image} 
											alt={it.name} 
											fill 
											className="object-cover rounded" 
											loading="lazy"
										/>
									</div>
								</Link>
							)}
							<div className="flex-grow flex flex-col md:flex-row md:justify-between md:items-center gap-4">
								<div className="flex-grow">
									<Link href={`/products/${it.productId}`} className="font-semibold text-lg hover:text-blue-600">
										{it.name}
									</Link>
									<div className="text-gray-600 mt-1">${it.price.toFixed(2)} each</div>
									<div className="mt-3 flex items-center gap-3">
										<label className="text-sm text-gray-600">Quantity:</label>
										<input
											type="number"
											min={1}
											className="w-20 border rounded px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
											value={it.quantity}
											onChange={(e) => {
												const value = e.target.value;
												if (value === "" || value === "0") {
													return; // Don't update if empty or 0
												}
												const newQuantity = parseInt(value, 10);
												if (!isNaN(newQuantity) && newQuantity > 0) {
													dispatch(updateQuantity({ productId: it.productId, quantity: newQuantity }));
												}
											}}
											onBlur={(e) => {
												const value = e.target.value;
												if (value === "" || parseInt(value, 10) < 1) {
													dispatch(updateQuantity({ productId: it.productId, quantity: 1 }));
												}
											}}
										/>
									</div>
								</div>
								<div className="flex items-center gap-6">
									<div className="font-semibold text-lg">${(it.price * it.quantity).toFixed(2)}</div>
									<button 
										className="text-red-600 hover:text-red-700 hover:underline px-2 py-1"
										onClick={() => dispatch(removeFromCart(it.productId))}
									>
										Remove
									</button>
								</div>
							</div>
						</div>
					))}
					<div className="border-t pt-6 mt-6">
						<div className="flex justify-between items-center mb-6">
							<div className="text-xl font-semibold">Total</div>
							<div className="text-2xl font-bold">${total.toFixed(2)}</div>
						</div>
						<div className="flex gap-4">
							<Link 
								href="/" 
								className="flex-1 text-center border border-gray-300 text-gray-700 px-6 py-3 rounded hover:bg-gray-50 transition-colors"
							>
								Continue Shopping
							</Link>
							<Link 
								href="/checkout" 
								className="flex-1 text-center bg-black text-white px-6 py-3 rounded hover:opacity-90 transition-opacity"
							>
								Proceed to Checkout
							</Link>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}


