      const btn = document.getElementById("backToTop");
      window.addEventListener("scroll", () => {
        btn.classList.toggle("show", window.scrollY > 500);
      });
      btn.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" }),
      );

      const navToggle = document.getElementById("navToggle");
      const mobilePanel = document.getElementById("mobilePanel");
      navToggle.addEventListener("click", () => {
        const isOpen = mobilePanel.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", isOpen);
        navToggle.innerHTML = isOpen
          ? '<i class="fa-solid fa-xmark"></i>'
          : '<i class="fa-solid fa-bars"></i>';
      });
      mobilePanel.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
          mobilePanel.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }
      });

      const sections = document.querySelectorAll("section[id]");
      const navAnchors = document.querySelectorAll(
        ".nav-links a, .mobile-panel a",
      );
      const setActiveLink = (id) => {
        navAnchors.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + id,
          );
        });
      };
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveLink(entry.target.id);
          });
        },
        { rootMargin: "-88px 0px -60% 0px", threshold: 0 },
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
      setActiveLink("top");