import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

// Define the validation schema
const schema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: yup.string().required("Phone number is required"),
  visitDate: yup.date().required("Visit date is required"),
  visitTime: yup.string().required("Visit time is required"),
  visitPurpose: yup.string().required("Visit purpose is required"),
});

type FormData = yup.InferType<typeof schema>;

const VisitForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    // Handle form submission
    console.log(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto space-y-4"
    >
      <div>
        <Label htmlFor="name">Name</Label>
        <Input id="name" type="text" {...register("name")} />
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" {...register("email")} />
      </div>

      <div>
        <Label htmlFor="phone">Phone Number</Label>
        <Input id="phone" type="tel" {...register("phone")} />
      </div>

      <div>
        <Label htmlFor="visitDate">Visit Date</Label>
        <Input id="visitDate" type="date" {...register("visitDate")} />
      </div>

      <div>
        <Label htmlFor="visitTime">Visit Time</Label>
        <Select {...register("visitTime")}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select a time" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Select a time</SelectLabel>
              <SelectItem value="morning">Morning (9am - 12pm)</SelectItem>
              <SelectItem value="afternoon">Afternoon (12pm - 5pm)</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="visitPurpose">Visit Purpose</Label>
        <Textarea id="visitPurpose" {...register("visitPurpose")} />
      </div>

      <Button type="submit">Submit</Button>
    </form>
  );
};

export default VisitForm;
