import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import BookingPage from "./pages/BookingPage";
import BookingConfirmation from "./pages/BookingConfirmation.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="booking" element={<BookingPage />} />
        <Route path="/booking/confirmation" element={<BookingConfirmation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
