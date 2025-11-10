"use client";
import { useAppDispatch } from "../store/hooks";
import { addToCart } from "../store/slices/cartSlice";
import { useToast } from "./ToastProvider";

interface AddToCartButtonProps {
	productId: string;
	name: string;
	price: number;
	quantity?: number;
	image?: string;
}

export function AddToCartButton({ productId, name, price, quantity = 1, image }: AddToCartButtonProps) {
	const dispatch = useAppDispatch();
	const { notify } = useToast();
	
	const handleAddToCart = () => {
		dispatch(addToCart({ productId, name, price, quantity, image }));
		notify({ 
			message: `${quantity > 1 ? `${quantity} x ` : ""}${name} added to cart!`, 
			type: "success" 
		});
	};
	
	return (
		<button
			className="bg-black text-white px-4 py-2 rounded hover:opacity-90 transition-opacity"
			onClick={handleAddToCart}
		>
			Add to Cart
		</button>
	);
}


