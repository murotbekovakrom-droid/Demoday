import React from "react";
import {
  Card,
  Input,
  Button,
  Typography
} from "@material-tailwind/react";

import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import instance from "../components/utils/axios";

function AddContact() {

const navigate = useNavigate();

const { register, handleSubmit, reset } = useForm();

const addMutation = useMutation({
  mutationFn: async (data) => {
    await instance.post("/Admin", data);
  },
  onSuccess: () => {
    alert("Contact added successfully");
    reset();
    navigate("/dashboard");
  }
});

const onSubmit = (data) => {
  addMutation.mutate(data);
};

return (

<div className="container mx-auto flex justify-center mt-20">

<Card className="w-full max-w-md p-8">

<Typography variant="h4" className="text-center mb-6">
Add Contact
</Typography>

<form
onSubmit={handleSubmit(onSubmit)}
className="flex flex-col gap-4"
>

<Input
label="Name"
{...register("name", { required: true })}
/>

<Input
label="Address"
{...register("address", { required: true })}
/>

<Input
label="Phone number"
{...register("phone", { required: true })}
/>

<Button type="submit">
Add Contact
</Button>

</form>

</Card>

</div>

);

}

export default AddContact;