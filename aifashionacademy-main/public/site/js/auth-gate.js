/* ═══════════════════════════════════════════════════════════════
   AI Fashion Academy — Auth Gate v2
   ✅ Login only (no free signup)
   ✅ Paid access check via user_roles (student role)
   ✅ Protected pages/folders
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var SUPABASE_URL = 'https://trbtkuggjnqellynptfy.supabase.co';
  var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRyYnRrdWdnam5xZWxseW5wdGZ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5NzQ1NzksImV4cCI6MjA5NDU1MDU3OX0.9BRvw8O1V-LujP0awHXDk2jrAAd7DbbygqVOA8P0R94';
  var PAYMENT_URL = '/site/payment.html';

  // Pages that require login + payment
  var PROTECTED_PAGES = [
    'prompt-library.html', 'worksheets.html', 'dashboard.html', 'downloads.html'
  ];
  var PROTECTED_FOLDERS = ['/site/lessons/', '/site/modules/'];

  function isProtectedPath(pathname) {
    if (PROTECTED_FOLDERS.some(function (f) { return pathname.indexOf(f) === 0; })) return true;
    var file = pathname.split('/').pop();
    return PROTECTED_PAGES.indexOf(file) !== -1;
  }

  function loadSupabase(cb) {
    if (window.supabase && window.supabase.createClient) {
      cb(window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: true, storageKey: 'sb-trbtkuggjnqellynptfy-auth-token' }
      }));
      return;
    }
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    s.onload = function () {
      cb(window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: true, storageKey: 'sb-trbtkuggjnqellynptfy-auth-token' }
      }));
    };
    document.head.appendChild(s);
  }

  /* ── Lock screen: not logged in ── */
  function showLoginScreen() {
    document.documentElement.style.visibility = 'hidden';
    var o = document.createElement('div');
    o.setAttribute('dir', 'rtl');
    o.innerHTML =
      '<style>' +
      '#aifa-lock{position:fixed;inset:0;background:linear-gradient(135deg,#070707,#141414);z-index:999999;display:flex;align-items:center;justify-content:center;font-family:Tajawal,sans-serif}' +
      '#aifa-card{background:rgba(20,20,20,.9);border:1px solid rgba(212,165,116,.35);border-radius:24px;padding:3rem 2.5rem;max-width:440px;width:90%;text-align:center;box-shadow:0 22px 60px rgba(0,0,0,.5)}' +
      '#aifa-card .ico{font-size:3rem;margin-bottom:1rem}' +
      '#aifa-card h2{color:#d4a574;font-size:1.5rem;margin-bottom:.75rem;font-weight:700}' +
      '#aifa-card p{color:#cbd5e1;font-size:1rem;line-height:1.7;margin-bottom:1.5rem}' +
      '.btn-g{display:inline-block;background:linear-gradient(135deg,#d4a574,#b08d5f);color:#070707;padding:.9rem 2rem;border-radius:12px;font-weight:700;text-decoration:none;margin:.3rem}' +
      '.btn-s{display:inline-block;border:1px solid rgba(212,165,116,.4);color:#d4a574;padding:.9rem 2rem;border-radius:12px;font-weight:600;text-decoration:none;margin:.3rem}' +
      '</style>' +
      '<div id="aifa-card">' +
      '<div class="ico">🔒</div>' +
      '<h2>محتوى للأعضاء فقط</h2>' +
      '<p>سجّل دخولك للوصول إلى الدروس والموارد الحصرية.</p>' +
      '<a class="btn-g" href="/login?redirect=' + encodeURIComponent(location.pathname + location.search) + '">تسجيل الدخول</a>' +
      '<a class="btn-s" href="/site/index.html">الرئيسية</a>' +
      '</div>';
    o.id = 'aifa-lock';
    document.body.appendChild(o);
    o.style.visibility = 'visible';
  }

  /* ── Payment screen: logged in but not paid ── */
  function showPaymentScreen() {
    document.documentElement.style.visibility = 'hidden';
    var o = document.createElement('div');
    o.setAttribute('dir', 'rtl');
    o.innerHTML =
      '<style>' +
      '#aifa-pay{position:fixed;inset:0;background:linear-gradient(135deg,#070707,#141414);z-index:999999;display:flex;align-items:center;justify-content:center;font-family:Tajawal,sans-serif}' +
      '#aifa-pay-card{background:rgba(20,20,20,.9);border:1px solid rgba(212,165,116,.35);border-radius:24px;padding:3rem 2.5rem;max-width:440px;width:90%;text-align:center;box-shadow:0 22px 60px rgba(0,0,0,.5)}' +
      '#aifa-pay-card .ico{font-size:3rem;margin-bottom:1rem}' +
      '#aifa-pay-card h2{color:#d4a574;font-size:1.5rem;margin-bottom:.75rem;font-weight:700}' +
      '#aifa-pay-card p{color:#cbd5e1;font-size:1rem;line-height:1.7;margin-bottom:1.5rem}' +
      '.btn-pay{display:inline-block;background:linear-gradient(135deg,#d4a574,#b08d5f);color:#070707;padding:.9rem 2rem;border-radius:12px;font-weight:700;text-decoration:none;margin:.3rem;font-size:1.05rem}' +
      '.btn-out{display:inline-block;border:1px solid rgba(255,255,255,.15);color:#94a3b8;padding:.75rem 1.5rem;border-radius:12px;font-weight:600;text-decoration:none;margin:.3rem;font-size:.9rem;cursor:pointer;background:transparent;font-family:Tajawal,sans-serif}' +
      '</style>' +
      '<div id="aifa-pay-card">' +
      '<div class="ico">💳</div>' +
      '<h2>يجب إتمام الدفع للوصول</h2>' +
      '<p>حسابك مسجّل، لكن لم يتم تفعيل الوصول بعد.<br/>أتمّ عملية الشراء للوصول الفوري لجميع الدروس.</p>' +
      '<a class="btn-pay" href="' + PAYMENT_URL + '">اشترِ الدورة الآن</a>' +
      '<br/>' +
      '<button class="btn-out" id="aifa-signout-btn">تسجيل الخروج</button>' +
      '</div>';
    o.id = 'aifa-pay';
    document.body.appendChild(o);
    o.style.visibility = 'visible';
    document.getElementById('aifa-signout-btn').addEventListener('click', function () {
      loadSupabase(function (client) {
        client.auth.signOut().then(function () { location.href = '/site/index.html'; });
      });
    });
  }

  function injectUserChrome(client, user) {
    var loginLinks = document.querySelectorAll('a[href$="login.html"], a[href="/login"]');
    loginLinks.forEach(function (a) {
      a.setAttribute('href', '/account');
      a.textContent = 'حسابي';
    });
    var navLists = document.querySelectorAll('.nav-list, .mobile-nav-list');
    navLists.forEach(function (ul) {
      if (ul.querySelector('[data-aifa-logout]')) return;
      var li = document.createElement('li');
      li.innerHTML = '<a href="#" data-aifa-logout style="cursor:pointer">تسجيل الخروج</a>';
      ul.appendChild(li);
    });
    document.querySelectorAll('[data-aifa-logout]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        client.auth.signOut().then(function () { location.href = '/site/index.html'; });
      });
    });
  }

  // Progress sync helpers
  window.AIFA = window.AIFA || {};
  window.AIFA.cloud = {
    client: null, user: null, ready: false, onReady: [],
    onReadyCb: function (cb) { if (this.ready) cb(this); else this.onReady.push(cb); },
    saveLessonProgress: function (lessonId, moduleId, completed, percent) {
      if (!this.user || !this.client) return Promise.resolve();
      var payload = { user_id: this.user.id, lesson_id: lessonId, module_id: moduleId || null, completed: !!completed, progress_percent: percent || (completed ? 100 : 0), points: completed ? 10 : 0, completed_at: completed ? new Date().toISOString() : null };
      return this.client.from('lesson_progress').upsert(payload, { onConflict: 'user_id,lesson_id' });
    },
    listProgress: function () {
      if (!this.user || !this.client) return Promise.resolve({ data: [] });
      return this.client.from('lesson_progress').select('*').eq('user_id', this.user.id);
    }
  };

  function init() {
    loadSupabase(function (client) {
      window.AIFA.cloud.client = client;

      client.auth.getSession().then(function (res) {
        var session = res.data.session;
        var isProtected = isProtectedPath(location.pathname);

        // Not logged in + protected page → login screen
        if (isProtected && !session) {
          showLoginScreen();
          return;
        }

        // Not logged in + public page → show normally
        if (!session) {
          document.documentElement.style.visibility = '';
          return;
        }

        // Logged in → check if has paid (student or admin role)
        if (isProtected) {
          client.from('user_roles')
            .select('role')
            .eq('user_id', session.user.id)
            .then(function (result) {
              var roles = (result.data || []).map(function (r) { return r.role; });
              var hasPaid = roles.indexOf('student') !== -1 || roles.indexOf('admin') !== -1 || roles.indexOf('instructor') !== -1;

              if (!hasPaid) {
                showPaymentScreen();
                return;
              }

              // Has access ✅
              window.AIFA.cloud.user = session.user;
              window.AIFA.cloud.ready = true;
              injectUserChrome(client, session.user);
              document.documentElement.style.visibility = '';
              (window.AIFA.cloud.onReady || []).forEach(function (cb) { try { cb(window.AIFA.cloud); } catch (e) {} });
            });
        } else {
          // Public page, logged in user
          window.AIFA.cloud.user = session.user;
          window.AIFA.cloud.ready = true;
          injectUserChrome(client, session.user);
          document.documentElement.style.visibility = '';
          (window.AIFA.cloud.onReady || []).forEach(function (cb) { try { cb(window.AIFA.cloud); } catch (e) {} });
        }
      });

      client.auth.onAuthStateChange(function (_e, session) {
        window.AIFA.cloud.user = session ? session.user : null;
      });
    });
  }

  if (isProtectedPath(location.pathname)) {
    document.documentElement.style.visibility = 'hidden';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
