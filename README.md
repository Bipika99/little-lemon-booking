# Little Lemon Table Booking System 🍋

<img width="1728" height="949" alt="Screenshot 2026-03-28 at 12 51 03 am" src="https://github.com/user-attachments/assets/bf66dc02-10f1-4b25-9a41-6969365c0053" />

This project was developed for the **Meta Front-End Developer Capstone**. It is a React application for the Little Lemon restaurant that allows users to book tables with real-time validation and a custom UI.

## ✨ Project Highlights

- **Design:** Built according to Figma specifications using the Little Lemon brand palette (#495E57 Green & #F4CE14 Yellow).
- **UX/UI:** Improved spacing and responsiveness for desktop and mobile views.
- **Validation:** - Past dates are disabled using the `min` attribute.
  - "Confirm" button is dynamically disabled until a valid date is selected.
  - Visual feedback provided via CSS `:disabled` states.
- **Advanced React:** Implemented the `useReducer` hook to manage available booking times.
- **Testing:** Unit tests included to verify form rendering and validation logic.

## 🛠️ How to Run

1. Clone the repository.
2. Install dependencies: `npm install`
3. Start the app: `npm start`
4. Run tests: `npm test`

## 🧪 Verified Tests

The following logic is verified by `npm test`:

- Proper rendering of the reservation form.
- Initial 'Disabled' state of the submit button.
- Dynamic 'Enabled' state after user input.
