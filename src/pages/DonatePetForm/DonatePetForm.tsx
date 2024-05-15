import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button } from '@/components/ui/button';
import CustomInput from '@/components/Input/CustomInput';
import CustomSelect from '@/components/Input/CustomSelect';
import Illustration from '@/assets/Illustrations/donate-pet.svg';
import * as yup from 'yup';

// Define the validation schema
const schema = yup.object({
  name: yup.string().required('Name is required'),
  breed: yup.string().required('Breed is required'),
  sex: yup.string().required('Sex is required'),
  location: yup.string().required('Location is required'),
  health: yup.string().required('Health is required'),
  age: yup.string().required('Age is required'),
  image: yup.mixed().required('Image is required'),
});

type FormData = yup.InferType<typeof schema>;

const DonatePetForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    // Handle form submission
    console.log(data);
  };

  return (
    <div className="bg-[#F6F5F5] border rounded-3xl p-8 flex gap-8 items-center">
      <div className="flex-1">
        <img
          src={Illustration}
          alt="Pet Illustration"
          className="h-full w-full"
        />
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex-1 space-y-4">
        <CustomInput
          label="Name"
          placeholder="Enter pet's name"
          name="name"
          register={register}
          errors={errors}
        />
        <CustomInput
          label="Breed"
          placeholder="Enter pet's breed"
          name="breed"
          register={register}
          errors={errors}
        />
        <CustomSelect
          label="Sex"
          placeholder="Select pet's sex"
          name="sex"
          control={control}
          errors={errors}
          options={[
            { value: 'male', label: 'Male' },
            { value: 'female', label: 'Female' },
          ]}
        />
        <CustomInput
          label="Location"
          placeholder="Enter pet's location"
          name="location"
          register={register}
          errors={errors}
        />
        <CustomInput
          label="Health"
          placeholder="Enter pet's health status"
          name="health"
          register={register}
          errors={errors}
        />
        <CustomInput
          label="Age"
          placeholder="Enter pet's age"
          name="age"
          register={register}
          errors={errors}
        />
          <CustomInput
          label="Image"
          name="image"
          type="file"
          register={register}
          control={control}
          accept='image/*'
          errors={errors}
        />
        <Button type="submit" className="bg-violet text-white hover:bg-violet-hover text-base">
          Submit
        </Button>
      </form>
    </div>
  );
};

export default DonatePetForm;