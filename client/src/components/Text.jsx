const Text = (props) => {
const variants = {
    header: "text-6xl font-bold ",
    secondaryheader: "text-4xl font-semibold ",
    subheader: "text-2xl normal",
    body: "text-base",
    caption: "text-sm text-gray-500"
  };

  return (
    <div className={variants[props.variant]+" "+props.className}>
      {props.children}
    </div>
  );
};

export default Text;