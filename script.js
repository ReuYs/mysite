/* ==========================================================================
   田所ボディワークス script.js
   ハンバーガーメニュー / スクロールアニメーション / がんばり度メーター / フォーム
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- 現在ページのナビリンクをハイライト ---- */
  const currentPage = document.body.dataset.page;
  if (currentPage) {
    document.querySelectorAll('.nav__list a[data-page]').forEach(link => {
      if (link.dataset.page === currentPage) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  /* ---- ハンバーガーメニュー ---- */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
      hamburger.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
    });

    // ナビリンクをタップしたら閉じる
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'メニューを開く');
      });
    });
  }

  /* ---- スクロールで要素をふわっと表示 ---- */
  const revealTargets = document.querySelectorAll(
    '.philosophy__card, .card, .strength__item, .voice__card, .faq__item, .form'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---- がんばり度メーター(ヒーローのシグネチャー演出) ---- */
  const meterFill = document.getElementById('meterFill');
  const meterValue = document.getElementById('meterValue');

  if (meterFill && meterValue) {
    // 常に120%までがんばる、という小ネタ
    const target = 120;
    let current = 0;
    meterFill.style.width = '100%'; // トラック自体は100%表示で「はみ出るがんばり」を演出
    const duration = 1600;
    const start = performance.now();

    function animate(time) {
      const progress = Math.min((time - start) / duration, 1);
      current = Math.round(progress * target);
      meterValue.textContent = current + '%';
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }
    requestAnimationFrame(animate);
  }

  /* ---- お問い合わせフォーム(簡易バリデーション) ---- */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (form && formNote) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        formNote.textContent = '未入力の必須項目があります。ご確認のうえ、もう一度がんばってください。';
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formNote.textContent = 'メールアドレスの形式をご確認ください。';
        return;
      }

      formNote.textContent = 'お問い合わせありがとうございます。担当より折り返しご連絡いたします。';
      form.reset();
    });
  }

  /* ---- ヘッダーの背景を微調整(スクロール量に応じて) ---- */
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 10
        ? '0 4px 20px rgba(0,0,0,0.35)'
        : 'none';
    }, { passive: true });
  }
});
