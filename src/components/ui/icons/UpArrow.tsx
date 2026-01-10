const UpArrow = (props: React.SVGProps<SVGSVGElement> & { fill?: string }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M5.83333 0C9.05333 0 11.6667 2.61333 11.6667 5.83333C11.6667 9.05333 9.05333 11.6667 5.83333 11.6667C2.61333 11.6667 0 9.05333 0 5.83333C0 2.61333 2.61333 0 5.83333 0ZM6.41667 5.83333H8.16667L5.83333 3.5L3.5 5.83333H5.25V8.16667H6.41667V5.83333Z"
      // fill={props.fill || "#12B76A"}
      fill={"currentColor"}
    />
  </svg>
);

export default UpArrow;
