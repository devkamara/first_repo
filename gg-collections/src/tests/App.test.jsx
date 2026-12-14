import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import App from "../App";

global.fetch = vi.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve([
        {
          id: "1",
          name: "GG Leather Tote",
          description: "Spacious bag",
          collection: "Everyday Luxe",
          price: 18500,
          stock: 10,
          image: "https://placeholder.com",
        },
        {
          id: "2",
          name: "GG Velvet Clutch",
          description: "Evening bag",
          collection: "Evening Edit",
          price: 9800,
          stock: 5,
          image: "https://placeholder.com",
        },
      ]),
  })
);

describe("GG Collections App", () => {
  it("renders the homepage title", () => {
    render(<App />);
    expect(screen.getByText("GG Collections")).toBeInTheDocument();
  });

  it("filters handbags in the Shop page", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByText("Shop"));

    expect(await screen.findByText("GG Leather Tote")).toBeInTheDocument();
    expect(screen.getByText("GG Velvet Clutch")).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText("Search");
    await user.type(searchInput, "Tote");

    expect(screen.getByText("GG Leather Tote")).toBeInTheDocument();
    expect(screen.queryByText("GG Velvet Clutch")).not.toBeInTheDocument();
  });
});
