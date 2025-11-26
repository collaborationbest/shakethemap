interface MessageNotificationIconProps {
  width?: number;
  height?: number;
  className?: string;
}

export default function MessageNotificationIcon({
  width = 33,
  height = 34,
  className = "",
}: MessageNotificationIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 33 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <mask
        id="mask0_438_2064"
        style={{ maskType: "luminance" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="2"
        width="31"
        height="31"
      >
        <path
          d="M29.7535 17.6852C29.7535 25.5265 23.3972 31.8827 15.5559 31.8827H1.3584V17.6852C1.3584 9.84389 7.71463 3.48765 15.5559 3.48765C23.3972 3.48765 29.7535 9.84389 29.7535 17.6852Z"
          fill="white"
          stroke="white"
          strokeWidth="2.22222"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.45801 13.4259H21.2358M8.45801 19.1049H21.2358M8.45801 24.7839H15.5568"
          stroke="black"
          strokeWidth="2.22222"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </mask>
      <g mask="url(#mask0_438_2064)">
        <path d="M-1.48145 0.648149H32.5926V34.7222H-1.48145V0.648149Z" fill="#050E31" />
      </g>
    </svg>
  );
}
