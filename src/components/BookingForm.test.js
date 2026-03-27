import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("Renders the BookingForm heading", () => {
  render(<BookingForm />);
  const headingElement = screen.getByText(/Restaurant Reservation Form/i);
  expect(headingElement).toBeInTheDocument();
});

test("Confirm button is disabled when date is empty", () => {
  render(<BookingForm />);
  const submitButton = screen.getByRole("button", { name: /confirm/i });
  expect(submitButton).toBeDisabled();
});

test("Confirm button is enabled when a date is selected", () => {
  render(<BookingForm />);
  const dateInput = screen.getByLabelText(/Date/i);
  const submitButton = screen.getByRole("button", { name: /confirm/i });

  fireEvent.change(dateInput, { target: { value: "2026-12-01" } });

  expect(submitButton).not.toBeDisabled();
});
