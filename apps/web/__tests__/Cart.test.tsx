import { render, screen, fireEvent } from "@testing-library/react";
import { Providers } from "../store/Providers";
import CartPage from "../app/cart/page";
import { store } from "../store/store";
import { addToCart } from "../store/slices/cartSlice";

describe("CartPage", () => {
  it("shows items and allows quantity edit", () => {
    store.dispatch(addToCart({ productId: "p1", name: "Prod 1", price: 10, quantity: 1 }));
    render(<Providers><CartPage /></Providers>);
    expect(screen.getByText("Prod 1")).toBeInTheDocument();
    const input = screen.getByDisplayValue("1") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "2" } });
    expect(screen.getByText("$20.00")).toBeInTheDocument();
  });
});


