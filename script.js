// ====== Main script (cleaned & safe) ======
document.addEventListener("DOMContentLoaded", () => {

  /* ===== MENU TOGGLE ===== */
  const menuToggleBtn = document.getElementById("menu-toggle");
  const navbar = document.querySelector(".navbar");
  const body = document.body;

  if (menuToggleBtn && navbar) {
    menuToggleBtn.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("active");
      // Toggle icon
      menuToggleBtn.innerHTML = isOpen
        ? '<i class="bi bi-x-lg"></i>'
        : '<i class="bi bi-grid"></i>';

      // accessibility
      menuToggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");

      // prevent body scroll when menu open
      if (isOpen) {
        body.classList.add("no-scroll");
      } else {
        body.classList.remove("no-scroll");
      }
    });
  }

  // Close mobile menu when a nav link is clicked
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      if (navbar.classList.contains("active")) {
        navbar.classList.remove("active");
        menuToggleBtn.innerHTML = '<i class="bi bi-grid"></i>';
        menuToggleBtn.setAttribute("aria-expanded", "false");
        body.classList.remove("no-scroll");
      }
    });
  });

  /* ===== NAVBAR UNDERLINE EFFECT ===== */
  const navLinks = document.querySelectorAll(".nav-links li a");
  if (navLinks && navLinks.length) {
    let underline = document.querySelector(".nav-underline");
    if (!underline) {
      underline = document.createElement("div");
      underline.classList.add("nav-underline");
      const parent = document.querySelector(".nav-links");
      if (parent) parent.appendChild(underline);
    }

    navLinks.forEach(link => {
      link.addEventListener("mouseenter", (e) => {
        const { left, width } = e.target.getBoundingClientRect();
        const navRect = e.target.parentElement.parentElement.getBoundingClientRect();
        underline.style.width = `${width}px`;
        underline.style.left = `${left - navRect.left}px`;
      });
      link.addEventListener("mouseleave", () => {
        underline.style.width = "0";
      });
    });
  }

  /* ===== WAVY BACKGROUND ===== */
  const waveCanvas = document.getElementById("waveCanvas");
  if (waveCanvas) {
    const waveCtx = waveCanvas.getContext("2d");
    function resizeWave() {
      waveCanvas.width = window.innerWidth;
      waveCanvas.height = 300;
    }
    resizeWave();
    window.addEventListener("resize", resizeWave);

    let waveStep = 0;
    function drawWave() {
      waveCtx.clearRect(0, 0, waveCanvas.width, waveCanvas.height);
      waveStep += 0.02;

      for (let i = 0; i < 3; i++) {
        waveCtx.beginPath();
        waveCtx.moveTo(0, waveCanvas.height / 2);
        for (let x = 0; x < waveCanvas.width; x++) {
          let y = Math.sin(x * 0.01 + waveStep + i) * 20 + waveCanvas.height / 2 + i * 20;
          waveCtx.lineTo(x, y);
        }
        const gradient = waveCtx.createLinearGradient(0, 0, waveCanvas.width, 0);
        gradient.addColorStop(0, "rgba(162, 89, 255, 0.2)");
        gradient.addColorStop(1, "rgba(255, 0, 200, 0.2)");
        waveCtx.strokeStyle = gradient;
        waveCtx.lineWidth = 1.5;
        waveCtx.stroke();
      }
      requestAnimationFrame(drawWave);
    }
    drawWave();
  }

  /* ===== Scroll Reveal Animation ===== */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.about-img, .about-content').forEach(el => observer.observe(el));

  /* ===== Glowing Line Animation ===== */
  const lineCanvas = document.getElementById('lineCanvas');
  if (lineCanvas) {
    const ctx = lineCanvas.getContext('2d');
    function resizeCanvas() {
      lineCanvas.width = window.innerWidth;
      const aboutSection = document.querySelector('.about-section');
      lineCanvas.height = aboutSection ? aboutSection.offsetHeight : 400;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    let lineStep = 0;
    function drawLines() {
      ctx.clearRect(0, 0, lineCanvas.width, lineCanvas.height);
      lineStep += 0.02;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        for (let x = 0; x < lineCanvas.width; x++) {
          let y = Math.sin(x * 0.01 + lineStep + i) * 20 + lineCanvas.height / 2 + i * 30;
          ctx.lineTo(x, y);
        }
        const gradient = ctx.createLinearGradient(0, 0, lineCanvas.width, 0);
        gradient.addColorStop(0, "rgba(162, 89, 255, 0.2)");
        gradient.addColorStop(1, "rgba(255, 0, 200, 0.3)");
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      requestAnimationFrame(drawLines);
    }
    drawLines();
  }

  /* ===== Floating Bubbles ===== */
  const aboutSectionEl = document.querySelector('.about-section');
  if (aboutSectionEl) {
    function createBubble() {
      const bubble = document.createElement('div');
      bubble.classList.add('bubble');
      const size = Math.random() * 20 + 10;
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.left = `${Math.random() * window.innerWidth}px`;
      bubble.style.animationDuration = `${Math.random() * 5 + 5}s`;
      aboutSectionEl.appendChild(bubble);
      setTimeout(() => bubble.remove(), 10000);
    }
    setInterval(createBubble, 400);
  }

  /* ===== Skills Reveal & Progress Fill ===== */
  const skillCards = document.querySelectorAll(".skill-card");
  function revealSkills() {
    const triggerBottom = window.innerHeight * 0.85;
    skillCards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) card.classList.add("active");
    });
  }
  window.addEventListener("scroll", revealSkills);
  revealSkills();

  const fadeElements = document.querySelectorAll('.fade-up');
  function checkFadeUp() {
    const triggerBottom = window.innerHeight * 0.85;
    fadeElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerBottom) el.classList.add('show');
    });
  }
  window.addEventListener("scroll", checkFadeUp);
  window.addEventListener("load", checkFadeUp);

  const fills = document.querySelectorAll(".fill");
  function animateSkills() {
    fills.forEach(bar => {
      const rect = bar.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) bar.style.width = bar.dataset.width;
    });
  }
  window.addEventListener("scroll", animateSkills);

  /* ===== Services Reveal ===== */
  const serviceCards = document.querySelectorAll(".service-card");
  function revealServices() {
    serviceCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        card.style.opacity = 1;
        card.style.transform = "translateX(0)";
        card.style.transition = "all 0.8s ease-out";
      }
    });
  }
  window.addEventListener("scroll", revealServices);

  /* ===== Projects Animation on Load ===== */
  window.addEventListener("load", () => {
    const cards = document.querySelectorAll(".project-card");
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.style.animation = "slideLeft 1s ease forwards, bounceInfinite 3s ease-in-out infinite";
      }, index * 200);
    });
  });

  /* ===== WhatsApp Contact Form ===== */
  // using number from footer: +92 3298102474
  const whatsappNumber = "923298102474";

  function sendToWhatsApp(e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    const url = `https://wa.me/${whatsappNumber}?text=Name: ${encodeURIComponent(name)}
Email: ${encodeURIComponent(email)}
Subject: ${encodeURIComponent(subject)}
Phone: ${encodeURIComponent(phone)}
Message: ${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  }

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) contactForm.addEventListener("submit", sendToWhatsApp);

  /* ===== Chat: Floating Icon & Box ===== */
  const chatIcon = document.getElementById("chat-icon");
  const chatBox = document.getElementById("chat-box");
  const closeChat = document.getElementById("close-chat");
  const sendBtn = document.getElementById("send-btn");
  const userInput = document.getElementById("user-input");
  const chatBody = document.getElementById("chat-body");

  if (chatIcon && chatBox) {
    chatIcon.addEventListener("click", () => {
      chatBox.classList.remove("hidden");
      chatIcon.style.display = "none";
    });
  }

  if (closeChat && chatBox && chatIcon) {
    closeChat.addEventListener("click", () => {
      chatBox.classList.add("hidden");
      chatIcon.style.display = "flex";
    });
  }

  if (sendBtn && userInput && chatBody) {
    sendBtn.addEventListener("click", () => {
      const msg = userInput.value.trim();
      if (msg) {
        addMessage(msg, "user-msg");
        userInput.value = "";
        setTimeout(() => addMessage("Thanks for your message! 😊", "bot-msg"), 700);
      }
    });
    userInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") sendBtn.click();
    });
  }

  function addMessage(text, type) {
    if (!chatBody) return;
    const msgDiv = document.createElement("div");
    msgDiv.classList.add(type);
    msgDiv.textContent = text;
    msgDiv.style.margin = "8px 0";
    msgDiv.style.padding = "8px 12px";
    msgDiv.style.borderRadius = "10px";
    msgDiv.style.maxWidth = "75%";
    msgDiv.style.wordWrap = "break-word";

    if (type === "user-msg") {
      msgDiv.style.background = "#6c63ff";
      msgDiv.style.color = "white";
      msgDiv.style.alignSelf = "flex-end";
    } else {
      msgDiv.style.background = "#e5e5e5";
      msgDiv.style.alignSelf = "flex-start";
    }

    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

}); // end DOMContentLoaded
