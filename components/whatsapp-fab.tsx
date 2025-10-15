"use client"

export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/0000000000"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-(--brand-green) text-white shadow-lg"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20 3.9A10 10 0 1 0 3.5 20.6L2 22l1.5-.2l2.1-.3a10 10 0 0 0 14.5-17.6zm-7.9 15.8a8.1 8.1 0 0 1-4.1-1.1l-.3-.2l-2.7.4l.6-2.6l-.2-.3a8.2 8.2 0 1 1 6.7 3.8zm4.4-5.9c-.2-.1-1.3-.7-1.5-.8c-.2-.1-.4-.1-.5.1c-.2.2-.6.8-.7 1c-.1.2-.3.2-.5.1c-.2-.1-1.1-.4-2.1-1.4c-.8-.8-1.4-1.8-1.6-2.1c-.1-.2 0-.4.1-.5c.1-.1.2-.3.3-.4c.1-.1.1-.2.2-.4c.1-.1.1-.2 0-.4c0-.1-.5-1.2-.7-1.6c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.8.4c-.3.3-1 1-1 2.4c0 1.4 1 2.7 1.2 2.9c.1.2 2 3.1 4.8 4.3c.7.3 1.2.5 1.6.6c.7.2 1.3.2 1.8.1c.6-.1 1.3-.6 1.5-1.2c.2-.6.2-1.1.2-1.2c0-.1-.1-.2-.3-.3"
        />
      </svg>
    </a>
  )
}
