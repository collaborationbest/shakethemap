import type React from "react";

export const WorkCaseFilledIconSVG: React.FC<React.SVGProps<SVGSVGElement>> = (
  props?: React.SVGProps<SVGSVGElement>,
) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1.3335 8.18C3.03924 8.8436 4.83932 9.23287 6.66684 9.33334V10.6667H9.3335V9.33334C11.1566 9.21914 12.9533 8.83958 14.6668 8.20666V13.3333H1.3335V8.18ZM10.0002 2L10.6668 2.66666V4H14.6668V7.47334C12.6227 8.23656 10.4619 8.64028 8.28015 8.66666H7.80015C5.58909 8.64273 3.39973 8.22743 1.3335 7.44V4H5.3335V2.66666L6.00015 2H10.0002ZM9.3335 3.33334H6.66684V4H9.3335V3.33334Z"
        fill="#FFFCF7"
      />
    </svg>
  );
};
