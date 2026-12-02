// ==========================================================================
// INTERAKTIVITAS PORTOFOLIO EDITORIAL - FAUZI DWI ARIF NUGROHO
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    initAvailabilityStatus();
    initDownloadCV();
    initScrollProgress();
    initNavbar();
    initMobileMenu();
    initTypingEffect();
    initScrollAnimations();
    initCounterAnimation();
    initPortfolioFilter();
    initProjectModal();
    initProjectDetail();
    initContactForm();
    initBackToTop();
    initAboutExpand();
    initWorkGallery();
});

// 1. AVAILABILITY STATUS TOGGLE LOGIC
function initAvailabilityStatus() {
    const badge = document.getElementById("availability-badge");
    if (!badge) return;

    badge.addEventListener("click", () => {
        const isAvailable = badge.classList.contains("available");
        const statusText = badge.querySelector(".status-text");

        if (isAvailable) {
            badge.classList.remove("available");
            badge.classList.add("unavailable");
            if (statusText) statusText.innerText = "Tidak Sedang Mencari";
            showToast("Status diubah: Tidak Sedang Mencari Peluang");
        } else {
            badge.classList.remove("unavailable");
            badge.classList.add("available");
            if (statusText) statusText.innerText = "Terbuka untuk Magang";
            showToast("Status diubah: Terbuka untuk Peluang Magang");
        }
    });
}

// 2. DOWNLOAD CV TRIGGER LOGIC
function initDownloadCV() {
    const downloadBtn = document.getElementById("download-cv-btn");
    if (!downloadBtn) return;

        downloadBtn.addEventListener("click", () => {
            showToast("Mengunduh CV Fauzi Dwi Arif Nugroho (PDF)...");
        });
    }

// 3. SCROLL PROGRESS INDICATOR
function initScrollProgress() {
            const progressBar = document.getElementById("scroll-progress");
            if (!progressBar) return;

            window.addEventListener("scroll", () => {
                const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
                if (totalHeight <= 0) return;
                const progress = (window.scrollY / totalHeight) * 100;
                progressBar.style.width = `${progress}%`;
            });
        }

// 4. NAVBAR SCROLLED STATE & ACTIVE LINK
function initNavbar() {
            const navbar = document.getElementById("navbar");
            if (!navbar) return;

            const sections = document.querySelectorAll("section[id]");
            const navLinks = document.querySelectorAll(".nav-links a");

            window.addEventListener("scroll", () => {
                if (window.scrollY > 30) {
                    navbar.classList.add("scrolled");
                } else {
                    navbar.classList.remove("scrolled");
                }

                let current = "";
                sections.forEach((section) => {
                    const sectionTop = section.offsetTop - 140;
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

// 5. MOBILE MENU TOGGLE
function initMobileMenu() {
            const mobileToggle = document.getElementById("mobile-toggle");
            const navLinks = document.getElementById("nav-links");

            if (mobileToggle && navLinks) {
                mobileToggle.addEventListener("click", () => {
                    navLinks.classList.toggle("active");
                    mobileToggle.classList.toggle("open");
                });

                navLinks.querySelectorAll("a").forEach((link) => {
                    link.addEventListener("click", () => {
                        navLinks.classList.remove("active");
                        mobileToggle.classList.remove("open");
                    });
                });
            }
        }

// 6. TYPING EFFECT
const kataKunci = [
        "IoT & Mobile Developer",
        "Flutter App Builder",
        "ESP32 & Embedded Engineer"
    ];
    const waktuKetik = 85;
    const waktuHapus = 45;
    const jedaTunggu = 2100;

    let indeksKata = 0;
    let indeksKarakter = 0;

    function initTypingEffect() {
        const typedTextSpan = document.querySelector(".typed-text");
        if (!typedTextSpan) return;
        setTimeout(typeEffect, 450);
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
            setTimeout(typeEffect, 350);
        }
    }

    // 7. ANIMASI SCROLL REVEAL (.hidden -> .show)
    function initScrollAnimations() {
        const hiddenEls = document.querySelectorAll(".hidden");
        if (hiddenEls.length === 0) return;

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (prefersReducedMotion.matches) {
            hiddenEls.forEach((el) => el.classList.add("show"));
            return;
        }

        let lastScrollY = window.scrollY;
        let scrollDirection = "down";

        window.addEventListener("scroll", () => {
            const currentY = window.scrollY;
            if (currentY > lastScrollY + 2) {
                scrollDirection = "down";
            } else if (currentY < lastScrollY - 2) {
                scrollDirection = "up";
            }
            lastScrollY = currentY;
        }, { passive: true });

        const observer = new IntersectionObserver((entries) => {
            let staggerIndex = 0;

            entries.forEach((entry) => {
                const el = entry.target;

                if (!entry.isIntersecting) {
                    el.classList.remove("show");
                    el.style.transitionDelay = "";
                    return;
                }

                // Arah masuk: dari bawah saat scroll turun, dari atas saat scroll naik
                el.classList.toggle("from-up", scrollDirection === "up");

                // Stagger halus agar elemen tidak muncul serentak
                el.style.transitionDelay = Math.min(staggerIndex * 70, 280) + "ms";
                staggerIndex += 1;

                // Paksa browser menerapkan posisi awal sebelum transisi dimulai
                void el.offsetHeight;
                el.classList.add("show");
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

        hiddenEls.forEach((el) => observer.observe(el));
    }

    // 8. ANIMASI ANGKA STATISTIK COUNTER
    function initCounterAnimation() {
        const counters = document.querySelectorAll(".counter");
        const heroStats = document.querySelector(".hero-stats");
        if (!heroStats || counters.length === 0) return;

        let started = false;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !started) {
                    started = true;
                    counters.forEach((counter) => {
                        if (counter.hasAttribute("data-value")) {
                            counter.innerText = counter.getAttribute("data-value");
                            return;
                        }
                        const target = +counter.getAttribute("data-target");
                        const suffix = counter.getAttribute("data-suffix") || "";
                        let count = 0;
                        const increment = Math.max(1, Math.ceil(target / 30));
                        const updateCount = () => {
                            count += increment;
                            if (count < target) {
                                counter.innerText = count + suffix;
                                setTimeout(updateCount, 35);
                            } else {
                                counter.innerText = target + suffix;
                            }
                        };
                        updateCount();
                    });
                }
            });
        }, { threshold: 0.3 });

        observer.observe(heroStats);
    }

    // 10. FILTER TAB PORTOFOLIO PROYEK
    function initPortfolioFilter() {
        const filterBtns = document.querySelectorAll(".filter-btn");
        const cards = document.querySelectorAll(".portfolio-card");
        if (filterBtns.length === 0 || cards.length === 0) return;

        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                const filter = btn.getAttribute("data-filter");

                cards.forEach((card) => {
                    const category = card.getAttribute("data-category");
                    if (filter === "all" || (category && category.includes(filter))) {
                        card.style.display = "flex";
                        setTimeout(() => {
                            card.style.opacity = "1";
                            card.style.transform = "translateY(0)";
                        }, 40);
                    } else {
                        card.style.opacity = "0";
                        card.style.transform = "translateY(16px)";
                        setTimeout(() => {
                            card.style.display = "none";
                        }, 250);
                    }
                });
            });
        });
    }

    // 11. DATA & MODAL DETAIL PROYEK INTERAKTIF
    const projectData = {
        "1": {
            title: "Habitech Mobile App Monitoring",
            category: "IoT & Mobile Application",
            description: "Sistem pemantauan perindukan nyamuk secara otomatis menggunakan mikrokontroler ESP32 berdasarkan parameter pH dan suhu air yang telah ditetapkan. Data yang dihasilkan kemudian diintegrasikan secara real-time melalui basis data Firebase ke dalam aplikasi mobile HabiTech yang dikembangkan dengan framework Flutter.",
            hardware: ["ESP32 DevKit V1", "Sensor pH Air pH-4502C", "Sensor Suhu DS18B20", "Smartphone Android / iOS"],
            software: [
                "Flutter Framework",
                "Dart",
                "Arduino IDE",
                "Firebase Realtime Database",
                "Cloud Firestore",
                "Firebase Authentication",
                "Wi-Fi Communication",
                "REST API Integration",
                "JSON Data Format"
            ],
            features: [
                "Monitoring suhu air secara real-time menggunakan sensor DS18B20",
                "Monitoring nilai pH air menggunakan sensor pH-4502C",
                "Pengiriman data sensor otomatis ke Firebase Realtime Database",
                "Sinkronisasi data real-time pada aplikasi mobile Flutter",
                "Visualisasi histori hasil monitoring lingkungan",
                "Penentuan status potensi habitat perindukan berdasarkan parameter sensor",
                "Autentikasi pengguna menggunakan Firebase Authentication",
                "Arsitektur IoT berbasis ESP32, Firebase, dan Flutter"
            ],
            tags: ["ESP32", "Flutter", "Firebase", "Arduino C++", "Dart", "Sensor pH & DS18B20"],
            images: ["assets/images/Foto Image3.jpeg", "assets/images/Image4.jpeg", "assets/images/Image5.jpeg", "assets/images/Foto image1.png", "assets/images/Foto Image2.png"],
            link: "https://github.com/Fadann/Portofolio",
            fullDescription: "Penyakit yang ditularkan oleh nyamuk masih menjadi salah satu permasalahan kesehatan di Indonesia, sementara proses pemantauan habitat perindukan umumnya masih dilakukan secara manual dan berkala. Proyek ini dikembangkan sebagai solusi monitoring berbasis IoT yang mampu mengukur parameter suhu dan pH air secara otomatis menggunakan ESP32, mengirimkan data ke Firebase secara real-time, serta menyajikan hasil monitoring melalui aplikasi mobile Flutter untuk membantu proses identifikasi kondisi lingkungan yang berpotensi menjadi tempat berkembang biaknya nyamuk."
        },
        "2": {
            title: "Line Follower & Obstacle Robot",
            category: "Robotika Terapan & Embedded Control",
            description: "Perancangan dan perakitan robot pelacak garis (line follower) serta penghindar halangan berbasis mikrokontroler dengan array sensor inframerah, sensor ultrasonik HC-SR04, driver motor L298N/L293D, dan modul catu daya Li-ion 18650.",
            hardware: [
                "Mikrokontroler Arduino / ESP32 + Sensor Shield",
                "Driver Motor DC L298N & Motor Shield L293D",
                "Array Sensor Garis Inframerah (IR Line Sensor)",
                "Sensor Ultrasonik HC-SR04",
                "4x Motor DC Gearbox & Chassis Akrilik",
                "2x Baterai Li-ion 18650 + Step-Down Buck Converter"
            ],
            software: [
                "Arduino IDE (C/C++)",
                "Logika Kontrol Kecepatan PWM Motor",
                "Kalibrasi Sensor Garis Hitam/Putih",
                "Deteksi Jarak & Penghindaran Halangan"
            ],
            features: [
                "Pelacakan lintasan garis hitam secara otomatis menggunakan sensor inframerah",
                "Deteksi rintangan di depan robot menggunakan sensor ultrasonik HC-SR04",
                "Pengendalian arah dan kecepatan motor DC kiri/kanan via driver L298N",
                "Regulasi tegangan daya stabil dari baterai 18650 menggunakan modul buck converter",
                "Pengujian performa dan tuning langsung pada lintasan uji Teknik Komputer UBT"
            ],
            tags: ["IR Line Sensor", "HC-SR04", "L298N Driver", "Arduino C++", "Buck Converter"],
            images: ["assets/images/robot-track.jpg", "assets/images/robot-chassis.jpg", "assets/images/robot-build.jpg"],
            link: "https://github.com/Fadann/Portofolio",
            fullDescription: "Proyek robotika ini mencakup perancangan mekanik, pengkabelan elektronika, hingga pemrograman mikrokontroler untuk robot pelacak garis dan penghindar halangan. Sistem menggabungkan sensor garis inframerah dan sensor ultrasonik HC-SR04 yang terhubung ke sensor shield, menggerakkan empat motor DC gearbox melalui driver L298N dengan suplai daya baterai Li-ion 18650 yang diregulasi, serta diuji langsung pada lintasan uji laboratorium."
        },
        "4": {
            title: "Sistem Slot Parkir Kendaraan",
            category: "Sistem Tertanam • Embedded Control",
            description: "Prototipe sistem pemantauan ketersediaan slot parkir dan kontrol palang pintu otomatis berbasis mikrokontroler ESP32 dengan sensor ultrasonik HC-SR04, sensor inframerah (IR), motor servo SG90, serta tampilan informasi real-time pada LCD 16x2 I2C.",
            hardware: [
                "Mikrokontroler ESP32 + Expansion Shield",
                "Sensor Ultrasonik HC-SR04",
                "Sensor Inframerah (IR Obstacle Sensor)",
                "Motor Servo SG90 (Kontrol Palang)",
                "Modul LCD 16x2 dengan Konverter I2C",
                "Adaptor Daya DC & Holder Baterai"
            ],
            software: [
                "Arduino IDE (C/C++)",
                "Library LiquidCrystal_I2C",
                "Library ESP32Servo",
                "Logika Deteksi Jarak & Penghitung Slot"
            ],
            features: [
                "Deteksi kendaraan masuk dan keluar area parkir menggunakan sensor inframerah (IR) dan ultrasonik HC-SR04",
                "Kontrol buka-tutup palang pintu parkir otomatis menggunakan aktuator motor servo SG90",
                "Penghitungan jumlah slot atau kendaraan secara real-time pada layar LCD 16x2 I2C",
                "Integrasi modul ekspansi ESP32 untuk kestabilan distribusi daya sensor dan aktuator"
            ],
            tags: ["ESP32", "HC-SR04", "IR Sensor", "Servo SG90", "LCD 16x2 I2C", "Arduino C++"],
            images: ["assets/images/parkir-1.jpg", "assets/images/parkir-2.jpg", "assets/images/parkir-3.jpg"],
            link: "https://github.com/Fadann/Portofolio",
            fullDescription: "Proyek sistem tertanam ini dirancang untuk memantau ketersediaan kapasitas area parkir sekaligus mengotomatiskan akses palang pintu kendaraan. Mikrokontroler ESP32 membaca sinyal dari sensor inframerah (IR) dan sensor ultrasonik HC-SR04 untuk mendeteksi keberadaan kendaraan, menggerakkan motor servo SG90 sebagai palang masuk/keluar, serta menampilkan jumlah kapasitas secara langsung melalui modul LCD 16x2 berbasis komunikasi I2C."
        },
        "5": {
            title: "Asisten Laboratorium",
            category: "Elektronika • Laboratorium Praktikum",
            description: "Pendampingan praktikum Elektronika Lanjut: pengujian rangkaian, pengukuran tegangan dan arus, simulasi Proteus, serta penyusunan laporan praktikum.",
            hardware: [
                "Multimeter Digital (mode V, mV, Ω)",
                "Power Supply DC Variabel",
                "Breadboard & Kabel Jumper",
                "Modul Rangkaian Elektronika",
                "Komponen Pasif & Aktif (Resistor, Dioda, Transistor)"
            ],
            software: [
                "Proteus 8 Professional (Simulasi Rangkaian)",
                "Multimeter Virtual Proteus",
                "Microsoft Word (Laporan Praktikum)",
                "Microsoft Excel (Tabel Data Pengukuran)"
            ],
            features: [
                "Membimbing mahasiswa dalam pelaksanaan praktikum rangkaian elektronika",
                "Pengukuran tegangan dan arus menggunakan multimeter digital (V, mV, µV)",
                "Simulasi dan verifikasi rangkaian menggunakan Proteus sebelum pengujian nyata",
                "Analisis hasil pengukuran serta penyusunan laporan praktikum",
                "Pengujian karakteristik komponen pasif dan aktif pada rangkaian analog"
            ],
            tags: ["Proteus", "Multimeter", "Elektronika Analog", "Laporan Praktikum", "Pengukuran"],
            images: ["assets/images/aslab-multisim.jpg", "assets/images/aslab-laporan.jpg", "assets/images/aslab-grafik.jpg", "lab-1.jpg", "lab-2.jpg", "lab-3.jpg", "lab-4.jpg", "lab-5.jpg", "assets/images/cert-aslab.jpg"],
            link: "https://github.com/Fadann/Portofolio",
            fullDescription: "Sebagai Asisten Laboratorium Elektronika Lanjut di Program Studi Teknik Komputer Universitas Borneo Tarakan (26 Agustus 2024 – 05 Januari 2025), bertanggung jawab mendampingi mahasiswa selama praktikum, memverifikasi rangkaian melalui simulasi Proteus, melakukan pengukuran tegangan dan arus dengan multimeter digital, serta menyusun dan mengevaluasi laporan hasil praktikum."
        },
        "3": {
            title: "2D Platformer Mini Game (Processing)",
            category: "Game Dev • Processing (Java)",
            description: "Mini game platformer 2D berbasis Processing 4.3.2 (Java) dengan mekanik fisika gravitasi, animasi sprite karakter, koleksi koin, rintangan musuh, progress bar level, high score, serta efek audio interaktif.",
            hardware: ["PC / Laptop Desktop", "Keyboard Input Control", "Audio Output Speaker"],
            software: [
                "Processing 4.3.2",
                "Java",
                "processing.sound.* Library",
                "Sprite Animation (1.png - 5.png)",
                "Audio Effects (MP3)"
            ],
            features: [
                "Sistem manajemen state lengkap (Main Menu, Playing, Paused, Level Clear, Game Over, Win)",
                "Simulasi fisika gravitasi & lompatan karakter 2D (GRAVITY = 0.6, JUMP_FORCE = -12)",
                "Animasi karakter sprite (1.png - 5.png) dan rintangan musuh",
                "Koleksi koin, progress bar lintasan level, dan sistem High Score (MAX_HIGH_SCORES = 10)",
                "Efek suara interaktif (Game Start, Jump, Victory, dan Game Over)"
            ],
            tags: ["Processing 4.3", "Java", "processing.sound", "2D Physics", "Game Dev"],
            images: ["assets/images/game-preview.png", "assets/images/game-gameover.png", "assets/images/game-assets.png", "assets/images/game-code.png"],
            link: "https://github.com/Fadann/Portofolio",
            fullDescription: "Proyek mini game platformer 2D ini dibangun menggunakan Processing 4.3.2 (Java) untuk mengeksplorasi logika game loop, deteksi tabrakan (collision detection), simulasi fisika gravitasi dan lompatan, manajemen state permainan, serta integrasi aset sprite PNG dan efek suara MP3 melalui library processing.sound.*.",
            codeFile: "pas.java — Processing 4.3.2 (v13.8)",
            codeSnippet: `// ========================================================================
// KODE GABUNGAN FINAL v13.8: PERBAIKAN FINAL SEMUA AUDIO & FORMAT
// ========================================================================

import java.util.Collections;
import processing.sound.*;

// --- Variabel Konfigurasi & Status ---
final int GAME_WIDTH = 800;
final int GAME_HEIGHT = 600;
final int GAME_WORLD_WIDTH = 4000;
final int LEVEL_END = 3800;
final int MAX_HIGH_SCORES = 10;

final int STATE_MAIN_MENU = 0;
final int STATE_PLAYING = 1;
final int STATE_GAME_OVER = 2;
final int STATE_WIN = 3;
final int STATE_HIGH_SCORE = 4;
final int STATE_PAUSED = 5;
final int STATE_LEVEL_CLEAR = 6;
int gameState = STATE_MAIN_MENU;
int currentLevel = 1;

// --- Variabel Player & Fisika ---
float playerX, playerY;
float playerWidth = 64;
float playerHeight = 64;
float playerSpeed = 5;
boolean playerJumping = false;
float playerVelY = 0;
float playerVelX = 0;
boolean playerIsOnGround = false;
final float GRAVITY = 0.6;
final float JUMP_FORCE = -12;
boolean playerIsInvincible = false;
int invincibilityTimer = 0;
boolean isLanding = false;
float landingSquash = 1.0;
final float SQUASH_FACTOR = 0.7;
final float SQUASH_RECOVER_RATE = 0.08;

// --- Checkpoint ---
float respawnX, respawnY;

// --- Variabel Input ---
boolean isMovingRight = false;
boolean isMovingLeft = false;
boolean jumpPressed = false;

// --- Variabel Game & Skor ---
float cameraOffset = 0;
float startTime;
float currentTime;
int score = 0;
ArrayList<ScoreEntry> highScores; 
int totalDeaths = 0;
int coinsCollected = 0;
int lives = 3;
float maxDistanceTraveled = 0;
int scoreAtLevelStart = 0;
int coinsAtLevelStart = 0;

// --- Efek Visual, Objek & AUDIO ---
ArrayList<Particle> particles;
ArrayList<Cloud> clouds;
color skyColor1, skyColor2, mountainColor1, mountainColor2, forestColor;
ArrayList<Obstacle> obstacles;
ArrayList<Coin> coins;
ArrayList<Enemy> enemies;
ArrayList<MovingPlatform> platforms;
ArrayList<FallingPlatform> fallingPlatforms;
ArrayList<BouncyPlatform> bouncyPlatforms;

// DIKEMBALIKAN: Variabel untuk semua suara
SoundFile menuMusic, gameMusic, sfxStart, sfxGameOver, sfxJump;

FinishLine finishLine;
Obstacle startPlatform;
PFont titleFont, gameFont;
ArrayList<Star> stars;
PImage coinIcon, heartIcon, scoreIcon;

// --- Variabel Animasi Karakter ---
PImage[] allFrames;
final int[] IDLE_INDICES = {0};
final int[] RUN_INDICES = {1, 2};
final int[] JUMP_INDICES = {3, 4};
int currentFrameIndex = 0;
int animationInterval = 150;
int lastAnimationTime = 0;

// ========================================================================
// FUNGSI UTAMA (SETUP & DRAW)
// ========================================================================

void setup() {
  fullScreen();
  surface.setSize(GAME_WIDTH, GAME_HEIGHT);
  titleFont = createFont("Arial", 48, true);
  gameFont = createFont("Arial", 20, true);
  
  stars = new ArrayList<Star>();
  for (int i = 0; i < 150; i++) {
    stars.add(new Star());
  }
  
  try {
    coinIcon = loadImage("coin_icon.png");
    heartIcon = loadImage("heart_icon.png");
    scoreIcon = loadImage("score_icon.png");
    if (coinIcon != null) coinIcon.resize(24, 24);
    if (heartIcon != null) heartIcon.resize(24, 24);
    if (scoreIcon != null) scoreIcon.resize(24, 24);
  } catch (Exception e) {
    println("PERINGATAN: Gagal memuat file ikon UI. Ikon tidak akan tampil.");
  }

  // DIKEMBALIKAN: Muat semua file audio termasuk SFX Lompat
  try {
    menuMusic = new SoundFile(this, "1.mp3");
    gameMusic = new SoundFile(this, "1.mp3");
    sfxStart = new SoundFile(this, "Game Start Sound Effect- Arcade games.mp3");
    sfxGameOver = new SoundFile(this, "Game Over Sound Effect.mp3");
    sfxJump = new SoundFile(this, "Video Game Jump Sound Effect (Free Download & No Copyright).mp3");
  } catch (Exception e) {
    println("PERINGATAN: Gagal memuat satu atau lebih file audio. Pastikan file ada di folder /data dengan nama yang BENAR.");
  }
  
  loadAnimationFrames();
  loadHighScores(); 
  
  initGame();
  gameState = STATE_MAIN_MENU;
  
  if (menuMusic != null) {
    menuMusic.loop();
  }
}

void draw() {
  switch (gameState) {
    case STATE_MAIN_MENU: 
      drawMainMenuScreen(); 
      break;
    case STATE_PLAYING: 
      updateGame(); 
      drawGame(); 
      break;
    case STATE_GAME_OVER: 
      drawGameOverScreen(); 
      break;
    case STATE_WIN: 
      drawWinScreen(); 
      break;
    case STATE_HIGH_SCORE: 
      drawHighScoreScreen(); 
      break;
    case STATE_PAUSED: 
      drawPauseScreen(); 
      break;
    case STATE_LEVEL_CLEAR: 
      drawLevelClearScreen(); 
      break;
  }
}

// ========================================================================
// INISIALISASI & SISTEM LEVEL
// ========================================================================

void loadAnimationFrames() {
  final int TOTAL_FRAMES = 5;
  allFrames = new PImage[TOTAL_FRAMES];
  try {
    allFrames[0] = loadImage("1.png"); 
    allFrames[1] = loadImage("2.png");
    allFrames[2] = loadImage("3.png"); 
    allFrames[3] = loadImage("4.png");
    allFrames[4] = loadImage("5.png");
  } catch (Exception e) {
    println("KESALAHAN FATAL: Gagal memuat file gambar animasi!");
    e.printStackTrace(); 
    exit();
  }
}

void initGame() {
  playerX = 50; 
  playerY = 300;
  playerVelY = 0; 
  playerVelX = 0;
  isMovingLeft = false; 
  isMovingRight = false;
  playerIsInvincible = false;
  
  if (currentLevel == 1) {
    lives = 3;
    score = 0;
    coinsCollected = 0;
    totalDeaths = 0;
    scoreAtLevelStart = 0;
    coinsAtLevelStart = 0;
  }
  
  maxDistanceTraveled = 0;
  loadLevel(currentLevel);
}

void loadLevel(int levelNumber) {
  particles = new ArrayList<Particle>(); 
  clouds = new ArrayList<Cloud>();
  obstacles = new ArrayList<Obstacle>(); 
  coins = new ArrayList<Coin>();
  enemies = new ArrayList<Enemy>(); 
  platforms = new ArrayList<MovingPlatform>();
  fallingPlatforms = new ArrayList<FallingPlatform>();
  bouncyPlatforms = new ArrayList<BouncyPlatform>();

  switch(levelNumber) {
    case 1: 
      skyColor1 = color(15, 32, 79); 
      skyColor2 = color(75, 108, 183);
      mountainColor1 = color(48, 70, 115, 150); 
      mountainColor2 = color(60, 85, 130, 200);
      forestColor = color(10, 20, 40, 220);
      break;
    case 2:
      skyColor1 = color(80, 40, 50); 
      skyColor2 = color(255, 120, 80);
      mountainColor1 = color(45, 30, 50, 150); 
      mountainColor2 = color(70, 40, 60, 200);
      forestColor = color(20, 10, 30, 220);
      break;
    case 3:
      skyColor1 = color(10, 10, 30); 
      skyColor2 = color(40, 30, 70);
      mountainColor1 = color(20, 20, 40, 150); 
      mountainColor2 = color(30, 30, 55, 200);
      forestColor = color(5, 5, 15, 220);
      break;
  }

  for (int i = 0; i < 20; i++) clouds.add(new Cloud(random(GAME_WORLD_WIDTH), random(50, 250)));
  
  startPlatform = new Obstacle(0, 500, 150, 40);
  obstacles.add(startPlatform);
  
  playerX = 50; 
  playerY = startPlatform.y - playerHeight;
  respawnX = playerX; 
  respawnY = playerY;
  
  switch(levelNumber) {
    case 1:
      for (int i = 0; i < 40; i++) {
        float x = 200 + i * 90; 
        float y = random(400, 500);
        obstacles.add(new Obstacle(x, y, 80, 40));
        if (i > 0 && i % 5 == 0) enemies.add(new Enemy(x + 20, y - 40, 1.5));
        if (i % 3 == 0) coins.add(new Coin(x + 25, y - 40));
      }
      break;
    case 2:
      for (int i = 0; i < 40; i++) {
        float x = 200 + i * 110; 
        float y = random(380, 500);
        float r = random(1);
        if (r < 0.15) {
          fallingPlatforms.add(new FallingPlatform(x, y, 70, 20));
        } else if (r < 0.3) {
          platforms.add(new MovingPlatform(x, y-20, 70, 20));
        } else {
          obstacles.add(new Obstacle(x, y, 70, 20));
        }
        if (i > 0 && i % 4 == 0) enemies.add(new Enemy(x + 20, y - 40, 2.0));
        if (i % 2 == 0) coins.add(new Coin(x + 25, y - 40));
      }
      break;
    case 3:
      for (int i = 0; i < 40; i++) {
        float x = 250 + i * 130; 
        float y = random(400, 520);
        float r = random(1);
        if (r < 0.1) {
          bouncyPlatforms.add(new BouncyPlatform(x, y, 60, 20));
        } else if (r < 0.3) {
          fallingPlatforms.add(new FallingPlatform(x, y, 60, 20));
        } else if (r < 0.6) {
          platforms.add(new MovingPlatform(x, y, 60, 20));
        } else {
          obstacles.add(new Obstacle(x, y, 60, 20));
        }
        if (i > 0 && i % 3 == 0) enemies.add(new Enemy(x + 20, y - 40, 2.5));
        if (i > 1 && i % 2 == 0) coins.add(new Coin(x, y - 40));
      }
      break;
  }
  
  finishLine = new FinishLine(LEVEL_END, 400);
  startTime = millis() / 1000.0;
}

// ========================================================================
// FUNGSI MENGGAMBAR LAYAR (SCREENS)
// ========================================================================
void drawMainMenuScreen() {
  drawDynamicBackground(); 
  textFont(titleFont); 
  textAlign(CENTER, CENTER);
  fill(0, 100); 
  text("SUPER PLATFORMER", width/2 + 4, height/2 - 156);
  fill(255, 255, 100); 
  text("SUPER PLATFORMER", width/2, height/2 - 160);
  textFont(gameFont);
  fill(100, 200, 100, 200); 
  rect(width/2 - 100, height/2 - 25, 200, 50, 10);
  fill(255); 
  text("MAIN", width/2, height/2);
  fill(100, 100, 200, 200); 
  rect(width/2 - 100, height/2 + 35, 200, 50, 10);
  fill(255); 
  text("SKOR TERTINGGI", width/2, height/2 + 60);
  fill(200, 100, 100, 200); 
  rect(width/2 - 100, height/2 + 95, 200, 50, 10);
  fill(255); 
  text("KELUAR", width/2, height/2 + 120);
}

void drawHighScoreScreen() {
  drawDynamicBackground();
  textFont(titleFont); 
  textAlign(CENTER, CENTER);
  fill(255, 215, 0); 
  text("🏆 TOP 10 SKOR 🏆", width/2, 80);
  
  textFont(gameFont);
  if (highScores.isEmpty()) {
    fill(255);
    text("Belum ada skor tertinggi.", width/2, height/2 - 20);
    text("Mainkan game untuk mencetak skormu!", width/2, height/2 + 10);
  } else {
    textAlign(LEFT, CENTER);
    float startY = 150;
    float lineHeight = 35;
    for (int i = 0; i < highScores.size(); i++) {
      ScoreEntry entry = highScores.get(i);
      float currentY = startY + i * lineHeight;
      
      fill(255, 255, 0);
      textAlign(RIGHT, CENTER);
      text((i + 1) + ".", width/2 - 150, currentY);
      
      fill(255);
      textAlign(LEFT, CENTER);
      text("Skor: " + entry.score, width/2 - 120, currentY);
      
      fill(200);
      text("Kematian: " + entry.deaths, width/2 + 80, currentY);
    }
  }
  
  textAlign(CENTER, CENTER);
  fill(100, 100, 200, 200); 
  rect(width/2 - 100, height - 100, 200, 50, 10);
  fill(255); 
  text("KEMBALI", width/2, height - 75);
}

void drawPauseScreen() {
  drawGame();
  fill(0, 150); 
  rect(0, 0, width, height);
  textFont(titleFont); 
  textAlign(CENTER, CENTER); 
  fill(255);
  text("PAUSE", width/2, height/2 - 100);
  textFont(gameFont);
  fill(100, 200, 100, 200); 
  rect(width/2 - 100, height/2 - 50, 200, 50, 10);
  fill(255); 
  text("LANJUT", width/2, height/2 - 25);
  fill(200, 100, 100, 200); 
  rect(width/2 - 100, height/2 + 10, 200, 50, 10);
  fill(255); 
  text("KELUAR KE MENU", width/2, height/2 + 35);
}

void drawGameOverScreen() {
  drawDynamicBackground();
  fill(255, 0, 0, 150); 
  rect(0, 0, width, height);
  fill(255); 
  textFont(titleFont); 
  textAlign(CENTER);
  text("💀 GAME OVER 💀", width/2, height/2 - 100);
  textFont(gameFont);
  text("Skor Akhir: " + score, width/2, height/2 - 20);
  fill(100, 200, 100, 200); 
  rect(width/2 - 100, height/2 + 20, 200, 50, 10);
  fill(255); 
  text("LANJUT", width/2, height/2 + 45);
  fill(200, 100, 100, 200); 
  rect(width/2 - 100, height/2 + 80, 200, 50, 10);
  fill(255); 
  text("KELUAR KE MENU", width/2, height/2 + 105);
}

void drawLevelClearScreen() {
  drawDynamicBackground();
  fill(0, 150); 
  rect(0, 0, width, height);
  textFont(titleFont); 
  textAlign(CENTER, CENTER);
  fill(0, 255, 150); 
  text("LEVEL " + currentLevel + " SELESAI!", width/2, height/2 - 50);
  textFont(gameFont);
  if (millis() % 1000 < 500) {
    fill(255, 255, 0); 
    text("Tekan SPACE untuk Lanjut ke Level " + (currentLevel + 1), width/2, height/2 + 50);
  }
}

void drawWinScreen() {
  drawDynamicBackground();
  for (int i = 0; i < 50; i++) {
    fill(random(255), random(255), random(255));
    ellipse(random(width), random(height), 5, 5);
  }
  fill(255, 215, 0); 
  textFont(titleFont); 
  textAlign(CENTER);
  text("🏆 SEMUA LEVEL SELESAI! 🏆", width/2, height/2 - 50);
  textFont(gameFont); 
  fill(255);
  text("Skor Akhir: " + score, width/2, height/2 + 25);
  text("Total Kematian: " + totalDeaths, width/2, height/2 + 50);
  if (millis() % 1000 < 500) {
    fill(255, 255, 0); 
    text("Tekan R untuk Kembali ke Menu", width/2, height/2 + 100);
  }
}

// ========================================================================
// FUNGSI MENGGAMBAR GAME & LOGIKA UTAMA
// ========================================================================
void drawGame() {
  drawDynamicBackground();
  for (Cloud c : clouds) c.display();
  pushMatrix();
  translate(-cameraOffset, 0);
  for (Obstacle o : obstacles) o.display();
  for (Coin c : coins) c.display();
  for (Enemy e : enemies) e.display();
  for (MovingPlatform p : platforms) p.display();
  for (FallingPlatform fp : fallingPlatforms) fp.display();
  for (BouncyPlatform bp : bouncyPlatforms) bp.display();
  
  for (Particle pa : particles) pa.display();
  finishLine.display();
  drawPlayer(playerX, playerY);
  popMatrix();
  drawGameUI();
}

void drawGameUI() {
  fill(0, 0, 0, 150); 
  rect(5, 5, 220, 120, 10);
  fill(255); 
  textFont(gameFont); 
  textAlign(LEFT, CENTER);
  
  text("LEVEL: " + currentLevel, 15, 25);
  
  if (scoreIcon != null) image(scoreIcon, 15, 45);
  text(": " + score, 45, 57);

  if (coinIcon != null) image(coinIcon, 15, 70);
  text(": " + coinsCollected, 45, 82);
  
  if (heartIcon != null) image(heartIcon, 15, 95);
  text(": " + lives, 45, 107);

  textAlign(LEFT);
  
  fill(255, 255, 255, 100); 
  rect(width - 220, 20, 200, 20, 10);
  fill(0, 255, 0); 
  float progress = map(playerX, 0, LEVEL_END, 0, 200);
  rect(width - 220, 20, progress, 20, 10);
  fill(255); 
  textAlign(CENTER);
  text("Progress", width - 120, 50);
  textAlign(LEFT);
}

void updateGame() {
  if (playerIsInvincible && millis() > invincibilityTimer) playerIsInvincible = false;
  handleInput(); 
  applyPhysics(); 
  updateCamera();
  
  float currentDistance = playerX / 100.0;
  if (currentDistance > maxDistanceTraveled) maxDistanceTraveled = currentDistance;
  currentTime = millis() / 1000.0 - startTime;
  
  for (MovingPlatform p : platforms) p.update();
  for (FallingPlatform fp : fallingPlatforms) fp.update();
  for (BouncyPlatform bp : bouncyPlatforms) bp.update();

  for (Enemy e : enemies) e.update();
  for (int i = particles.size() - 1; i >= 0; i--) {
    particles.get(i).update();
    if (particles.get(i).isDead()) particles.remove(i);
  }
  checkCollisions();
  score = (int)(maxDistanceTraveled * 10 * currentLevel) + (coinsCollected * 100);
}

void handleInput() {
  playerVelX = 0;
  if (isMovingLeft) playerVelX = -playerSpeed;
  if (isMovingRight) playerVelX = playerSpeed;
  if (jumpPressed && playerIsOnGround) {
    playerVelY = JUMP_FORCE; 
    jumpPressed = false;
    // DIKEMBALIKAN: Efek suara lompat
    if (sfxJump != null) {
      sfxJump.play();
    }
    for (int i = 0; i < 5; i++) particles.add(new Particle(playerX + random(playerWidth), playerY + playerHeight, color(255, 255, 0), "jump"));
  }
}

void applyPhysics() {
  boolean wasOnGround = playerIsOnGround;
  playerX += playerVelX; 
  playerVelY += GRAVITY; 
  playerY += playerVelY;
  playerIsOnGround = false;
  
  for (Obstacle o : obstacles) {
    if (playerX + playerWidth > o.x && playerX < o.x + o.w && playerY + playerHeight > o.y && playerY + playerHeight < o.y + o.h + playerVelY) {
      if(playerVelY > 0) {
        playerY = o.y - playerHeight; 
        playerVelY = 0; 
        playerIsOnGround = true;
        respawnX = playerX; 
        respawnY = playerY;
        if (!wasOnGround) isLanding = true;
      }
    }
  }
  for (MovingPlatform p : platforms) {
    if (playerX + playerWidth > p.x && playerX < p.x + p.w && playerY + playerHeight > p.y && playerY + playerHeight < p.y + p.h + playerVelY) {
      if(playerVelY > 0) {
        playerY = p.y - playerHeight; 
        playerVelY = 0; 
        playerIsOnGround = true;
        respawnX = playerX; 
        respawnY = playerY;
        if (!wasOnGround) isLanding = true;
      }
    }
  }
  for (FallingPlatform fp : fallingPlatforms) {
    if (!fp.isFalling && playerX + playerWidth > fp.x && playerX < fp.x + fp.w && playerY + playerHeight > fp.y && playerY + playerHeight < fp.y + fp.h + playerVelY) {
      if(playerVelY > 0) {
        playerY = fp.y - playerHeight; 
        playerVelY = 0; 
        playerIsOnGround = true;
        fp.playerHasTouched = true;
        if (!wasOnGround) isLanding = true;
      }
    }
  }
  for (BouncyPlatform bp : bouncyPlatforms) {
    if (playerX + playerWidth > bp.x && playerX < bp.x + bp.w && playerY + playerHeight > bp.y && playerY + playerHeight < bp.y + bp.h + playerVelY) {
      if(playerVelY > 0) {
        playerY = bp.y - playerHeight;
        playerVelY = JUMP_FORCE * 1.7;
        // DIKEMBALIKAN: Efek suara lompat saat memantul
        if (sfxJump != null) {
          sfxJump.play();
        }
        isLanding = false;
        for (int i = 0; i < 15; i++) particles.add(new Particle(playerX + playerWidth/2, playerY + playerHeight, color(50, 255, 150), "jump"));
      }
    }
  }

  if (playerY > height + 100) loseLife();
}

void checkCollisions() {
  if (!playerIsInvincible) {
    for (Enemy e : enemies) {
      if (dist(playerX + playerWidth/2, playerY + playerHeight/2, e.x, e.y) < 30) {
        loseLife(); 
        break;
      }
    }
  }
  for (int i = coins.size() - 1; i >= 0; i--) {
    Coin c = coins.get(i);
    if (dist(playerX + playerWidth/2, playerY + playerHeight/2, c.x, c.y) < 30) {
      coins.remove(i); 
      coinsCollected++;
      for (int j = 0; j < 8; j++) particles.add(new Particle(c.x, c.y, color(255, 215, 0), "coin"));
    }
  }
  if (playerX + playerWidth > finishLine.x) {
    if (gameMusic != null) gameMusic.stop();
    checkAndAddHighScore();
    if (currentLevel >= 3) {
      gameState = STATE_WIN;
    } else {
      gameState = STATE_LEVEL_CLEAR;
    }
  }
}

void loseLife() {
  if (playerIsInvincible) return; 
  lives--;
  totalDeaths++;
  for (int i = 0; i < 15; i++) particles.add(new Particle(playerX + playerWidth/2, playerY + playerHeight/2, color(255, 0, 0), "death"));
  
  if (lives <= 0) {
    if (gameMusic != null) gameMusic.stop();
    if (sfxGameOver != null) sfxGameOver.play();
    else if (menuMusic != null && !menuMusic.isPlaying()) menuMusic.loop();
    checkAndAddHighScore();
    gameState = STATE_GAME_OVER;
  } else {
    playerX = respawnX; 
    playerY = respawnY;
    playerVelY = 0; 
    playerVelX = 0;
    playerIsInvincible = true;
    invincibilityTimer = millis() + 2000;
  }
}

void updateCamera() {
  cameraOffset = constrain(playerX - width / 2, 0, GAME_WORLD_WIDTH - width);
}

// ========================================================================
// FUNGSI INPUT (KEYBOARD & MOUSE)
// ========================================================================
void keyPressed() {
  if (gameState == STATE_LEVEL_CLEAR && key == ' ') {
    currentLevel++;
    scoreAtLevelStart = score; 
    coinsAtLevelStart = coinsCollected; 
    initGame();
    gameState = STATE_PLAYING;
    if(sfxStart != null) sfxStart.play();
    if(gameMusic != null) gameMusic.loop();
    return;
  }
  if (gameState == STATE_PLAYING && (key == ESC || key == 'p' || key == 'P')) {
    if(gameMusic != null) gameMusic.pause();
    gameState = STATE_PAUSED; 
    return;
  }
  if (gameState == STATE_PAUSED && (key == ESC || key == 'p' || key == 'P')) {
    if(gameMusic != null) gameMusic.play();
    gameState = STATE_PLAYING; 
    return;
  }
  if (keyCode == LEFT) isMovingLeft = true;
  if (keyCode == RIGHT) isMovingRight = true;
  if (keyCode == UP || key == ' ') jumpPressed = true;
  if ((key == 'r' || key == 'R') && (gameState == STATE_WIN)) {
    if (menuMusic != null && !menuMusic.isPlaying()) menuMusic.loop();
    currentLevel = 1; 
    initGame(); 
    gameState = STATE_MAIN_MENU;
  }
}

void keyReleased() {
  if (keyCode == LEFT) isMovingLeft = false;
  if (keyCode == RIGHT) isMovingRight = false;
  if (keyCode == UP || key == ' ') jumpPressed = false;
}

void mousePressed() {
  if (gameState == STATE_MAIN_MENU) {
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 && mouseY > height/2 - 25 && mouseY < height/2 + 25) {
      if(menuMusic != null) menuMusic.stop();
      if(sfxStart != null) sfxStart.play();
      if(gameMusic != null) gameMusic.loop();
      currentLevel = 1; 
      initGame(); 
      gameState = STATE_PLAYING;
    }
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 && mouseY > height/2 + 35 && mouseY < height/2 + 85) {
      gameState = STATE_HIGH_SCORE;
    }
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 && mouseY > height/2 + 95 && mouseY < height/2 + 145) {
      exit();
    }
  } else if (gameState == STATE_HIGH_SCORE) {
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 && mouseY > height - 100 && mouseY < height - 50) {
      gameState = STATE_MAIN_MENU;
    }
  } else if (gameState == STATE_PAUSED) {
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 && mouseY > height/2 - 50 && mouseY < height/2) {
      if(gameMusic != null) gameMusic.play();
      gameState = STATE_PLAYING;
    }
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 && mouseY > height/2 + 10 && mouseY < height/2 + 60) {
      if(gameMusic != null) gameMusic.stop();
      if(menuMusic != null && !menuMusic.isPlaying()) menuMusic.loop();
      currentLevel = 1; 
      initGame(); 
      gameState = STATE_MAIN_MENU;
    }
  } else if (gameState == STATE_GAME_OVER) {
    // PERBAIKAN: Logika musik untuk tombol Lanjut
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 && mouseY > height/2 + 20 && mouseY < height/2 + 70) {
      if(menuMusic != null) menuMusic.stop();
      if(sfxStart != null) sfxStart.play();
      if(gameMusic != null) gameMusic.loop();
      lives = 3;
      score = scoreAtLevelStart;
      coinsCollected = coinsAtLevelStart;
      initGame();
      gameState = STATE_PLAYING;
    }
    // Logika musik untuk tombol Keluar ke Menu
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 && mouseY > height/2 + 80 && mouseY < height/2 + 130) {
      if(gameMusic != null) gameMusic.stop();
      if(menuMusic != null && !menuMusic.isPlaying()) menuMusic.loop();
      currentLevel = 1; 
      initGame(); 
      gameState = STATE_MAIN_MENU;
    }
  }
}

// ========================================================================
// SISTEM SKOR TERTINGGI BARU (TOP 10)
// ========================================================================
void loadHighScores() {
  highScores = new ArrayList<ScoreEntry>();
  String[] lines = loadStrings("highscore.txt");
  if (lines == null) {
    println("File highscore.txt tidak ditemukan. Akan dibuat file baru.");
    return;
  }
  
  for (String line : lines) {
    try {
      String[] parts = split(line, ',');
      if (parts.length == 2) {
        int s = Integer.parseInt(parts[0]);
        int d = Integer.parseInt(parts[1]);
        highScores.add(new ScoreEntry(s, d));
      }
    } catch (Exception e) {
      println("Peringatan: Baris korup di highscore.txt -> " + line);
    }
  }
  Collections.sort(highScores);
}

void saveHighScores() {
  String[] lines = new String[highScores.size()];
  for (int i = 0; i < highScores.size(); i++) {
    lines[i] = highScores.get(i).score + "," + highScores.get(i).deaths;
  }
  saveStrings("highscore.txt", lines);
  println("Daftar skor tertinggi berhasil disimpan.");
}

void checkAndAddHighScore() {
  ScoreEntry newEntry = new ScoreEntry(score, totalDeaths);
  highScores.add(newEntry);
  Collections.sort(highScores);
  
  while (highScores.size() > MAX_HIGH_SCORES) {
    highScores.remove(highScores.size() - 1);
  }
  
  saveHighScores();
}

// ========================================================================
// CLASS DEFINITIONS
// ========================================================================
class ScoreEntry implements Comparable<ScoreEntry> {
  int score;
  int deaths;

  ScoreEntry(int score, int deaths) {
    this.score = score;
    this.deaths = deaths;
  }

  @Override
  public int compareTo(ScoreEntry other) {
    if (this.score != other.score) {
      return Integer.compare(other.score, this.score);
    } else {
      return Integer.compare(this.deaths, other.deaths);
    }
  }
}

void drawPlayer(float x, float y) {
  if (playerIsInvincible) {
    if (millis() % 200 > 100) return;
  }
  
  int[] activeAnimation = IDLE_INDICES;
  if (!playerIsOnGround) activeAnimation = JUMP_INDICES;
  else if (abs(playerVelX) > 0.1) activeAnimation = RUN_INDICES;
  
  if (millis() > lastAnimationTime + animationInterval) {
    currentFrameIndex++; 
    lastAnimationTime = millis();
  }
  if (currentFrameIndex >= activeAnimation.length) currentFrameIndex = 0;
  
  int frameID = activeAnimation[currentFrameIndex];
  PImage frameToDraw = allFrames[frameID];

  if (isLanding) {
    landingSquash = SQUASH_FACTOR;
    isLanding = false;
  }
  if (landingSquash < 1.0) {
    landingSquash = min(1.0, landingSquash + SQUASH_RECOVER_RATE);
  }
  
  float playerDrawWidth = playerWidth * (2.0 - landingSquash);
  float playerDrawHeight = playerHeight * landingSquash;

  pushMatrix();
  translate(x + playerWidth / 2, y + playerHeight); 
  if (playerVelX < 0) scale(-1, 1);
  
  imageMode(CENTER);
  image(frameToDraw, 0, -playerHeight / 2, playerDrawWidth, playerDrawHeight);
  
  popMatrix();
  imageMode(CORNER);
}

void drawDynamicBackground() {
  drawGradientBackground();
  if (currentLevel == 3) {
    drawStars();
  }
  pushMatrix(); 
  translate(-cameraOffset * 0.1, 0); 
  drawMountains(mountainColor1, 550, 800); 
  popMatrix();
  pushMatrix(); 
  translate(-cameraOffset * 0.2, 0); 
  drawMountains(mountainColor2, 500, 1200); 
  popMatrix();
  pushMatrix(); 
  translate(-cameraOffset * 0.4, 0); 
  drawForestSilhouette(forestColor, 500); 
  popMatrix();
}

void drawGradientBackground() {
  for (int i = 0; i <= height; i++) {
    float inter = map(i, 0, height, 0, 1);
    color c = lerpColor(skyColor1, skyColor2, inter);
    stroke(c); 
    line(0, i, width, i);
  }
  noStroke();
}

void drawStars() { 
  for (Star s : stars) s.display(); 
}

void drawMountains(color c, int yBase, int spread) {
  fill(c); 
  noStroke();
  for (int i = -2; i < (GAME_WORLD_WIDTH / spread) + 2; i++) {
    beginShape();
    vertex(i * spread + 0, height); 
    vertex(i * spread + 0, yBase);
    vertex(i * spread + 100, yBase - 150); 
    vertex(i * spread + 200, yBase - 100);
    vertex(i * spread + 300, yBase - 200); 
    vertex(i * spread + 450, yBase - 50);
    vertex(i * spread + 600, yBase - 180); 
    vertex(i * spread + 700, yBase);
    vertex(i * spread + spread, yBase); 
    vertex(i * spread + spread, height);
    endShape(CLOSE);
  }
}

void drawForestSilhouette(color c, int yBase) {
  fill(c); 
  noStroke();
  for (int i = -1; i < (GAME_WORLD_WIDTH / 200) + 2; i++) {
    float x = i * 200;
    rect(x, yBase, 20, 100);
    ellipse(x + 10, yBase, 80, 80);
    ellipse(x - 20, yBase + 20, 60, 60);
    ellipse(x + 40, yBase + 25, 70, 70);
  }
}

class Obstacle {
  float x, y, w, h; 
  color platformColor;
  Obstacle(float x, float y, float w, float h) {
    this.x = x; 
    this.y = y; 
    this.w = w; 
    this.h = h;
    this.platformColor = color(100 + random(50), 150 + random(50), 100 + random(50));
  }
  void display() {
    fill(0, 50); 
    rect(x + 3, y + 3, w, h, 5);
    fill(platformColor); 
    rect(x, y, w, h, 5);
    fill(255, 100); 
    rect(x, y, w, 5, 5);
  }
}

class Coin {
  float x, y; 
  float angle = 0; 
  float bob = 0;
  Coin(float x, float y) { 
    this.x = x; 
    this.y = y; 
    bob = random(TWO_PI); 
  }
  void display() {
    angle += 0.1; 
    bob += 0.05; 
    float yOffset = sin(bob) * 3;
    fill(255, 215, 0, 100); 
    ellipse(x, y + yOffset, 35, 35);
    fill(255, 215, 0); 
    stroke(255, 165, 0); 
    strokeWeight(2);
    float coinWidth = 25 * abs(cos(angle)); 
    ellipse(x, y + yOffset, coinWidth, 25);
    if (random(100) < 10) { 
      fill(255); 
      ellipse(x + random(-15, 15), y + yOffset + random(-15, 15), 3, 3); 
    }
    noStroke();
  }
}

class Enemy {
  float x, y; 
  float speed; 
  boolean goingRight = true;
  float initialX; 
  float range = 80; 
  float animOffset = 0;
  Enemy(float x, float y, float speed) {
    this.x = x; 
    this.initialX = x; 
    this.y = y; 
    this.speed = speed; 
    animOffset = random(TWO_PI);
  }
  void update() {
    x += goingRight ? speed : -speed;
    animOffset += 0.1;
    if (x > initialX + range || x < initialX - range) goingRight = !goingRight;
  }
  void display() {
    pushMatrix(); 
    translate(x, y);
    fill(0, 50); 
    ellipse(0, 10, 35, 8);
    fill(255, 50, 50); 
    float bodySize = 28 + sin(animOffset * 2) * 2; 
    ellipse(0, 0, bodySize, bodySize);
    fill(255); 
    ellipse(goingRight ? 8 : -8, -5, 10, 12); 
    ellipse(goingRight ? -3 : 3, -5, 10, 12);
    fill(255, 0, 0); 
    ellipse(goingRight ? 8 : -8, -5, 6, 8); 
    ellipse(goingRight ? -3 : 3, -5, 6, 8);
    stroke(0); 
    strokeWeight(2);
    line(goingRight ? 5 : -10, -12, goingRight ? 10 : -5, -8);
    line(goingRight ? -6 : -6, -12, goingRight ? -1 : 1, -8);
    noStroke(); 
    popMatrix();
  }
}

class MovingPlatform {
  float x, y, w, h; 
  float dir = 1; 
  float range = 120;
  float baseY; 
  color platformColor;
  MovingPlatform(float x, float y, float w, float h) {
    this.x = x; 
    this.y = y; 
    this.baseY = y; 
    this.w = w; 
    this.h = h;
    this.platformColor = color(0, 150, 255);
  }
  void update() {
    y += dir * 1.2; 
    if (abs(y - baseY) > range) dir *= -1;
  }
  void display() {
    fill(100, 200, 255, 100); 
    rect(x - 5, y - 5, w + 10, h + 10, 10);
    fill(platformColor); 
    rect(x, y, w, h, 8);
  }
}

class FinishLine {
  float x, y, w = 50; 
  float flagWave = 0;
  FinishLine(float x, float y) { 
    this.x = x; 
    this.y = y; 
  }
  void display() {
    flagWave += 0.1; 
    fill(139, 69, 19); 
    rect(x, y, 8, 200);
    for (int i = 0; i < 4; i++) {
      float waveOffset = sin(flagWave + i * 0.5) * 5;
      if (i % 2 == 0) fill(255, 0, 0); 
      else fill(255);
      quad(x + 8, y + i * 40, x + w + waveOffset, y + i * 40, x + w + waveOffset, y + (i + 1) * 40, x + 8, y + (i + 1) * 40);
    }
    if (random(100) < 20) { 
      fill(255, 255, 0); 
      ellipse(x + random(w), y + random(160), 4, 4); 
    }
  }
}

class Particle {
  float x, y, vx, vy; 
  color col; 
  float life = 255; 
  String type;
  Particle(float x, float y, color col, String type) {
    this.x = x; 
    this.y = y; 
    this.col = col; 
    this.type = type;
    if (type.equals("dust")) { 
      vx = random(-2, 2); 
      vy = random(-3, -1); 
    }
    else if (type.equals("jump")) { 
      vx = random(-3, 3); 
      vy = random(-5, -2); 
    }
    else if (type.equals("coin")) { 
      vx = random(-4, 4); 
      vy = random(-6, -2); 
    }
    else if (type.equals("death")) { 
      vx = random(-5, 5); 
      vy = random(-8, -3); 
    }
    else { 
      vx = random(-2, 2); 
      vy = random(-2, 0); 
    }
  }
  void update() { 
    x += vx; 
    y += vy; 
    vy += 0.2; 
    life -= 5; 
  }
  void display() {
    noStroke();
    fill(red(col), green(col), blue(col), life);
    if (type.equals("dust") || type.equals("coin")) ellipse(x, y, 6, 6);
    else ellipse(x, y, 5, 5);
  }
  boolean isDead() { 
    return life <= 0; 
  }
}

class Cloud {
  float x, y; 
  float speed; 
  float size;
  Cloud(float x, float y) {
    this.x = x; 
    this.y = y;
    this.speed = random(0.2, 0.8); 
    this.size = random(30, 80);
  }
  void display() {
    noStroke();
    fill(255, 255, 255, 180);
    ellipse(x, y, size, size * 0.6);
    ellipse(x - size * 0.3, y, size * 0.8, size * 0.5);
    ellipse(x + size * 0.3, y, size * 0.8, size * 0.5);
    ellipse(x - size * 0.1, y - size * 0.2, size * 0.6, size * 0.4);
    ellipse(x + size * 0.1, y - size * 0.2, size * 0.6, size * 0.4);
    x -= speed;
    if (x < -size) x = GAME_WORLD_WIDTH + size;
  }
}

class Star {
  float x, y; 
  float size; 
  float brightness;
  Star() {
    x = random(GAME_WORLD_WIDTH);
    y = random(height);
    size = random(1, 3); 
    brightness = random(100, 255);
  }
  void display() {
    if (random(100) < 1) brightness = random(100, 255);
    float starX = x - cameraOffset * 0.05;
    fill(255, 255, 200, brightness); 
    noStroke();
    ellipse(starX, y, size, size);
  }
}

class FallingPlatform {
  float x, y, w, h;
  float originalX;
  color platformColor = color(139, 69, 19, 220);
  boolean playerHasTouched = false;
  boolean isFalling = false;
  int fallDelay = 45;
  float fallSpeed = 0;

  FallingPlatform(float x, float y, float w, float h) {
    this.x = x;
    this.originalX = x;
    this.y = y;
    this.w = w;
    this.h = h;
  }

  void update() {
    if (playerHasTouched && !isFalling) {
      fallDelay--;
      x = originalX + random(-1.5, 1.5);
      if (fallDelay <= 0) {
        isFalling = true;
        x = originalX;
      }
    }
    if (isFalling) {
      fallSpeed += GRAVITY * 0.5;
      y += fallSpeed;
    }
  }

  void display() {
    fill(0, 50);
    rect(x + 3, y + 3, w, h, 4);
    fill(platformColor);
    rect(x, y, w, h, 4);
    stroke(80, 40, 20);
    line(x + w * 0.3, y + h * 0.2, x + w * 0.7, y + h * 0.8);
    line(x + w * 0.5, y + h * 0.2, x + w * 0.4, y + h * 0.8);
    noStroke();
  }
}

class BouncyPlatform {
  float x, y, w, h;
  color platformColor = color(50, 255, 150);
  float animOffset;

  BouncyPlatform(float x, float y, float w, float h) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.animOffset = random(TWO_PI);
  }

  void update() {
    animOffset += 0.05;
  }

  void display() {
    float scaleEffect = 1.0 + sin(animOffset) * 0.05;
    float drawW = w * scaleEffect;
    float drawH = h * scaleEffect;
    
    pushMatrix();
    translate(x + w/2, y + h/2);
    
    fill(0, 50);
    rectMode(CENTER);
    rect(2, 2, drawW, drawH, 8);
    
    fill(platformColor);
    rect(0, 0, drawW, drawH, 8);
    
    noFill();
    stroke(255, 200);
    strokeWeight(2);
    rect(0, 0, drawW * 0.7, drawH * 0.7, 10);
    strokeWeight(1);
    noStroke();
    rectMode(CORNER);
    popMatrix();
  }
}`
        }
    };

    function initProjectModal() {
        const modal = document.getElementById("project-modal");
        const closeBtn = document.getElementById("modal-close");
        const cards = document.querySelectorAll(".portfolio-card");
        if (!modal || cards.length === 0) return;

        cards.forEach((card) => {
            card.addEventListener("click", (e) => {
                if (e.target.closest("a.btn-card-doc")) return;

                const id = card.getAttribute("data-id");
                const data = projectData[id];
                if (!data) return;

                document.getElementById("modal-title").innerText = data.title;
                document.getElementById("modal-category").innerText = data.category;
                document.getElementById("modal-description").innerText = data.description;

                const docBtn = document.getElementById("modal-doc-btn");
                if (docBtn) {
                    docBtn.setAttribute("href", `project-detail.html?id=${id}`);
                }

                const techGrid = document.getElementById("modal-tech-grid");
                techGrid.innerHTML = `
                <div class="modal-tech-box">
                    <strong>Perangkat Keras (Hardware):</strong>
                    <ul>${data.hardware.map((h) => `<li>• ${h}</li>`).join("")}</ul>
                </div>
                <div class="modal-tech-box">
                    <strong>Software &amp; Cloud Technologies:</strong>
                    <ul>${data.software.map((s) => `<li>• ${s}</li>`).join("")}</ul>
                </div>
            `;

                const featContainer = document.getElementById("modal-features");
                featContainer.innerHTML = data.features.map((f) => `<li style="margin-bottom:6px;">• ${f}</li>`).join("");

                const tagsContainer = document.getElementById("modal-tags");
                tagsContainer.innerHTML = "";
                data.tags.forEach((tag) => {
                    const tagEl = document.createElement("span");
                    tagEl.className = "tag-pill";
                    tagEl.innerText = tag;
                    tagsContainer.appendChild(tagEl);
                });

                modal.classList.add("open");
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener("click", () => modal.classList.remove("open"));
        }

        modal.addEventListener("click", (e) => {
            if (e.target === modal) modal.classList.remove("open");
        });
    }

    // 12. HALAMAN DOKUMENTASI LENGKAP (project-detail.html)
    function initProjectDetail() {
        const docTitle = document.getElementById("doc-title");
        if (!docTitle) return;

        const urlParams = new URLSearchParams(window.location.search);
        const id = urlParams.get("id") || "1";
        const data = projectData[id] || projectData["1"];
        if (!data) return;

        document.title = `Dokumentasi - ${data.title} | Fauzi Dwi Arif N.`;
        document.getElementById("doc-breadcrumb-title").innerText = data.title;
        document.getElementById("doc-title").innerText = data.title;
        document.getElementById("doc-category").innerText = data.category;
        document.getElementById("doc-info-category").innerText = data.category;
        document.getElementById("doc-short-desc").innerText = data.description;

        const fullDesc = document.getElementById("doc-full-description");
        if (fullDesc) {
            const bgText = data.fullDescription || data.description;
            fullDesc.innerHTML = `<p>${bgText}</p>`;
        }

        const featList = document.getElementById("doc-features-list");
        if (featList) {
            featList.innerHTML = data.features.map((f) => `<li>${f}</li>`).join("");
        }

        const tagsContainer = document.getElementById("doc-tags-container");
        if (tagsContainer) {
            tagsContainer.innerHTML = data.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("");
        }

        const hwList = document.getElementById("doc-hardware-list");
        if (hwList) {
            hwList.innerHTML = data.hardware.map((h) => `<li>${h}</li>`).join("");
        }

        const swList = document.getElementById("doc-software-list");
        if (swList) {
            swList.innerHTML = data.software.map((s) => `<li>${s}</li>`).join("");
        }

        const ghLink = document.getElementById("doc-github-link");
        if (ghLink) {
            ghLink.setAttribute("href", data.link);
        }

        const carouselImg = document.getElementById("carousel-img");
        const carouselContainer = document.getElementById("carousel-image-container");
        const carouselEmpty = document.getElementById("carousel-empty");
        const carouselIndicator = document.getElementById("carousel-indicator");
        const prevBtn = document.getElementById("carousel-prev");
        const nextBtn = document.getElementById("carousel-next");

        const rawImages = Array.isArray(data.images) ? data.images : [];
        const imagesList = [];
        let currentImgIdx = 0;

        function renderCarouselImage() {
            if (!carouselImg) return;
            if (imagesList.length === 0) {
                if (carouselContainer) carouselContainer.style.display = "none";
                if (carouselEmpty) carouselEmpty.style.display = "flex";
                if (carouselIndicator) carouselIndicator.style.display = "none";
                return;
            }
            if (carouselContainer) carouselContainer.style.display = "flex";
            if (carouselEmpty) carouselEmpty.style.display = "none";
            if (carouselIndicator) carouselIndicator.style.display = "block";

            carouselImg.style.opacity = "0.25";
            setTimeout(() => {
                carouselImg.src = imagesList[currentImgIdx];
                carouselImg.style.opacity = "1";
                if (carouselIndicator) {
                    carouselIndicator.innerText = `Gambar ${currentImgIdx + 1} dari ${imagesList.length}`;
                }
            }, 120);
        }

        function setupCarouselControls() {
            if (prevBtn && nextBtn) {
                if (imagesList.length <= 1) {
                    prevBtn.style.display = "none";
                    nextBtn.style.display = "none";
                } else {
                    prevBtn.style.display = "flex";
                    nextBtn.style.display = "flex";
                }

                prevBtn.onclick = (e) => {
                    e.preventDefault();
                    if (imagesList.length === 0) return;
                    currentImgIdx = (currentImgIdx - 1 + imagesList.length) % imagesList.length;
                    renderCarouselImage();
                };

                nextBtn.onclick = (e) => {
                    e.preventDefault();
                    if (imagesList.length === 0) return;
                    currentImgIdx = (currentImgIdx + 1) % imagesList.length;
                    renderCarouselImage();
                };
            }

            renderCarouselImage();
        }

        // Hanya tampilkan gambar yang benar-benar tersedia agar dokumentasi yang
        // belum diunggah tidak menampilkan ikon gambar rusak.
        Promise.all(
            rawImages.map(
                (src) =>
                    new Promise((resolve) => {
                        const probe = new Image();
                        probe.onload = () => resolve(src);
                        probe.onerror = () => resolve(null);
                        probe.src = src;
                    })
            )
        ).then((results) => {
            imagesList.push(...results.filter(Boolean));
            setupCarouselControls();
        });

        // Render Inline Source Code Viewer jika proyek memiliki kode
        const codeSection = document.getElementById("doc-code-section");
        const codeBlock = document.getElementById("doc-code-block");
        const codeFilename = document.getElementById("doc-code-filename");
        const copyCodeBtn = document.getElementById("copy-code-btn");

        if (codeSection && codeBlock && data.codeSnippet) {
            codeSection.style.display = "block";
            codeBlock.textContent = data.codeSnippet;
            if (codeFilename && data.codeFile) {
                codeFilename.innerText = data.codeFile;
            }
            if (copyCodeBtn) {
                copyCodeBtn.onclick = () => {
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(data.codeSnippet).then(() => {
                            showToast("Kode berhasil disalin ke clipboard!");
                        });
                    } else {
                        showToast("Silakan blok dan salin kode dari kotak di atas.");
                    }
                };
            }
        }
    }

    // 13. HANDLER FORMULIR KONTAK & TOAST NOTIFICATION
    function initContactForm() {
        const form = document.getElementById("contact-form");
        if (!form) return;

        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "Mengirim Pesan...";
            }

            try {
                const response = await fetch("https://formsubmit.co/ajax/fauzidwiarifnugrh@gmail.com", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        message: message,
                        _subject: `Pesan Portofolio dari ${name}`,
                        _replyto: email
                    })
                });

                const result = await response.json();
                if (response.ok && (result.success === "true" || result.success === true)) {
                    showToast(`Terima kasih ${name}, pesan Anda berhasil dikirim ke email!`);
                    form.reset();
                } else if (result.message && result.message.toLowerCase().includes("activat")) {
                    showToast("Cek Gmail Anda (Kotak Masuk/Spam) untuk klik Activate Form!");
                } else {
                    throw new Error(result.message || "Gagal mengirim pesan");
                }
            } catch (err) {
                showToast(err.message || "Gagal mengirim pesan. Coba lagi atau klik Email Direct.");
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHtml;
                }
            }
        });
    }

    function showToast(message) {
        const toast = document.getElementById("toast");
        const toastMessage = document.getElementById("toast-message");
        if (toast && toastMessage) {
            toastMessage.innerText = message;
            toast.classList.add("show");
            setTimeout(() => {
                toast.classList.remove("show");
            }, 3800);
        }
    }

    // 14. BACK TO TOP BUTTON
    function initBackToTop() {
        const backToTopBtn = document.getElementById("back-to-top");
        if (!backToTopBtn) return;

        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add("visible");
            } else {
                backToTopBtn.classList.remove("visible");
            }
        });

        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


// ABOUT EXPAND / LIHAT SELENGKAPNYA
function initAboutExpand() {
    const btn = document.getElementById("about-read-more");
    const content = document.getElementById("about-expand-content");
    if (!btn || !content) return;

    btn.addEventListener("click", () => {
        const isExpanded = content.classList.toggle("expanded");
        btn.textContent = isExpanded ? "Sembunyikan ↑" : "Lihat Selengkapnya ↓";
        btn.setAttribute("aria-expanded", isExpanded);
    });
}


// WORK GALLERY COVERFLOW
function initWorkGallery() {
    const stage = document.getElementById("wg-stage");
    if (!stage) return;

    const items = Array.from(stage.querySelectorAll(".wg-item"));
    const prevBtn = document.getElementById("wg-prev");
    const nextBtn = document.getElementById("wg-next");
    const catEl = document.getElementById("wg-category");
    const titleEl = document.getElementById("wg-title");
    const descEl = document.getElementById("wg-desc");
    const modalBtn = document.getElementById("wg-open-modal");
    const docLink = document.getElementById("wg-doc-link");

    const galleryMeta = {
        "2": {
            category: "Robotika",
            title: "Line Follower & Obstacle Robot",
            desc: "Perakitan dan pemrograman robot pelacak garis serta penghindar halangan berbasis mikrokontroler dengan array sensor IR, ultrasonik HC-SR04, driver L298N, dan catu daya Li-ion 18650."
        },
        "3": {
            category: "Game Dev",
            title: "2D Platformer Mini Game",
            desc: "Mini game platformer 2D berbasis Processing (Java) dengan sistem level, progress bar, animasi sprite karakter, koin, rintangan musuh, serta efek audio interaktif."
        },
        "4": {
            category: "Sistem Tertanam",
            title: "Sistem Slot Parkir Kendaraan",
            desc: "Prototipe sistem pemantauan dan kontrol palang slot parkir otomatis berbasis mikrokontroler ESP32 dengan sensor ultrasonik HC-SR04, sensor inframerah (IR), motor servo SG90, dan LCD 16x2 I2C."
        },
        "5": {
            category: "Elektronika",
            title: "Praktikum & Asisten Lab Elektronika",
            desc: "Bimbingan praktikum Elektronika Lanjut, perancangan serta pengujian rangkaian sirkuit analog dan digital, hingga penyusunan dokumentasi teknis laboratorium."
        }
    };

    let activeIndex = 0;

    function renderGallery() {
        const total = items.length;
        items.forEach((item, idx) => {
            item.classList.remove("is-center", "is-left", "is-right", "is-far-left", "is-far-right");
            let diff = idx - activeIndex;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;

            if (diff === 0) item.classList.add("is-center");
            else if (diff === -1) item.classList.add("is-left");
            else if (diff === 1) item.classList.add("is-right");
            else if (diff < -1) item.classList.add("is-far-left");
            else item.classList.add("is-far-right");
        });

        const activeId = items[activeIndex].getAttribute("data-id");
        const meta = galleryMeta[activeId];
        if (meta) {
            if (catEl) catEl.textContent = meta.category;
            if (titleEl) titleEl.textContent = meta.title;
            if (descEl) descEl.textContent = meta.desc;
        }
        if (modalBtn) modalBtn.setAttribute("data-id", activeId);
        if (docLink) docLink.setAttribute("href", `project-detail.html?id=${activeId}`);
    }

    items.forEach((item, idx) => {
        item.addEventListener("click", () => {
            activeIndex = idx;
            renderGallery();
        });
    });

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            activeIndex = (activeIndex - 1 + items.length) % items.length;
            renderGallery();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            activeIndex = (activeIndex + 1) % items.length;
            renderGallery();
        });
    }

    // Bind modal button to existing project modal trigger
    if (modalBtn) {
        modalBtn.addEventListener("click", () => {
            const id = modalBtn.getAttribute("data-id");
            const existingTrigger = document.querySelector(`.open-modal[data-id="${id}"]`);
            if (existingTrigger) existingTrigger.click();
        });
    }

    renderGallery();
}