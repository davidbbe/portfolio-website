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
            background: "#16181D",
            color: "#F0F1EC",
            border: "1px solid rgba(240, 241, 236, 0.12)",
            borderRadius: "999px",
            fontSize: "14px",
          },
        }}
      />
    </SmoothScrollProvider>
  );
}
