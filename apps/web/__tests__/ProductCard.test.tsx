import { render, screen } from "@testing-library/react";
import { ProductCard } from "../components/ProductCard";

describe("ProductCard", () => {
  it("renders product info", () => {
    render(<ProductCard product={{ title: "Chair", price: 99.99, images: [], rating: 4 }} />);
    expect(screen.getByText("Chair")).toBeInTheDocument();
    expect(screen.getByText("$99.99")).toBeInTheDocument();
  });
});


