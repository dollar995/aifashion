import type { ReactNode } from "react";

export function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div dir="rtl" className="aifa-auth-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap');
        .aifa-auth-page{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:2rem;font-family:Tajawal,sans-serif;background:linear-gradient(135deg,#070707 0%,#141414 50%,#070707 100%)}
        .aifa-auth-card{width:100%;max-width:460px;background:rgba(20,20,20,.92);border:1px solid rgba(212,165,116,.3);border-radius:24px;padding:2.5rem 2rem;box-shadow:0 22px 60px rgba(0,0,0,.5)}
        .aifa-auth-card .brand{text-align:center;margin-bottom:1.5rem}
        .aifa-auth-card .brand a{color:#d4a574;text-decoration:none;font-weight:800;font-size:1.1rem}
        .aifa-auth-card h1{color:#faf9f6;font-size:1.6rem;text-align:center;margin-bottom:.4rem;font-weight:800}
        .aifa-auth-card .subtitle{color:#94a3b8;text-align:center;font-size:.95rem;margin-bottom:1.8rem}
        .aifa-form label{display:block;color:#cbd5e1;font-size:.85rem;font-weight:600;margin-bottom:.4rem;margin-top:.9rem}
        .aifa-form input{width:100%;padding:.85rem 1rem;border:1px solid rgba(212,165,116,.25);background:rgba(7,7,7,.6);color:#faf9f6;border-radius:12px;font-family:Tajawal,sans-serif;font-size:1rem;transition:border-color .2s}
        .aifa-form input:focus{outline:none;border-color:#d4a574;box-shadow:0 0 0 3px rgba(212,165,116,.15)}
        .aifa-form input::placeholder{color:#64748b}
        .btn-primary{width:100%;margin-top:1.4rem;padding:.95rem;background:linear-gradient(135deg,#d4a574,#b08d5f);color:#070707;border:none;border-radius:12px;font-weight:800;font-size:1rem;cursor:pointer;font-family:Tajawal,sans-serif;transition:transform .15s}
        .btn-primary:hover{transform:translateY(-1px)}
        .btn-primary:disabled{opacity:.6;cursor:not-allowed}
        .divider{display:flex;align-items:center;gap:1rem;margin:1.4rem 0;color:#64748b;font-size:.85rem}
        .divider::before,.divider::after{content:'';flex:1;height:1px;background:rgba(212,165,116,.2)}
        .btn-google{width:100%;display:flex;align-items:center;justify-content:center;gap:.6rem;padding:.85rem;background:#faf9f6;color:#070707;border:none;border-radius:12px;font-weight:700;cursor:pointer;font-family:Tajawal,sans-serif;font-size:.95rem}
        .btn-google:hover{background:#fff}
        .auth-footer{text-align:center;color:#94a3b8;font-size:.9rem;margin-top:1.5rem}
        .auth-footer a{color:#d4a574;text-decoration:none;font-weight:700}
        @media (max-width:480px){.aifa-auth-card{padding:2rem 1.3rem}}
      `}</style>
      <div className="aifa-auth-card">
        <div className="brand"><a href="/site/index.html">أكاديمية AI Fashion</a></div>
        <h1>{title}</h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}
