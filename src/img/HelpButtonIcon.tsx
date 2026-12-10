import type { ComponentProps } from "preact";

export default function HelpButtonIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" {...props}>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm.25 14.4a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm1.62-5.6c0 .7-.5 1-1.3 1h-.3v.8h-.95v-.9c.5-.1 1-.3 1.3-.7.3-.4.4-.8.4-1.3 0-.9-.6-1.4-1.4-1.4-.7 0-1.3.3-1.6.8l-.9-.5c.4-.8 1.2-1.3 2.6-1.3 1.4 0 2.5.9 2.5 2.3Z" />
    </svg>
  )
}