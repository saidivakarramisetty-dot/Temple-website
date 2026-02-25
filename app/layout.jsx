// app/layout.js

import "./globals.css";
import Script from "next/script";

// 1. It MUST be 'export default'
// 2. It MUST receive { children } as a prop
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Razorpay Script goes here */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="beforeInteractive"
        />
      </head>
      <body>
        {/* 3. You MUST render children here */}
        {children}
      </body>
    </html>
  );
}