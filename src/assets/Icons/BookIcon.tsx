const BookIcon = ({
  height = "25",
  width = "25",
  color = "#000000",
}: {
  height?: string;
  width?: string;
  color?: string;
}) => {
  return (
    <svg
      viewBox="-61 0 512 512"
      xmlns="http://www.w3.org/2000/svg"
      height={height}
      width={width}
      fill={color}
    >
      <path d="m60 392v-392c-33.089844 0-60 26.910156-60 60v347.382812c12.574219-9.519531 28.050781-15.382812 45-15.382812zm0 0" />
      <path d="m165 105h150v61h-150zm0 0" />
      <path d="m90 392h300v-392h-300zm225-76h-150v-30h150zm-180-241h210v121h-210zm0 151h210v30h-210zm0 0" />
      <path d="m45 512h345v-90h-345c-24.851562 0-45 20.148438-45 45s20.148438 45 45 45zm0 0" />
    </svg>
  );
};

export default BookIcon;
