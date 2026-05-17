import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ "http-equiv": "refresh", content: "0; url=/site/index.html" }],
  }),
  component: HomeRedirect,
});

function HomeRedirect() {
  useEffect(() => {
    window.location.replace("/site/index.html");
  }, []);
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#070707", color: "#d4a574", fontFamily: "Tajawal,sans-serif" }}>
      جاري التحويل…
    </div>
  );
}
