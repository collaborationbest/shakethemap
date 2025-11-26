interface NotificationIconProps {
  width?: number;
  height?: number;
  className?: string;
  newNotifications?: boolean;
}

export default function NotificationIcon({
  width = 24,
  height = 24,
  className = "",
  newNotifications = true,
}: NotificationIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M14.243 18.5H5.75C5.05964 18.5 4.5 17.9404 4.5 17.25C4.5 16.9409 4.62011 16.6442 4.83359 16.4162L5.23223 15.9939C5.73434 15.4635 6 14.7624 6 14.0359V10.75C6 7.98858 8.23858 5.75 11 5.75C13.7614 5.75 16 7.98858 16 10.75V14.0359C16 14.7624 16.2657 15.4635 16.7678 15.9939L17.1664 16.4162C17.3799 16.6442 17.5 16.9409 17.5 17.25C17.5 17.9404 16.9404 18.5 16.25 18.5H14.243Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 18.5C10.3014 19.3956 11.0743 20 12 20C12.9257 20 13.6986 19.3956 14 18.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {newNotifications ? <circle cx="17.5" cy="6.5" r="3" fill="#FF4D4F" /> : null}
    </svg>
  );
}
