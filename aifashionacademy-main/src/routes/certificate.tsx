import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface Cert { title: string; recipient_name: string; certificate_code: string; issued_at: string; }

export const Route = createFileRoute("/certificate")({
  validateSearch: (s: Record<string, unknown>) => ({ code: typeof s.code === "string" ? s.code : "" }),
  component: CertificatePage,
});

function CertificatePage() {
  const { code } = Route.useSearch();
  const [cert, setCert] = useState<Cert | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!code) { setNotFound(true); return; }
    supabase.from("certificates").select("title,recipient_name,certificate_code,issued_at").eq("certificate_code", code).maybeSingle()
      .then(r => { if (r.data) setCert(r.data as Cert); else setNotFound(true); });
  }, [code]);

  if (notFound) return <div style={{ padding: 40, textAlign: "center", fontFamily: "Tajawal,sans-serif" }} dir="rtl">شهادة غير موجودة</div>;
  if (!cert) return <div style={{ padding: 40, textAlign: "center", fontFamily: "Tajawal,sans-serif" }} dir="rtl">جاري التحميل…</div>;

  return (
    <div dir="rtl" style={{ minHeight: "100vh", background: "#070707", padding: "2rem 1rem", fontFamily: "Tajawal,sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap'); @media print { .no-print { display:none } body { background: white } }`}</style>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div className="no-print" style={{ textAlign: "center", marginBottom: "1rem" }}>
          <button onClick={() => window.print()} style={{ padding: ".7rem 1.5rem", background: "linear-gradient(135deg,#d4a574,#b08d5f)", color: "#070707", border: "none", borderRadius: 10, fontWeight: 800, cursor: "pointer", fontFamily: "Tajawal,sans-serif" }}>🖨️ طباعة / حفظ PDF</button>
        </div>
        <div style={{ background: "linear-gradient(135deg,#faf9f6,#e8d5c4)", border: "12px double #b08d5f", borderRadius: 24, padding: "4rem 3rem", textAlign: "center", color: "#070707", boxShadow: "0 22px 60px rgba(0,0,0,.5)" }}>
          <div style={{ fontSize: "1rem", letterSpacing: "0.3em", color: "#8f1d1f", marginBottom: "1rem", fontWeight: 700 }}>شهادة إتمام</div>
          <div style={{ fontSize: "1.5rem", color: "#b08d5f", marginBottom: "2rem", fontWeight: 700 }}>أكاديمية AI Fashion</div>
          <div style={{ fontSize: "1rem", color: "#64748b", marginBottom: "1rem" }}>تُمنح هذه الشهادة بفخر إلى</div>
          <div style={{ fontSize: "2.5rem", fontWeight: 900, color: "#070707", marginBottom: "2rem", borderBottom: "2px solid #b08d5f", display: "inline-block", padding: "0 2rem .5rem" }}>{cert.recipient_name}</div>
          <div style={{ fontSize: "1.2rem", color: "#070707", marginBottom: "3rem", fontWeight: 600 }}>تقديراً لإتمامها/إتمامه <strong>{cert.title}</strong></div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: "3rem", flexWrap: "wrap", gap: "1rem" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: ".85rem", color: "#64748b" }}>تاريخ الإصدار</div>
              <div style={{ fontWeight: 700 }}>{new Date(cert.issued_at).toLocaleDateString("ar")}</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: ".85rem", color: "#64748b" }}>رقم الشهادة</div>
              <div style={{ fontWeight: 700, fontFamily: "monospace" }}>{cert.certificate_code}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
