import type * as React from "react";

const ChatIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={23}
    height={24}
    viewBox="0 0 23 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <mask
      id="mask0_1_1674"
      style={{
        maskType: "luminance",
      }}
      maskUnits="userSpaceOnUse"
      x={0}
      y={2}
      width={22}
      height={22}
    >
      <path
        d="M20.5514 12.6385C20.5514 18.0209 16.1883 22.3839 10.806 22.3839H1.06055V12.6385C1.06055 7.25609 5.42357 2.89307 10.806 2.89307C16.1883 2.89307 20.5514 7.25609 20.5514 12.6385Z"
        fill="white"
        stroke="white"
        strokeWidth={1.52537}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.93359 9.71533H14.7045M5.93359 13.6135H14.7045M5.93359 17.5117H10.8063"
        stroke="black"
        strokeWidth={1.52537}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </mask>
    <g mask="url(#mask0_1_1674)">
      <path d="M-0.888672 0.944336H22.5003V24.3333H-0.888672V0.944336Z" fill="#050E31" />
    </g>
  </svg>
);

export default ChatIcon;
