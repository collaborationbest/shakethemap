import type * as React from "react";

const ChatUnreadIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={24}
    height={26}
    viewBox="0 0 24 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#clip0_1_1672)">
      <mask
        id="mask0_1_1672"
        style={{ maskType: "luminance" }}
        maskUnits="userSpaceOnUse"
        x={0}
        y={4}
        width={22}
        height={22}
      >
        <path
          d="M20.5514 14.6385C20.5514 20.0209 16.1883 24.3839 10.806 24.3839H1.06055V14.6385C1.06055 9.25609 5.42357 4.89307 10.806 4.89307C16.1883 4.89307 20.5514 9.25609 20.5514 14.6385Z"
          fill="white"
          stroke="white"
          strokeWidth={1.52537}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.93359 11.7153H14.7045M5.93359 15.6135H14.7045M5.93359 19.5117H10.8063"
          stroke="black"
          strokeWidth={1.52537}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </mask>
      <g mask="url(#mask0_1_1672)">
        <path d="M-0.888672 2.94434H22.5003V26.3333H-0.888672V2.94434Z" fill="#050E31" />
      </g>
      <circle cx="19.1021" cy="5.85355" r="4.10209" fill="#FF3034" />
    </g>
    <defs>
      <clipPath id="clip0_1_1672">
        <rect width="24" height="24.8889" fill="white" transform="translate(0 0.555664)" />
      </clipPath>
    </defs>
  </svg>
);

export default ChatUnreadIcon;
