
import { cn } from "@/lib/utils"

type CloseButtonProps = React.SVGProps<SVGSVGElement>

export function CloseButton({ className, ...props }: CloseButtonProps) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-12 w-12", className)}
      {...props}
    >
      <circle cx="24" cy="24" r="24" fill="#4C5562" />
      <path
        d="M31 17L17 31"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 17L31 31"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
