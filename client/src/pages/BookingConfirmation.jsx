import Navbar from "../components/Navbar";
import Container from "../components/Container";
import ConfirmationMessageScreen from "../components/ConfirmationMessageScreen";
import { useLocation, Navigate } from "react-router-dom";


const BookingConfirmation = () => {
      const { state } = useLocation();
        if (!state) {
    return <Navigate to="/" replace />;
  }

  return (
    <div>
      <Container direction="column">
        <Navbar />
        <Container
          direction="column"
          className="w-full min-h-screen bg-blue-700 justify-center items-center p-12 gap-6"
        >
            <ConfirmationMessageScreen data={state} />
        </Container>
      </Container>
    </div>
  );
};

export default BookingConfirmation;
