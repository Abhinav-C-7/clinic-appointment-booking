import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { useForm, Controller } from "react-hook-form";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Text from "./Text.jsx";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";



const Form = () => {
  const { control, handleSubmit } = useForm();
  const navigate = useNavigate();
  const onSubmit = (data) => {
  const formattedData = {
    ...data,
    date: data.date.format("YYYY-MM-DD"),
  };

  

  navigate("/booking/confirmation", {
    state: formattedData,
  });
};

  return (
    <div className=" rounded-md gap-6 bg-blue-100 p-30 flex flex-col items-center" >
      <Text variant="secondaryheader">Enter Your Details</Text>
      <form
        className="flex flex-col p-20 gap-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        
        <Controller
          name="name"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <TextField 
              {...field}
              id="outlined-basic"
             
              sx={{ width: 400 }}
              label="Name"
              variant="outlined"
            />
          )}
        />

        <Controller
          name="phone"
          control={control}
          rules={{
            required: "Phone required",
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Enter valid 10-digit phone number",
            },
          }}
          defaultValue=""
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              id="outlined-basic"
              type="number"
              label="Phone"
              error={!!fieldState.error}
              helperText={fieldState.error ? fieldState.error.message : null}
              variant="outlined"
            />
          )}
        />
        <Controller
          name="time_slot"
          control={control}
          rules={{ required: "Select a time slot" }}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              select
              label="Time Slot"
              sx={{ width: 400 }}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            >
              <MenuItem value="morning">Morning (9 AM – 1 PM)</MenuItem>
              <MenuItem value="evening">Evening (3 PM – 7 PM)</MenuItem>
            </TextField>
          )}
        />

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Controller
            name="date"
            control={control}
            rules={{ required: "Date is required" }}
            render={({ field, fieldState }) => (
              <DatePicker
                label="Select date"
                value={field.value}
                onChange={(newValue) => field.onChange(newValue)}
                slotProps={{
                  textField: {
                    error: !!fieldState.error,
                    helperText: fieldState.error?.message,
                  },
                }}
              />
            )}
          />
        </LocalizationProvider>

        <Button type="submit" variant="contained" sx={{ width: 400 }}>
          Submit
        </Button>
      </form>
    </div>
  );
};

export default Form;
