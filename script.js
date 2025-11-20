// script.js — Interações completas para Código Sagrado 33
// Recursos: menu mobile, scroll suave, accordion FAQ (acessível), reveal on scroll,
// pré-carregamento da capa local, e fallback de checkout (modal).

document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     PATHS DE IMAGENS (LOCAL)
     Ajuste se renomear os arquivos no servidor
  ========================== */
  const ORIGINAL_COVER_URL = '/mnt/data/A_book_cover_titled_"Código_Sagrado_33"_is_depicte.png';
  const SAFE_COVER_URL     = '/mnt/data/capa.png'; // cópia renomeada (recomendada)

  /* =========================
     UTIL: checa se uma imagem existe (fetch HEAD)
     Nota: em alguns ambientes locais isso pode retornar 200 mesmo sem servidor; ajuste se necessário.
  ========================== */
  async function imageExists(url) {
    try {
      const resp = await fetch(url, { method: "HEAD" });
      return resp.ok;
    } catch (e) {
      return false;
    }
  }

  /* =========================
     PREFETCH / APLICAR CAPA
     Tenta usar o caminho original, senão fallback para o safe path.
  ========================== */
 

  /* =========================
     MENU MOBILE
  ========================== */
  const mobileToggle = document.getElementById("mobileToggle");
  const nav = document.querySelector(".nav");
  if (mobileToggle && nav) {
    mobileToggle.addEventListener("click", () => {
      // toggle aria-expanded for accessibility
      const expanded = mobileToggle.getAttribute("aria-expanded") === "true";
      mobileToggle.setAttribute("aria-expanded", (!expanded).toString());
      // Apply visual toggle
      if (getComputedStyle(nav).display === "none" || nav.style.display === "") {
        nav.style.display = "flex";
        nav.style.flexDirection = "column";
        nav.style.gap = "12px";
        nav.style.background = "var(--glass)";
        nav.style.padding = "12px";
        nav.style.borderRadius = "10px";
        nav.style.position = "absolute";
        nav.style.right = "18px";
        nav.style.top = "64px";
        nav.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
      } else {
        nav.style.display = "none";
      }
    });

    // Fecha o menu ao redimensionar para desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) {
        nav.style.display = "flex";
        nav.style.flexDirection = "";
        nav.style.padding = "";
        nav.style.position = "";
        nav.style.right = "";
        nav.style.top = "";
        nav.style.boxShadow = "";
      } else {
        nav.style.display = "none";
      }
    });
  }


  /* =========================
     SCROLL SUAVE (para links internos)
  ========================== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        // se mobile, fecha o menu
        if (window.innerWidth < 700 && nav) nav.style.display = "none";
      }
    });
  });


  /* =========================
     ACCORDION (FAQ) — acessível e animado
  ========================== */
  (function setupFAQ(){
    const items = document.querySelectorAll(".accordion-item");
    if(!items || items.length === 0) return;

    items.forEach(btn => {
      const panel = btn.nextElementSibling;
      if(!panel || !panel.classList.contains('panel')) return;

      // Inicializa
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('role', 'button');
      btn.setAttribute('tabindex', '0');
      panel.classList.remove('open');
      panel.style.maxHeight = '0px';

      btn.addEventListener('click', () => togglePanel(btn, panel, items));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });
    });

    function togglePanel(btn, panel, allBtns) {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      // Fecha todos antes
      allBtns.forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        const p = b.nextElementSibling;
        if (p && p.classList.contains('panel')) {
          p.classList.remove('open');
          p.style.maxHeight = '0px';
        }
      });

      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        panel.classList.add('open');
        // define maxHeight baseado no conteúdo
        panel.style.maxHeight = (panel.scrollHeight + 30) + 'px';
        // foco para leitura (a11y)
        panel.setAttribute('tabindex','-1');
        panel.focus({preventScroll:true});
      }
    }
  })();


  /* =========================
     REVEAL ON SCROLL (fade-in)
  ========================== */
  const revealElements = document.querySelectorAll(".fade-in");
  const reveal = () => {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) el.classList.add("show");
    });
  };
  // roda no load e no scroll
  reveal();
  window.addEventListener("scroll", reveal);
  window.addEventListener("resize", reveal);


  /* =========================
     BOTÕES DE COMPRA — fallback/modal
     - Se você tiver um link de checkout substitua '#' pelo link real no HTML
     - O script mostra um modal simples se o link for '#'
  ========================== */
  function createModal() {
    // evita múltiplos modais
    if (document.getElementById('cs33-modal')) return null;

    const modal = document.createElement('div');
    modal.id = 'cs33-modal';
    modal.style.position = 'fixed';
    modal.style.left = '0';
    modal.style.top = '0';
    modal.style.width = '100%';
    modal.style.height = '100%';
    modal.style.background = 'rgba(0,0,0,0.6)';
    modal.style.display = 'flex';
    modal.style.alignItems = 'center';
    modal.style.justifyContent = 'center';
    modal.style.zIndex = '2000';

    const panel = document.createElement('div');
    panel.style.background = 'white';
    panel.style.padding = '22px';
    panel.style.borderRadius = '12px';
    panel.style.maxWidth = '480px';
    panel.style.width = '92%';
    panel.style.boxShadow = '0 18px 60px rgba(0,0,0,0.18)';
    panel.innerHTML = `
      <h3 style="margin:0 0 10px 0; font-family: 'Merriweather', serif;">Atenção</h3>
      <p style="color:#444; margin:0 0 18px 0;">O link de pagamento ainda não está configurado. Quer que eu insira seu checkout agora?</p>
      <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:8px;">
        <button id="cs33-modal-close" style="padding:10px 14px;border-radius:10px;border:0;background:#eee;cursor:pointer;">Fechar</button>
        <button id="cs33-modal-ok" style="padding:10px 14px;border-radius:10px;border:0;background:linear-gradient(90deg,var(--accent),var(--accent-dark));color:#fff;cursor:pointer;">Me ajuda</button>
      </div>
    `;
    modal.appendChild(panel);
    document.body.appendChild(modal);

    // Events
    document.getElementById('cs33-modal-close').addEventListener('click', () => modal.remove());
    document.getElementById('cs33-modal-ok').addEventListener('click', () => {
      modal.remove();
      // scroll para contato/checkout — você pode trocar o comportamento
      window.location.href = '#compra';
      // (opção alternativa: abrir um form de checkout em modal)
    });

    return modal;
  }

  // Handler para botões de compra
  const buyButtons = document.querySelectorAll('#buyNow, #purchaseBtn, a.btn.primary[href="#"]');
  buyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const href = btn.getAttribute('href') || btn.dataset.href;
      // se já apontar para um checkout real (não '#'), segue normalmente
      if (href && href !== '#' && href.startsWith('http')) {
        // deixa o link seguir
        return;
      }
      // otherwise prevent default and show modal
      e.preventDefault();
      createModal();
    });
  });


  /* =========================
     SMALL HELPERS: keyboard accessibility for close (Escape)
  ========================== */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const m = document.getElementById('cs33-modal');
      if (m) m.remove();
    }
  });


  /* =========================
     LOG (opcional) — para debug no console
  ========================== */
  // console.info('script.js carregado — interações iniciais prontas.');

});
