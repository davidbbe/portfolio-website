"use client";

import { Toaster } from "react-hot-toast";
import SmoothScrollProvider from "./smooth-scroll-provider";

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScrollProvider>
      {children}
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "#0B0E13",
            color: "#E6E9ED",
            border: "1px solid rgba(230, 233, 237, 0.16)",
            borderRadius: "999px",
            fontSize: "14px",
          },
        }}
      />
    </SmoothScrollProvider>
  );
}
