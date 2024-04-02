const MicrosoftIcon = ({
  height = "30px",
  width = "30px",
  color = "white",
}: {
  height?: string;
  width?: string;
  color?: string;
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      x="0px"
      y="0px"
      width={width}
      height={height}
      viewBox="0,0,256,256"
    >
      <g
        fill={color}
        fillRule="nonzero"
        stroke="none"
        strokeWidth="1"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        strokeMiterlimit="10"
        strokeDasharray=""
        strokeDashoffset="0"
        fontFamily="none"
        fontWeight="none"
        fontSize="none"
        textAnchor="none"
        style={{ mixBlendMode: "normal" }}
      >
        <g transform="scale(5.33333,5.33333)">
          <path
            transform="translate(28,28) rotate(-180)"
            d="M6,6h16v16h-16z"
          ></path>
          <path
            transform="translate(68,28) rotate(-180)"
            d="M26,6h16v16h-16z"
          ></path>
          <path
            transform="translate(68,68) rotate(-180)"
            d="M26,26h16v16h-16z"
          ></path>
          <path
            transform="translate(28,68) rotate(-180)"
            d="M6,26h16v16h-16z"
          ></path>
        </g>
      </g>
    </svg>
  );
};

export default MicrosoftIcon;
