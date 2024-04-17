import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Controller } from "react-hook-form";

interface ImageUploadFieldProps {
  name: string;
  control?: any;
}

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  name,
  control,
}) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone();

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
            className="border-2 border-dashed border-gray-400 rounded-md p-4 cursor-pointer"
          >
            <input {...getInputProps({ onChange: handleChange })} />
            {isDragActive ? (
              <p className="text-gray-600">Drop the image here...</p>
            ) : value ? (
              <img
                src={URL.createObjectURL(value)}
                alt={value.name}
                width="200"
                height="200"
              />
            ) : (
              <p className="text-gray-600">
                Drag and drop an image here, or click to select an image
              </p>
            )}
          </div>
        );
      }}
    />
  );
};

export default ImageUploadField;
