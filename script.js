// ==========================================================================
// INTERAKTIVITAS LOGIKA PORTOFOLIO - FAUZI DWI ARIF NUGROHO
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    initThemePicker();
    initDownloadCV();
    initIoTSimulator();
    initScrollProgress();
    initNavbar();
    initMobileMenu();
    initTypingEffect();
    initScrollAnimations();
    initCounterAnimation();
    initSkillProgressBars();
    initPortfolioFilter();
    initProjectModal();
    initContactForm();
    initBackToTop();
});

// 1. THEME COLOR SWITCHER LOGIC
function initThemePicker() {
    const themeDots = document.querySelectorAll(".theme-dot");
    themeDots.forEach((dot) => {
        dot.addEventListener("click", () => {
            themeDots.forEach((d) => d.classList.remove("active"));
            dot.classList.add("active");
            const theme = dot.getAttribute("data-theme");
            document.body.setAttribute("data-theme", theme);
            showToast(`Tema warna diubah ke: ${dot.getAttribute("title")}`);
        });
    });
}

// 2. DOWNLOAD CV TRIGGER LOGIC
function initDownloadCV() {
    const downloadBtn = document.getElementById("download-cv-btn");
    if (downloadBtn) {
        downloadBtn.addEventListener("click", (e) => {
            e.preventDefault();
            showToast("Memulai pengunduhan file CV Resume Fauzi Dwi Arif N...");
            // Create dummy download link simulation
            setTimeout(() => {
                const a = document.createElement("a");
                a.href = "data:text/plain;charset=utf-8,CV%20Fauzi%20Dwi%20Arif%20Nugroho%20-%20IoT%20%26%20Mobile%20Developer";
                a.download = "CV_Fauzi_Dwi_Arif_Nugroho.txt";
                a.click();
            }, 800);
        });
    }
}

// 3. INTERACTIVE IOT SENSOR SIMULATOR LOGIC
function initIoTSimulator() {
    const phSlider = document.getElementById("ph-slider");
    const tempSlider = document.getElementById("temp-slider");
    const relayToggle = document.getElementById("relay-toggle");

    const phVal = document.getElementById("ph-val");
    const tempVal = document.getElementById("temp-val");
    const dashPh = document.getElementById("dash-ph-display");
    const dashTemp = document.getElementById("dash-temp-display");
    const pumpStatus = document.getElementById("dash-pump-status");
    const dashBadge = document.getElementById("dash-badge");

    if (phSlider && phVal && dashPh) {
        phSlider.addEventListener("input", (e) => {
            const val = parseFloat(e.target.value).toFixed(1);
            phVal.innerText = `${val} pH`;
            dashPh.innerText = val;

            // Visual feedback color if pH is abnormal (<6.5 or >8.5)
            if (val < 6.5 || val > 8.5) {
                dashPh.style.color = "#ef4444";
            } else {
                dashPh.style.color = "var(--accent-cyan)";
            }
        });
    }

    if (tempSlider && tempVal && dashTemp) {
        tempSlider.addEventListener("input", (e) => {
            const val = parseFloat(e.target.value).toFixed(1);
            tempVal.innerText = `${val} °C`;
            dashTemp.innerText = `${val}°C`;
        });
    }

    if (relayToggle && pumpStatus && dashBadge) {
        relayToggle.addEventListener("change", (e) => {
            if (e.target.checked) {
                pumpStatus.innerText = "Aktif (Aktuator Menyala)";
                dashBadge.innerText = "AKTIF";
                dashBadge.classList.remove("off");
            } else {
                pumpStatus.innerText = "Nonaktif (Pompa Mati)";
                dashBadge.innerText = "OFF";
                dashBadge.classList.add("off");
            }
        });
    }
}

// 4. SCROLL PROGRESS INDICATOR
function initScrollProgress() {
    const progressBar = document.getElementById("scroll-progress");
    window.addEventListener("scroll", () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
    });
}

// 5. NAVBAR SCROLLED STATE & ACTIVE LINK
function initNavbar() {
    const navbar = document.getElementById("navbar");
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Active section tracking
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });
}

// 6. MOBILE MENU TOGGLE
function initMobileMenu() {
    const mobileToggle = document.getElementById("mobile-toggle");
    const navLinks = document.getElementById("nav-links");

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            mobileToggle.classList.toggle("open");
        });

        // Close menu when clicking link
        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                mobileToggle.classList.remove("open");
            });
        });
    }
}

// 7. TYPING EFFECT (EFEK MENGETIK MULTI-KATA)
const kataKunci = [
    "IoT & Mobile Developer",
    "Flutter App Builder",
    "ESP32 & Embedded Engineer",
    "Robotics Enthusiast (PID)"
];
const waktuKetik = 90;
const waktuHapus = 45;
const jedaTunggu = 2200;

let indeksKata = 0;
let indeksKarakter = 0;

function initTypingEffect() {
    setTimeout(typeEffect, 500);
}

function typeEffect() {
    const typedTextSpan = document.querySelector(".typed-text");
    const cursorSpan = document.querySelector(".cursor");

    if (!typedTextSpan || !cursorSpan) return;

    if (indeksKarakter < kataKunci[indeksKata].length) {
        cursorSpan.classList.add("typing");
        typedTextSpan.textContent += kataKunci[indeksKata].charAt(indeksKarakter);
        indeksKarakter++;
        setTimeout(typeEffect, waktuKetik);
    } else {
        cursorSpan.classList.remove("typing");
        setTimeout(eraseEffect, jedaTunggu);
    }
}

function eraseEffect() {
    const typedTextSpan = document.querySelector(".typed-text");
    const cursorSpan = document.querySelector(".cursor");

    if (!typedTextSpan || !cursorSpan) return;

    if (indeksKarakter > 0) {
        cursorSpan.classList.add("typing");
        typedTextSpan.textContent = kataKunci[indeksKata].substring(0, indeksKarakter - 1);
        indeksKarakter--;
        setTimeout(eraseEffect, waktuHapus);
    } else {
        cursorSpan.classList.remove("typing");
        indeksKata = (indeksKata + 1) % kataKunci.length;
        setTimeout(typeEffect, 400);
    }
}

// 8. ANIMASI SCROLL REVEAL (.hidden -> .show)
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll(".hidden").forEach((el) => observer.observe(el));
}

// 9. ANIMASI ANGKA STATISTIK COUNTER
function initCounterAnimation() {
    const counters = document.querySelectorAll(".counter");
    let started = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !started) {
                started = true;
                counters.forEach((counter) => {
                    const target = +counter.getAttribute("data-target");
                    let count = 0;
                    const increment = Math.ceil(target / 40);
                    const updateCount = () => {
                        count += increment;
                        if (count < target) {
                            counter.innerText = count;
                            setTimeout(updateCount, 40);
                        } else {
                            counter.innerText = target + (target === 15 ? "+" : target === 3 ? "+" : "%");
                        }
                    };
                    updateCount();
                });
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector(".hero-stats");
    if (heroStats) observer.observe(heroStats);
}

// 10. ANIMASI SKILL PROGRESS BARS
function initSkillProgressBars() {
    const fills = document.querySelectorAll(".skill-progress-fill");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const fill = entry.target;
                const progress = fill.getAttribute("data-progress");
                fill.style.width = progress;
            }
        });
    }, { threshold: 0.3 });

    fills.forEach((fill) => observer.observe(fill));
}

// 11. FILTER TAB PORTOFOLIO PROYEK
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".portfolio-card");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");

            cards.forEach((card) => {
                const category = card.getAttribute("data-category");
                if (filter === "all" || category === filter) {
                    card.style.display = "flex";
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0)";
                    }, 50);
                } else {
                    card.style.opacity = "0";
                    card.style.transform = "translateY(20px)";
                    setTimeout(() => {
                        card.style.display = "none";
                    }, 300);
                }
            });
        });
    });
}

// 12. MODAL DETAIL PROYEK INTERAKTIF
const projectData = {
    "1": {
        title: "HabiTech Mobile App",
        category: "Mobile Application (Flutter & Firebase)",
        description: "HabiTech adalah aplikasi pelacak kebiasaan (habit tracker) interaktif yang dirancang dengan arsitektur Flutter modern. Menyediakan analitik statistik harian, pengingat notifikasi cerdas, serta sinkronisasi data real-time.",
        hardware: ["Smartphone Android / iOS", "Push Notification System"],
        software: ["Flutter 3.x SDK", "Dart Language", "Firebase Firestore (NoSQL)", "Firebase Authentication", "Provider State Management"],
        features: [
            "Autentikasi Pengguna Aman via Firebase Auth",
            "Pelacakan Kebiasaan Harian dengan Kalender Interaktif",
            "Sinkronisasi Data Real-time Multi-Perangkat",
            "Grafik Analitik Progress & Streak Kebiasaan"
        ],
        tags: ["Flutter", "Dart", "Firebase Firestore", "NoSQL", "State Management"],
        link: "https://github.com/Fadann/Portofolio"
    },
    "2": {
        title: "Smart Water Quality Monitor",
        category: "Internet of Things (ESP32 System)",
        description: "Sistem pemantauan kualitas air otomatis berbasis mikrokontroler ESP32 untuk mengukur tingkat keasaman (pH), total padatan terlarut (TDS), dan suhu air secara presisi tinggi yang diunggah ke dashboard Cloud.",
        hardware: ["ESP32 DevKit V1", "Sensor pH Air DFRobot", "Sensor TDS Meter", "Sensor Suhu DS18B20", "Modul Relay 2-Channel", "Layar OLED 0.96\" I2C"],
        software: ["Arduino C++", "Protobuf / MQTT / HTTP API", "Firebase Realtime Database", "Arduino IDE", "Multimeter & PCB Custom"],
        features: [
            "Pembacaan Sensor pH, TDS, dan Suhu Air Real-time",
            "Kontrol Otomatis Relay Pompa Air Filter saat Kadar Abnormal",
            "Upload Data Sensor Otomatis ke Cloud Dashboard",
            "Sistem Kalibrasi Sensorik Presisi Tinggi (99% Akurasi)"
        ],
        tags: ["ESP32", "Arduino C++", "Sensor pH & TDS", "Relay Control", "IoT Cloud"],
        link: "https://github.com/Fadann/Portofolio"
    },
    "3": {
        title: "Line Follower Robot PID",
        category: "Robotika Terapan & Embedded Control",
        description: "Robot pelacak garis berkecepatan tinggi yang dikontrol oleh algoritma PID adaptif. Dilengkapi dengan array sensor warna TCS3200 dan sistem tuning respon cepat untuk navigasi lintasan kompleks.",
        hardware: ["Mikrokontroler ATmega328P / Arduino", "Driver Motor DC L298N / TB6612FNG", "Motor DC Gearbox High RPM", "Array Sensor Warna TCS3200", "Baterai LiPo 12V 2200mAh"],
        software: ["Arduino C++", "Algoritma Kontrol PID (Kp, Ki, Kd)", "PWM Motor Speed Tuning", "Arduino IDE"],
        features: [
            "Navigasi Garis Presisi Tinggi pada Lintasan Berbelok Tajam",
            "Sistem Kontrol PID Adaptif dengan Respon Milidetik",
            "Kalibrasi Garis Hitam/Putih Otomatis pada Sensor",
            "Mode Kecepatan Tinggi (High-Speed Circuit Navigation)"
        ],
        tags: ["Kontrol PID", "Arduino C++", "Sensor TCS3200", "L298N", "Hardware Tuning"],
        link: "https://github.com/Fadann/Portofolio"
    },
    "4": {
        title: "Firebase Cloud Architecture",
        category: "Backend & Cloud Infrastructure",
        description: "Perancangan backend NoSQL scalable menggunakan Google Firebase Cloud Firestore, Security Rules, dan Firebase Authentication untuk menjembatani sinkronisasi cepat antara simpul IoT dan aplikasi mobile.",
        hardware: ["Cloud Server Infrastructure", "Gateway Node IoT"],
        software: ["Google Cloud Firestore", "Firebase Security Rules", "Firebase Authentication", "Node.js Cloud Functions", "Postman API Tester"],
        features: [
            "Arsitektur Basis Data NoSQL Scalable & High Throughput",
            "Aturan Keamanan (Security Rules) Proteksi Akses Data",
            "Integrasi WebSocket & RESTful API untuk Hardware IoT",
            "Otomasisasi Trigger Data via Cloud Functions"
        ],
        tags: ["Firebase", "Cloud Firestore", "Security Rules", "NoSQL", "REST API"],
        link: "https://github.com/Fadann/Portofolio"
    }
};

function initProjectModal() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close");
    const cards = document.querySelectorAll(".portfolio-card");

    cards.forEach((card) => {
        card.style.cursor = "pointer";
        card.addEventListener("click", (e) => {
            const id = card.getAttribute("data-id");
            const data = projectData[id];

            if (data) {
                document.getElementById("modal-title").innerText = data.title;
                document.getElementById("modal-category").innerText = data.category;
                document.getElementById("modal-description").innerText = data.description;
                document.getElementById("modal-link").setAttribute("href", data.link);

                // Render Hardware & Software Breakdown
                const techGrid = document.getElementById("modal-tech-grid");
                techGrid.innerHTML = `
                    <div class="modal-tech-box">
                        <strong>🔌 Perangkat Keras (Hardware):</strong>
                        <ul>${data.hardware.map(h => `<li>• ${h}</li>`).join('')}</ul>
                    </div>
                    <div class="modal-tech-box">
                        <strong>💻 Perangkat Lunak & Protocol:</strong>
                        <ul>${data.software.map(s => `<li>• ${s}</li>`).join('')}</ul>
                    </div>
                `;

                // Render Features
                const featContainer = document.getElementById("modal-features");
                featContainer.innerHTML = data.features.map(f => `<li style="margin-bottom:6px;">⚡ ${f}</li>`).join('');

                // Render Tags
                const tagsContainer = document.getElementById("modal-tags");
                tagsContainer.innerHTML = "";
                data.tags.forEach((tag) => {
                    const tagEl = document.createElement("span");
                    tagEl.className = "tag-pill";
                    tagEl.innerText = tag;
                    tagsContainer.appendChild(tagEl);
                });

                modal.classList.add("open");
            }
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener("click", () => modal.classList.remove("open"));
    }

    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) modal.classList.remove("open");
        });
    }
}

// 13. HANDLER FORMULIR KONTAK & TOAST NOTIFICATION
function initContactForm() {
    const form = document.getElementById("contact-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("name").value;
            showToast(`Terima kasih ${name}, pesan Anda berhasil terkirim!`);
            form.reset();
        });
    }
}

function showToast(message) {
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toast-message");
    if (toast && toastMessage) {
        toastMessage.innerText = message;
        toast.classList.add("show");
        setTimeout(() => {
            toast.classList.remove("show");
        }, 4000);
    }
}

// 14. BACK TO TOP BUTTON
function initBackToTop() {
    const backToTopBtn = document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
}