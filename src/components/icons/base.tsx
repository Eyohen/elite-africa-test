interface AceIconProps {
  className?: string;
}

export function BaseIcon({ className = "" }: AceIconProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
    >
      <rect width="32" height="32" rx="16" fill="white" />
      <path
        d="M15.9787 28C22.6187 28 28 22.6267 28 16C28 9.37333 22.6187 4 15.9787 4C9.68 4 4.512 8.836 4 14.992H19.8893V17.0093H4C4.51333 23.164 9.68 28 15.9787 28Z"
        fill="#0052FF"
      />
    </svg>
  );
}
