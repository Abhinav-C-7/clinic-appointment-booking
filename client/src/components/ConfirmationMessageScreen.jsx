import Text from "./Text";


const ConfirmationMessageScreen = (props) => {
  return (
    <div className="flex flex-col items-center justify-center p-48 bg-white rounded-lg shadow-md">
      <Text variant="header" className="text-center mt-10">
        Appointment Confirmed!
      </Text>
      <Text variant="body" className="text-center mt-6">
        {JSON.stringify(props.data, null, 2)}
      </Text>
    </div>
  );
};

export default ConfirmationMessageScreen;