function each(list, fn) {
  for (var i = 0; i < list.length; i++) {
    fn(list[i], i);
  }
}

function debounce(fn, wait) {
  var timer;
  return function () {
    var ctx = this;
    var args = arguments;
    clearTimeout(timer);
    timer = setTimeout(function () {
      clearTimeout(timer);
      fn.apply(ctx, args);
    }, wait);
  };
}

function initMobileMenu() {
  var navLinks = document.querySelector(".nav-links");
  if (!navLinks) return;

  var btn = document.createElement("button");
  btn.className =
    "mobile-menu-btn lg:hidden text-slate-900 dark:text-white text-2xl focus:outline-none";
  btn.setAttribute("aria-label", "فتح القائمة");
  btn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  document.querySelector("#header .container").appendChild(btn);

  btn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    var icon = btn.querySelector("i");
    if (navLinks.classList.contains("active")) {
      icon.className = "fa-solid fa-times";
      btn.setAttribute("aria-label", "إغلاق القائمة");
    } else {
      icon.className = "fa-solid fa-bars";
      btn.setAttribute("aria-label", "فتح القائمة");
    }
  });

  each(navLinks.querySelectorAll("a"), function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("active");
      btn.querySelector("i").className = "fa-solid fa-bars";
      btn.setAttribute("aria-label", "فتح القائمة");
    });
  });
}

function initActiveNavLink() {
  var sections = document.querySelectorAll("section[id]");
  var links = document.querySelectorAll('.nav-links a[href^="#"]');

  function update() {
    var current = "";
    each(sections, function (section) {
      var top = section.offsetTop;
      if (window.scrollY >= top - 100) {
        current = section.getAttribute("id");
      }
    });
    each(links, function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", debounce(update, 50));
  update();
}

var ringClasses = [
  "ring-2",
  "ring-primary",
  "ring-offset-2",
  "ring-offset-white",
  "dark:ring-offset-slate-900"
];

function addClasses(el, classes) {
  each(classes, function (c) {
    el.classList.add(c);
  });
}

function removeClasses(el, classes) {
  each(classes, function (c) {
    el.classList.remove(c);
  });
}

function applyThemeColors(primary, secondary, accent) {
  var root = document.documentElement;
  root.style.setProperty("--color-primary", primary);
  root.style.setProperty("--color-secondary", secondary);
  root.style.setProperty("--color-accent", accent);
  each(
    document.querySelectorAll(
      '[class*="from-primary"], [class*="to-secondary"], [class*="from-secondary"]'
    ),
    function (el) {
      el.offsetHeight;
    }
  );
  updateInlineGradients(primary, secondary);
}

function updateInlineGradients(primary, secondary) {
  each(document.querySelectorAll('[style*="linear-gradient"]'), function (el) {
    var bg = el.style.background;
    if (bg.indexOf("linear-gradient") !== -1) {
      var pattern = /linear-gradient\([^)]+\)/;
      var gradient =
        "linear-gradient(135deg, " + primary + ", " + secondary + ")";
      el.style.background = bg.replace(pattern, gradient);
    }
  });
}

function initSettings() {
  var sidebar = document.getElementById("settings-sidebar");
  var toggle = document.getElementById("settings-toggle");
  var closeBtn = document.getElementById("close-settings");
  var resetBtn = document.getElementById("reset-settings");
  var fontOptions = document.querySelectorAll(".font-option");
  var colorsGrid = document.getElementById("theme-colors-grid");
  if (!sidebar || !toggle) return;

  var themes = [
    { name: "Purple Blue", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
    { name: "Pink Orange", primary: "#ec4899", secondary: "#f97316", accent: "#fb923c" },
    { name: "Green Emerald", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
    { name: "Blue Cyan", primary: "#3b82f6", secondary: "#06b6d4", accent: "#22d3ee" },
    { name: "Red Rose", primary: "#ef4444", secondary: "#f43f5e", accent: "#fb7185" },
    { name: "Amber Orange", primary: "#f59e0b", secondary: "#ea580c", accent: "#fbbf24" }
  ];

  var activeFontClasses = ["active", "border-primary", "bg-slate-50", "dark:bg-slate-800"];
  var inactiveFontClasses = ["border-slate-200", "dark:border-slate-700"];

  function openSidebar() {
    sidebar.classList.remove("translate-x-full");
    toggle.style.right = "20rem";
  }

  function closeSidebar() {
    sidebar.classList.add("translate-x-full");
    toggle.style.right = "0";
  }

  toggle.addEventListener("click", openSidebar);
  closeBtn.addEventListener("click", closeSidebar);

  document.addEventListener("click", function (e) {
    if (
      !sidebar.contains(e.target) &&
      !toggle.contains(e.target) &&
      !sidebar.classList.contains("translate-x-full")
    ) {
      closeSidebar();
    }
  });

  each(fontOptions, function (option) {
    option.addEventListener("click", function () {
      var font = option.getAttribute("data-font");
      setFont(font);
    });
  });

  function setFont(font) {
    document.body.classList.remove("font-alexandria");
    document.body.classList.remove("font-tajawal");
    document.body.classList.remove("font-cairo");
    document.body.classList.add("font-" + font);
    each(fontOptions, function (option) {
      if (option.getAttribute("data-font") === font) {
        addClasses(option, activeFontClasses);
        removeClasses(option, inactiveFontClasses);
      } else {
        removeClasses(option, activeFontClasses);
        addClasses(option, inactiveFontClasses);
      }
    });
    localStorage.setItem("selectedFont", font);
  }

  if (colorsGrid) {
    colorsGrid.innerHTML = "";
    each(themes, function (theme) {
      var btn = document.createElement("button");
      btn.className =
        "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";
      btn.style.background =
        "linear-gradient(135deg, " + theme.primary + ", " + theme.secondary + ")";
      btn.setAttribute("title", theme.name);
      btn.setAttribute("data-primary", theme.primary);
      btn.setAttribute("data-secondary", theme.secondary);
      btn.addEventListener("click", function () {
        applyThemeColors(theme.primary, theme.secondary, theme.accent);
        each(colorsGrid.querySelectorAll("button"), function (b) {
          removeClasses(b, ringClasses);
        });
        addClasses(btn, ringClasses);
        localStorage.setItem(
          "selectedTheme",
          JSON.stringify({
            primary: theme.primary,
            secondary: theme.secondary,
            accent: theme.accent
          })
        );
      });
      colorsGrid.appendChild(btn);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      localStorage.removeItem("selectedTheme");
      localStorage.removeItem("selectedFont");
      setFont("tajawal");
      var first = themes[0];
      applyThemeColors(first.primary, first.secondary, first.accent);
      var firstBtn = colorsGrid.querySelector("button");
      if (firstBtn) firstBtn.click();
      closeSidebar();
    });
  }

  function loadFont() {
    var saved = localStorage.getItem("selectedFont");
    setFont(saved || "tajawal");
  }

  loadFont();
}

function loadSavedTheme() {
  var saved = localStorage.getItem("selectedTheme");
  if (!saved) return;
  try {
    var data = JSON.parse(saved);
    var primary = data.primary || data.from;
    var secondary = data.secondary || data.to;
    var accent = data.accent || data.primary || data.from;
    applyThemeColors(primary, secondary, accent);
    setTimeout(function () {
      var buttons = document.querySelectorAll("#theme-colors-grid button");
      each(buttons, function (btn) {
        if (
          btn.getAttribute("data-primary") === primary &&
          btn.getAttribute("data-secondary") === secondary
        ) {
          each(buttons, function (b) {
            removeClasses(b, ringClasses);
          });
          addClasses(btn, ringClasses);
        }
      });
    }, 100);
  } catch (err) {
    console.error("Error loading saved theme:", err);
  }
}

function initThemeToggle() {
  var btn = document.getElementById("theme-toggle-button");
  var root = document.documentElement;
  if (!btn) return;

  var theme = localStorage.getItem("theme") || "dark";
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }

  btn.addEventListener("click", function () {
    var isDark = root.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

function initPortfolioFilter() {
  var filters = document.querySelectorAll(".portfolio-filter");
  var items = document.querySelectorAll(".portfolio-item");
  if (filters.length === 0 || items.length === 0) return;

  var activeClasses = [
    "active",
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
    "shadow-lg",
    "shadow-primary/50"
  ];
  var inactiveClasses = [
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
    "border",
    "border-slate-300",
    "dark:border-slate-700"
  ];

  each(filters, function (filter) {
    filter.addEventListener("click", function () {
      var value = this.getAttribute("data-filter");

      each(filters, function (f) {
        removeClasses(f, activeClasses);
        addClasses(f, inactiveClasses);
      });
      removeClasses(this, inactiveClasses);
      addClasses(this, activeClasses);

      each(items, function (item) {
        item.style.opacity = "0";
        item.style.transform = "scale(0.8)";
      });

      setTimeout(function () {
        each(items, function (item) {
          var category = item.getAttribute("data-category");
          if (value === "all" || category === value) {
            item.style.display = "block";
          } else {
            item.style.display = "none";
          }
        });

        setTimeout(function () {
          each(items, function (item) {
            var category = item.getAttribute("data-category");
            if (value === "all" || category === value) {
              item.style.opacity = "1";
              item.style.transform = "scale(1)";
            }
          });
        }, 50);
      }, 300);
    });
  });

  each(items, function (item) {
    item.style.transition = "opacity 0.3s ease, transform 0.3s ease";
  });
}

function initTestimonials() {
  var carousel = document.getElementById("testimonials-carousel");
  var prevBtn = document.getElementById("prev-testimonial");
  var nextBtn = document.getElementById("next-testimonial");
  var indicators = document.querySelectorAll(".carousel-indicator");
  var cards = document.querySelectorAll(".testimonial-card");
  if (!carousel || !prevBtn || !nextBtn || cards.length === 0) return;

  var current = 0;
  var total = cards.length;

  function getVisible() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  var visible = getVisible();
  var maxIndex = total - visible;

  function update() {
    visible = getVisible();
    maxIndex = total - visible;
    if (current > maxIndex) current = maxIndex;
    if (current < 0) current = 0;

    var step = 100 / visible;
    var offset = current * step;
    carousel.style.transform = "translateX(" + offset + "%)";

    each(indicators, function (dot, i) {
      if (i === current) {
        addClasses(dot, ["active", "bg-accent", "scale-125"]);
        removeClasses(dot, ["bg-slate-400", "dark:bg-slate-600"]);
      } else {
        removeClasses(dot, ["active", "bg-accent", "scale-125"]);
        addClasses(dot, ["bg-slate-400", "dark:bg-slate-600"]);
      }
    });
  }

  function next() {
    if (current < maxIndex) {
      current++;
    } else {
      current = 0;
    }
    update();
  }

  function prev() {
    if (current > 0) {
      current--;
    } else {
      current = maxIndex;
    }
    update();
  }

  function goTo(index) {
    if (index >= 0 && index <= maxIndex) {
      current = index;
      update();
    }
  }

  nextBtn.addEventListener("click", function () {
    next();
  });

  prevBtn.addEventListener("click", function () {
    prev();
  });

  each(indicators, function (dot, i) {
    dot.addEventListener("click", function () {
      goTo(i);
    });
  });

  window.addEventListener(
    "resize",
    debounce(function () {
      update();
    }, 150)
  );

  update();
}

function initScrollToTop() {
  var btn = document.getElementById("scroll-to-top");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    debounce(function () {
      if (window.scrollY > 300) {
        removeClasses(btn, ["opacity-0", "invisible"]);
        addClasses(btn, ["opacity-100", "visible"]);
      } else {
        removeClasses(btn, ["opacity-100", "visible"]);
        addClasses(btn, ["opacity-0", "invisible"]);
      }
    }, 100)
  );

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function closeAllSelects(except) {
  each(document.querySelectorAll(".custom-options"), function (options) {
    if (options !== except) {
      options.classList.add("hidden");
      options.previousElementSibling.querySelector(".fa-chevron-down").style.transform =
        "rotate(0deg)";
    }
  });
}

function initCustomSelects() {
  each(document.querySelectorAll(".custom-select"), function (select) {
    var selectedText = select.querySelector(".selected-text");
    var arrow = select.querySelector(".fa-chevron-down");
    var optionsBox = select.nextElementSibling;
    var options = optionsBox.querySelectorAll(".custom-option");

    select.addEventListener("click", function (e) {
      e.stopPropagation();
      closeAllSelects(optionsBox);
      optionsBox.classList.toggle("hidden");
      if (optionsBox.classList.contains("hidden")) {
        arrow.style.transform = "rotate(0deg)";
      } else {
        arrow.style.transform = "rotate(180deg)";
      }
    });

    each(options, function (option) {
      option.addEventListener("click", function (e) {
        e.stopPropagation();
        var value = option.getAttribute("data-value");
        selectedText.textContent = value;
        removeClasses(selectedText, ["text-slate-400", "text-slate-500", "dark:text-slate-400"]);
        addClasses(selectedText, ["text-slate-800", "dark:text-white"]);
        each(options, function (o) {
          o.classList.remove("bg-primary/10");
        });
        option.classList.add("bg-primary/10");
        optionsBox.classList.add("hidden");
        arrow.style.transform = "rotate(0deg)";
      });
    });
  });

  document.addEventListener("click", function () {
    closeAllSelects(null);
  });
}

function initContactForm() {
  var form = document.querySelector("#contact form");
  if (!form) return;

  var fields = form.querySelectorAll("input, textarea");
  var names = ["name", "email", "phone", "message"];

  each(fields, function (field, i) {
    if (names[i]) {
      field.id = "contact-" + names[i];
      var label = field.previousElementSibling;
      if (label && label.tagName === "LABEL") {
        label.setAttribute("for", field.id);
      }
    }
  });

  function showError(el, message) {
    var p = document.createElement("p");
    p.className = "error-message text-red-400 text-sm mt-1";
    p.textContent = message;
    if (el.classList.contains("custom-select-wrapper")) {
      el.appendChild(p);
    } else {
      el.classList.add("border-red-500");
      el.parentElement.appendChild(p);
    }
  }

  function showSuccess() {
    var overlay = document.createElement("div");
    overlay.className =
      "fixed inset-0 flex items-center justify-center z-50 bg-slate-950/80 backdrop-blur-sm";
    overlay.innerHTML =
      '<div class="bg-slate-800 rounded-2xl p-8 max-w-md mx-4 text-center border border-slate-700 shadow-2xl transform animate-fade-in">' +
      '<div class="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">' +
      '<i class="fa-solid fa-check text-4xl text-white"></i>' +
      "</div>" +
      '<h3 class="text-2xl font-bold mb-3">تم إرسال رسالتك بنجاح!</h3>' +
      '<p class="text-slate-400 mb-6">شكراً لتواصلك. سأرد عليك في أقرب وقت ممكن.</p>' +
      '<button class="success-popup-close bg-gradient-to-r from-primary to-secondary px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300">' +
      "حسناً" +
      "</button>" +
      "</div>";
    document.body.appendChild(overlay);
    overlay.querySelector(".success-popup-close").addEventListener("click", function () {
      overlay.parentNode.removeChild(overlay);
    });
    setTimeout(function () {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, 5000);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var valid = true;

    each(form.querySelectorAll(".error-message"), function (el) {
      el.parentNode.removeChild(el);
    });
    each(form.querySelectorAll(".border-red-500"), function (el) {
      el.classList.remove("border-red-500");
    });

    var nameInput = form.querySelector('input[type="text"]');
    var emailInput = form.querySelector('input[type="email"]');
    var phoneInput = form.querySelector('input[type="tel"]');
    var details = form.querySelector("textarea");
    var projectType = form.querySelector(
      '.custom-select[data-name="project-type"] .selected-text'
    );

    if (!nameInput.value.trim()) {
      showError(nameInput, "يرجى إدخال الاسم الكامل");
      valid = false;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      showError(emailInput, "يرجى إدخال البريد الإلكتروني");
      valid = false;
    } else if (!emailPattern.test(emailInput.value)) {
      showError(emailInput, "يرجى إدخال بريد إلكتروني صحيح");
      valid = false;
    }

    if (phoneInput.value.trim()) {
      var phonePattern = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
      if (!phonePattern.test(phoneInput.value.replace(/\s/g, ""))) {
        showError(phoneInput, "يرجى إدخال رقم هاتف صحيح");
        valid = false;
      }
    }

    if (projectType.classList.contains("text-slate-400")) {
      var wrapper = projectType.closest(".custom-select-wrapper");
      wrapper.querySelector(".custom-select").classList.add("border-red-500");
      showError(wrapper, "يرجى اختيار نوع المشروع");
      valid = false;
    }

    if (!details.value.trim()) {
      showError(details, "يرجى إدخال تفاصيل المشروع");
      valid = false;
    } else if (details.value.trim().length < 10) {
      showError(details, "يرجى إدخال المزيد من التفاصيل");
      valid = false;
    }

    if (valid) {
      showSuccess();
      form.reset();
      each(form.querySelectorAll(".selected-text"), function (el) {
        addClasses(el, ["text-slate-500", "dark:text-slate-400"]);
        removeClasses(el, ["text-slate-800", "dark:text-white"]);
      });
      form.querySelector('.custom-select[data-name="project-type"] .selected-text').textContent =
        "اختر نوع المشروع";
      form.querySelector('.custom-select[data-name="budget"] .selected-text').textContent =
        "اختر الميزانية";
    }
  });

  each(fields, function (field) {
    field.addEventListener("input", function () {
      this.classList.remove("border-red-500");
      var error = this.parentElement.querySelector(".error-message");
      if (error) error.parentNode.removeChild(error);
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initMobileMenu();
  initActiveNavLink();
  initSettings();
  initThemeToggle();
  initPortfolioFilter();
  initTestimonials();
  initScrollToTop();
  initCustomSelects();
  initContactForm();
  loadSavedTheme();
  console.log("All features initialized successfully!");
});
