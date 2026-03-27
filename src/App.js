import "./App.css";
import BookingForm from "./components/BookingForm";

function App() {
  return (
    <div className="App">
      <main>
        <BookingForm />
      </main>

      <footer
        style={{ marginTop: "50px", textAlign: "center", color: "#495E57" }}
      >
        <p>© 2026 Little Lemon Restaurant</p>
      </footer>
    </div>
  );
}

export default App;
