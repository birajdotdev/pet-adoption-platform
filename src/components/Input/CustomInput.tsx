const CustomInput = ({
  label,
  placeholder,
  type,
}: {
  label: string;
  placeholder: string;
  type?: string;
}) => {
  return (
    <div className="flex flex-col gap-1">
      <label className="font-medium">{label}</label>
      <input
        type={type || "text"}
        className="border rounded-md px-4 py-3 font-regular"
        placeholder={placeholder}
      />
    </div>
  );
};

export default CustomInput;
