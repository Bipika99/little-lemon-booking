import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Little Lemon footer", () => {
  render(<App />);
  const footerElement = screen.getByText(/Little Lemon Restaurant/i);
  expect(footerElement).toBeInTheDocument();
});
