const Text = (props) => {
const variants = {
    header: "text-6xl font-bold",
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