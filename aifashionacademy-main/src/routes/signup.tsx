import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/signup")({
  component: SignupRedirect,
});

function SignupRedirect() {
  useEffect(() => {
    // No free signup — must pay first
    window.location.href = "/site/payment.html";
  }, []);

  return (
    <div dir="rtl" style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#070707,#141414)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Tajawal, sans-serif",
      color: "#d4a574",
      fontSize: "1.2rem",
      fontWeight: 700
    }}>
      جاري التحويل لصفحة الدفع...
    </div>
  );
}
