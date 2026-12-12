type SwooshProps = {
  className?: string;
};

export function Swoosh({ className }: SwooshProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 50"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={className}
    >
      <path d="M-5 46 C 40 38, 100 16, 190 1" />
      <path d="M-5 33 C 30 26, 80 12, 130 1" />
      <path d="M-5 21 C 20 15, 50 8, 75 1" />
    </svg>
  );
}
