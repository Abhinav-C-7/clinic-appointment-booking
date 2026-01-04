import Navbar from "../components/Navbar";
import Container from "../components/Container";
import Text from "../components/Text";
import Doctor from "../assets/therapist.png";
import Button from "../components/Button";
import Massager from "../assets/massage.png";

import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();
  return (
    <div className="">
      <Navbar />
      <Container className="bg-blue-700 m-4" direction="row">
        <Container
          direction="column"
          className="w-full p-20 gap-6  bg-blue-700"
        >
          <Text variant="header" className="text-white">
            Book Your Physiotherapy <br />
            Appointment
            <br />
            Online
          </Text>

          <Text variant="subheader" className="text-white">
            A Healthier Tomorrow Starts Today: Schedule Your Appointment! <br />
            Your Wellness, Our Expertise: Set Up Your Appointment Today.
          </Text>

          <Container direction="row" className="gap-4 mt-4">
            <Button onClick={() => navigate("/booking")} variant="secondary">
              Book An Appointment
            </Button>
            <Button variant="primary" className="border border-white">
              Call Now
            </Button>
          </Container>
        </Container>
        <img src={Doctor} width={400} alt="Doctor" />
      </Container>

      <Container className="bg-blue-700 m-4 gap-10 " direction="row">
        <img src={Massager} width={400} alt="Massager" />
        <Container
          direction="column"
          className=" gap-6 p-34  bg-blue-700"
        >
          <Text variant="header" className="text-white">
           The Massager <br />
            Your Body Deserves
            
          
          </Text>

          <Text variant="subheader" className="text-white">
            Relief so good, your body will ask for it again.
 <br />
            Schedule your appointment today.
          </Text>


        </Container>
      </Container>
    </div>
  );
};

export default Landing;
