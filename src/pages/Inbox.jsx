import React, { useEffect } from "react";
import {
Card,
Input,
Button,
Typography
} from "@material-tailwind/react";

import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import instance from "../components/utils/axios";

function Inbox() {

const { id } = useParams();
const navigate = useNavigate();

const { register, handleSubmit, reset } = useForm();

const getOne = async () => {
const res = await instance.get(`/Admin/${id}`);
return res.data;
};

const { data } = useQuery({
queryKey: ["contact", id],
queryFn: getOne
});

useEffect(() => {
if (data) {
reset(data);
}
}, [data, reset]);

const updateMutation = useMutation({
mutationFn: async (formData) => {
await instance.put(`/Admin/${id}`, formData);
},
onSuccess: () => {
alert("Updated successfully");
navigate("/dashboard");
}
});

const onSubmit = (data) => {
updateMutation.mutate(data);
};

return (

<div className="container mx-auto flex justify-center mt-20">

<Card className="w-full max-w-md p-8">

<Typography variant="h4" className="text-center mb-6">
Update Contact
</Typography>

<form
onSubmit={handleSubmit(onSubmit)}
className="flex flex-col gap-4"
>

<Input label="Name" {...register("name")} />

<Input label="Address" {...register("address")} />

<Input label="Phone number" {...register("phone")} />

<Button type="submit">
Update
</Button>

</form>

</Card>

</div>

);
}

export default Inbox;