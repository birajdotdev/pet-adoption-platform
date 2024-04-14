import { X } from "lucide-react";
import { CardTitle } from "../ui/card";
import CustomInput from "../Input/CustomInput";
import { Controller, FieldErrors, UseFormRegister } from "react-hook-form";
import CustomButton from "../Buttons/CustomButton";
import { Label } from "@radix-ui/react-label";
import { Input } from "../ui/input";

interface Elements {
  label: string;
  placeholder: string;
  name: string;
  type?: string;
  accept?: string;
}

interface AddEditModelProps {
  title: string;
  closeAction: () => void;
  elements: Elements[];
  register: UseFormRegister<any>;
  onSubmit: () => void;
  errors: FieldErrors;
  isLoading?: boolean;
  control?: any;
}

const AddEditModel = ({
  title,
  closeAction,
  elements,
  register,
  onSubmit,
  errors,
  isLoading,
  control,
}: AddEditModelProps) => {
  return (
    <div
      className="bg-[#0000009a] w-full h-screen absolute top-0 left-0 z-10 flex justify-end"
      id="add-edit-model"
      onClick={(e: any) => {
        if (e.target.id === "add-edit-model") {
          closeAction();
        }
      }}
    >
      <form
        className="w-[450px] bg-white h-full rounded-none p-10 flex flex-col gap-5"
        onSubmit={onSubmit}
      >
        <div className="flex justify-between items-center">
          <CardTitle>{title}</CardTitle>
          <X size={30} className="cursor-pointer" onClick={closeAction} />
        </div>
        <hr />
        <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
          {elements.map((element, index) => {
            if (element.type === "file" && element.accept === "image/*") {
              return (
                <Controller
                  key={index}
                  control={control}
                  name={element.name}
                  rules={{ required: "Recipe picture is required" }}
                  render={({ field: { value, onChange, ...field } }) => {
                    return (
                      <div className="flex flex-col gap-1">
                        <Label>{element.label}</Label>
                        <Input
                          {...field}
                          value={value?.fileName}
                          onChange={(event) => {
                            onChange(event.target.files![0]);
                          }}
                          type="file"
                          id="picture"
                        />
                        {errors[element.name] && (
                          <span className="text-red-500 text-sm">
                            {(errors[element.name] as any).message}
                          </span>
                        )}
                      </div>
                    );
                  }}
                />
              );
            }

            return (
              <CustomInput
                key={index}
                label={element.label}
                placeholder={element.placeholder}
                name={element.name}
                type={element.type}
                accept={element.accept}
                register={register}
                errors={errors}
              />
            );
          })}
        </div>
        <CustomButton text={title} type="submit" isLoading={isLoading} />
      </form>
    </div>
  );
};

export default AddEditModel;
