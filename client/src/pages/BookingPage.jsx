import Navbar from "../components/Navbar";
import FormContainer from "../components/FormContainer";
import Container from "../components/Container";
import LeftPanel from "../components/layout/LeftPanel";
import RightPanel from "../components/layout/RightPanel";
const BookingPage = () => {
  return (
    <div>
      <Navbar />
      <Container direction="row" className="w-full min-h-screen bg-blue-700">
        <LeftPanel className="w-1/4 bg-blue-800 flex flex-row items-start  justify-center" />
        <RightPanel className="w-3/4 flex justify-center items-center p-12">

        </RightPanel>
      </Container>

      
    </div>
  );
};

export default BookingPage;