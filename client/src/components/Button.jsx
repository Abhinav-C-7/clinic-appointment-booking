const Button = (props) => {

    const variants = {
        primary: "w-60 rounded-lg h-16 font-semibold text-slate-50 text-lg bg-blue-700 hover:bg-blue-800 cursor-pointer hover:scale-105 transition-all duration-200",
        secondary: "w-60 rounded-lg h-16 font-semibold text-black bg-slate-50 hover:bg-slate-300 cursor-pointer hover:scale-105 transition-all duration-200",
        danger: "w-60 rounded-lg h-16 text-white bg-red-600"
      };
  return (
    <button onClick={props.onClick} className={variants[props.variant]+" flex justify-center items-center "+props.className} >
      {props.children}
    </button>
  );
};

export default Button;