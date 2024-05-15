import { useDropzone } from "react-dropzone";
import { Controller, FieldErrors } from "react-hook-form";
import ImageComponent from "../Image/ImageComponent";

interface ImageUploadFieldProps {
  name: string;
  control?: any;
  errors: FieldErrors;
  placeholder?: string;
}

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  name,
  control,
  errors,
  placeholder = "Click to select an image",
}) => {
  const { getRootProps, getInputProps } = useDropzone();

  return (
    <Controller
      control={control}
      name={name}
      rules={{ required: "Picture is required" }}
      render={({ field: { value, onChange } }) => {
        const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
          const files = event.target.files;
          if (files && files.length > 0) {
            onChange(files[0]);
          }
        };

        return (
          <div
            {...getRootProps()}
            className={`border bg-white text-[#9CA3AF] text-sm rounded-md px-3 py-2 cursor-pointer ${
              errors[name] && "border-red-500 focus:ring-red-500 focus:ring-0"
            }`}
          >
            <input {...getInputProps({ onChange: handleChange })} />
            {value ? (
              <ImageComponent
                src={URL.createObjectURL(value)}
                alt={value.name}
                width="200"
                height="200"
                loading="lazy"
              />
            ) : (
              <p>{placeholder}</p>
            )}
          </div>
        );
      }}
    />
  );
};

export default ImageUploadField;
