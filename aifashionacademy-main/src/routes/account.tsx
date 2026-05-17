import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Progress { lesson_id: string; module_id: string | null; completed: boolean; points: number; }
interface Certificate { id: string; title: string; certificate_code: string; issued_at: string; certificate_type: string; }
interface Profile { full_name: string | null; email: string | null; avatar_url: string | null; }

export const Route = createFileRoute("/account")({
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) throw redirect({ to: "/login", search: { redirect: "/account" } });
  },
  component: AccountPage,
});

function AccountPage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [progress, setProgress] = useState<Progress[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const [p, pr, cr] = await Promise.all([
        supabase.from("profiles").select("full_name,email,avatar_url").eq("id", user.id).maybeSingle(),
        supabase.from("lesson_progress").select("lesson_id,module_id,completed,points").eq("user_id", user.id),
        supabase.from("certificates").select("id,title,certificate_code,issued_at,certificate_type").eq("user_id", user.id).order("issued_at", { ascending: false }),
      ]);
      setProfile(p.data as Profile | null);
      setProgress((pr.data || []) as Progress[]);
      setCertificates((cr.data || []) as Certificate[]);
      setLoading(false);
    })();
  }, []);

  const totalLessons = 177;
  const completed = progress.filter(p => p.completed).length;
  const points = progress.reduce((s, p) => s + (p.points || 0), 0);
  const percent = Math.round((completed / totalLessons) * 100);

  const signOut = async () => {
    await supabase.auth.signOut();
    toast.success("تم تسجيل الخروج");
    navigate({ to: "/login" });
  };

  return (
    <div dir="rtl" className="aifa-account">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap');
        .aifa-account{min-height:100vh;background:linear-gradient(135deg,#070707 0%,#141414 50%,#070707 100%);font-family:Tajawal,sans-serif;color:#faf9f6;padding:2rem 1rem}
        .aifa-account .container{max-width:1100px;margin:0 auto}
        .aifa-account .topbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:2rem;flex-wrap:wrap;gap:1rem}
        .aifa-account .brand a{color:#d4a574;font-weight:800;font-size:1.2rem;text-decoration:none}
        .aifa-account .actions a,.aifa-account .actions button{margin-inline-start:.5rem;padding:.6rem 1.1rem;border-radius:10px;text-decoration:none;font-weight:700;font-family:Tajawal,sans-serif;font-size:.9rem;cursor:pointer;border:1px solid rgba(212,165,116,.35);background:transparent;color:#d4a574}
        .aifa-account .actions .primary{background:linear-gradient(135deg,#d4a574,#b08d5f);color:#070707;border-color:transparent}
        .aifa-account h1{font-size:2rem;font-weight:800;color:#faf9f6;margin-bottom:.4rem}
        .aifa-account .hello{color:#94a3b8;margin-bottom:2rem}
        .aifa-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem;margin-bottom:2rem}
        .aifa-card{background:rgba(20,20,20,.85);border:1px solid rgba(212,165,116,.25);border-radius:18px;padding:1.5rem}
        .aifa-card .label{color:#94a3b8;font-size:.85rem;margin-bottom:.5rem}
        .aifa-card .value{color:#d4a574;font-size:2rem;font-weight:800}
        .aifa-bar{height:10px;background:rgba(212,165,116,.15);border-radius:99px;overflow:hidden;margin-top:.75rem}
        .aifa-bar > div{height:100%;background:linear-gradient(90deg,#d4a574,#f1c66b);transition:width .5s}
        .aifa-section{background:rgba(20,20,20,.7);border:1px solid rgba(212,165,116,.2);border-radius:18px;padding:1.5rem;margin-bottom:1.5rem}
        .aifa-section h2{color:#d4a574;font-size:1.3rem;font-weight:800;margin-bottom:1rem}
        .aifa-cert{display:flex;justify-content:space-between;align-items:center;padding:1rem;border:1px solid rgba(212,165,116,.2);border-radius:12px;margin-bottom:.6rem;flex-wrap:wrap;gap:.5rem}
        .aifa-cert .ttl{color:#faf9f6;font-weight:700}
        .aifa-cert .meta{color:#94a3b8;font-size:.85rem}
        .aifa-cert button{padding:.5rem 1rem;border-radius:8px;background:linear-gradient(135deg,#d4a574,#b08d5f);color:#070707;border:none;font-weight:700;cursor:pointer;font-family:Tajawal,sans-serif}
        .aifa-empty{color:#64748b;text-align:center;padding:2rem 1rem}
        @media (max-width:768px){.aifa-account{padding:1rem .8rem} .aifa-account h1{font-size:1.5rem}}
      `}</style>
      <div className="container">
        <div className="topbar">
          <div className="brand"><a href="/site/index.html">أكاديمية AI Fashion</a></div>
          <div className="actions">
            <a href="/site/dashboard.html">لوحة الدورة</a>
            <a className="primary" href="/site/modules/module-1.html">ابدأ التعلم</a>
            <button onClick={signOut}>تسجيل الخروج</button>
          </div>
        </div>

        <h1>مرحباً، {profile?.full_name || profile?.email || "طالب"} 👋</h1>
        <p className="hello">هذي لوحة حسابك الشخصية — تتبّع تقدمك واستلم شهاداتك</p>

        <div className="aifa-grid">
          <div className="aifa-card">
            <div className="label">الدروس المكتملة</div>
            <div className="value">{loading ? "…" : `${completed} / ${totalLessons}`}</div>
            <div className="aifa-bar"><div style={{ width: `${percent}%` }} /></div>
          </div>
          <div className="aifa-card">
            <div className="label">نقاط الإنجاز</div>
            <div className="value">{loading ? "…" : points}</div>
          </div>
          <div className="aifa-card">
            <div className="label">شهاداتك</div>
            <div className="value">{loading ? "…" : certificates.length}</div>
          </div>
          <div className="aifa-card">
            <div className="label">التقدم الكلي</div>
            <div className="value">{loading ? "…" : `${percent}%`}</div>
          </div>
        </div>

        <div className="aifa-section">
          <h2>🏆 شهاداتك</h2>
          {certificates.length === 0 ? (
            <div className="aifa-empty">لم تحصل على أي شهادة بعد. أكمل وحدة كاملة لاستلام شهادتك الأولى!</div>
          ) : certificates.map(c => (
            <div className="aifa-cert" key={c.id}>
              <div>
                <div className="ttl">{c.title}</div>
                <div className="meta">رقم: {c.certificate_code} · {new Date(c.issued_at).toLocaleDateString("ar")}</div>
              </div>
              <button onClick={() => window.open(`/certificate?code=${c.certificate_code}`, "_blank")}>عرض / تنزيل</button>
            </div>
          ))}
        </div>

        <div className="aifa-section">
          <h2>📚 آخر تقدم</h2>
          {progress.length === 0 ? (
            <div className="aifa-empty">لم تبدأ أي درس بعد. <a href="/site/modules/module-1.html" style={{ color: "#d4a574", fontWeight: 700 }}>ابدأ من هنا</a></div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(120px,1fr))", gap: ".5rem" }}>
              {progress.filter(p => p.completed).slice(0, 24).map(p => (
                <a key={p.lesson_id} href={`/site/lessons/lesson-${p.lesson_id}.html`} style={{ padding: ".5rem", background: "rgba(212,165,116,.1)", border: "1px solid rgba(212,165,116,.3)", borderRadius: "8px", textAlign: "center", color: "#d4a574", textDecoration: "none", fontSize: ".85rem", fontWeight: 700 }}>✓ {p.lesson_id}</a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
