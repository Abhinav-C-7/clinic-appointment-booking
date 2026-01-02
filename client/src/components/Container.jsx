const Container = (props) => {

    const directions = {
    row: "flex flex-row",
    column: "flex flex-col",
    };
  return (
    <div className= {directions[props.direction] + " " + props.className}>
      {props.children}
    </div>
  );
};

export default Container;