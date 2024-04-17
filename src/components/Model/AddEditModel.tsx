import { X } from "lucide-react";
import { CardTitle } from "../ui/card";
import CustomInput from "../Input/CustomInput";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import CustomButton from "../Buttons/CustomButton";
import Loader from "../Loader/Loader";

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
  error?: Error | null;
  control?: any;
  isPending?: boolean;
}

const AddEditModel = ({
  title,
  closeAction,
  elements,
  register,
  onSubmit,
  errors,
  isLoading,
  error,
  control,
  isPending,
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
        {isLoading ? (
          <Loader />
        ) : error ? (
          <h1>Error Occurred</h1>
        ) : (
          <>
            <div className="flex justify-between items-center">
              <CardTitle>{title}</CardTitle>
              <X size={30} className="cursor-pointer" onClick={closeAction} />
            </div>
            <hr />
            <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
              {elements.map((element, index) => {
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
                    control={control}
                  />
                );
              })}
            </div>
            <CustomButton text={title} type="submit" isLoading={isPending} />
          </>
        )}
      </form>
    </div>
  );
};

export default AddEditModel;
