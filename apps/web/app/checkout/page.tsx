export default function CheckoutPage() {
	return (
		<div className="max-w-lg">
			<h1 className="text-2xl font-semibold mb-4">Checkout</h1>
			<form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Mock payment successful!"); }}>
				<div>
					<label className="block text-sm font-medium">Full Name</label>
					<input className="mt-1 w-full border rounded px-3 py-2" required />
				</div>
				<div>
					<label className="block text-sm font-medium">Address</label>
					<input className="mt-1 w-full border rounded px-3 py-2" required />
				</div>
				<div className="grid grid-cols-2 gap-3">
					<div>
						<label className="block text-sm font-medium">Card Number</label>
						<input className="mt-1 w-full border rounded px-3 py-2" required />
					</div>
					<div>
						<label className="block text-sm font-medium">CVC</label>
						<input className="mt-1 w-full border rounded px-3 py-2" required />
					</div>
				</div>
				<button type="submit" className="bg-black text-white px-4 py-2 rounded">Pay</button>
			</form>
		</div>
	);
}


