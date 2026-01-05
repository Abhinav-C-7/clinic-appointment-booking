import Therapist from "../../assets/therapist-2.png"

const LeftPanel = (props) => {
  return (
    <div className=  {props.className}>
      <img src={Therapist} alt="Therapist" width={500} />
    </div>
  );
};

export default LeftPanel;