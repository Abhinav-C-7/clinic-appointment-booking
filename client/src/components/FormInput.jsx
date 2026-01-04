import TextField from '@mui/material/TextField';

const FormInput = (props) => {
  return (
    <div>
      <TextField id="outlined-basic" label={props.label}  variant="outlined" />

    </div>
  );
};

export default FormInput;