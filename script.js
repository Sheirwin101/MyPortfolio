// ===== INITIALIZATION =====
document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initNavbarEffects();
  initSmoothScroll();
  initScrollAnimations();
  initSkillBars();
  initResumeAnimations();
  initActivityModal();
  initImageLightbox();
  initContactForm();
});


// ===== MOBILE MENU =====
function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    navLinks.classList.toggle("active");
    document.body.style.overflow = navLinks.classList.contains("active") ? "hidden" : "";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.classList.remove("active");
      navLinks.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
      toggle.classList.remove("active");
      navLinks.classList.remove("active");
      document.body.style.overflow = "";
    }
  });
}



// ===== NAVBAR EFFECTS =====
function initNavbarEffects() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    updateActiveNavLink();
  });


  updateActiveNavLink();
}


// HERO FADE
const phrases = [
  "Creating ideas.",
  "Building experiences.",
  "Continuously learning.",
  "Shaping the future.",
  "Achieving goals."
];

const fadeText = document.getElementById("fadeText");
let index = 0;

function showNextPhrase() {
  fadeText.classList.remove("show");

  setTimeout(() => {
    fadeText.textContent = phrases[index];
    fadeText.classList.add("show");
    index = (index + 1) % phrases.length;
  }, 500); // fade-out duration

  // stay visible + fade out before next
  setTimeout(showNextPhrase, 3500); // total cycle time per phrase
}

window.addEventListener("load", () => {
  fadeText.textContent = phrases[0];
  fadeText.classList.add("show");
  index = 1;
  setTimeout(showNextPhrase, 1500);
});


// ===== INTERESTS/HOBBIES SECTIOn =====
(function() {
const interestsData = [
      {
        title: "Motorcycles",
        videos: ["Images/vids/motorvidds.mp4","Images/vids/Motmottvid.mp4",],
        images: ["Images/motmot1.jpg", "Images/motmot2.jpg"]
      },
      {
        title: "Bicycles",
        videos: [],
        images: ["Images/Bike.jpg", "Images/Bikepic.jpg", "Images/Bikepict2.jpg"]
      },
      {
        title: "Online Games",
        videos: [],
        images: ["Images/Onlinegames.jpg"]
      },
      {
        title: "DIY Repairs",
        videos: ["Images/vids/Diy.mp4"],
        images: []
      },
      {
        title: "Cycling",
        videos: ["Images/vids/bikevidd22.mp4", "Images/vids/bikevidddd.mp4"],
        images: []
      }
    ];

    const carouselTrack = document.getElementById('carouselTrack');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const closeBtn = document.getElementById('closeBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let currentPosition = 0;
    let cardWidth = 310; // 280px card + 30px gap
    let isManualMode = false;
    let autoScrollTimeout;

    // Create cards
    function createCard(interest) {
      const card = document.createElement('div');
      card.className = 'interest-card';
      
      const media = document.createElement('div');
      media.className = 'interest-media';

      // Add first media item as preview
      if (interest.videos.length > 0) {
        const video = document.createElement('video');
        video.src = interest.videos[0];
        video.muted = true;
        video.loop = true;
        video.autoplay = true;
        video.playsInline = true;
        media.appendChild(video);
      } else if (interest.images.length > 0) {
        const img = document.createElement('img');
        img.src = interest.images[0];
        img.alt = interest.title;
        media.appendChild(img);
      }

      const label = document.createElement('div');
      label.className = 'interest-label';
      label.innerHTML = `<span>${interest.title}</span>`;

      card.appendChild(media);
      card.appendChild(label);

      // Click event to open modal
      card.addEventListener('click', () => openModal(interest));

      return card;
    }

    // Populate carousel (duplicate for infinite scroll)
    function populateCarousel() {
      // Add original set multiple times for seamless infinite scroll
      for (let i = 0; i < 4; i++) {
        interestsData.forEach(interest => {
          carouselTrack.appendChild(createCard(interest));
        });
      }
      updateCardWidth();
    }

    function updateCardWidth() {
      const card = document.querySelector('.interest-card');
      if (card) {
        const computedStyle = window.getComputedStyle(carouselTrack);
        const gap = parseInt(computedStyle.gap) || 30;
        cardWidth = card.offsetWidth + gap;
      }
    }

    // Manual navigation
    function scrollCarousel(direction) {
      isManualMode = true;
      carouselTrack.classList.add('manual-mode');
      
      const totalCards = carouselTrack.children.length;
      const cardsInSet = interestsData.length;
      
      if (direction === 'next') {
        currentPosition--;
        if (Math.abs(currentPosition) >= cardsInSet) {
          currentPosition = 0;
        }
      } else {
        currentPosition++;
        if (currentPosition > 0) {
          currentPosition = -(cardsInSet - 1);
        }
      }
      
      carouselTrack.style.transform = `translateX(${currentPosition * cardWidth}px)`;
      
      // Resume auto-scroll after 5 seconds of no interaction
      clearTimeout(autoScrollTimeout);
      autoScrollTimeout = setTimeout(() => {
        isManualMode = false;
        carouselTrack.classList.remove('manual-mode');
        currentPosition = 0;
        carouselTrack.style.transform = '';
      }, 5000);
    }

    prevBtn.addEventListener('click', () => scrollCarousel('prev'));
    nextBtn.addEventListener('click', () => scrollCarousel('next'));

    // Stop auto-scroll when hovering
    carouselTrack.addEventListener('mouseenter', () => {
      if (!isManualMode) {
        carouselTrack.style.animationPlayState = 'paused';
      }
    });

    carouselTrack.addEventListener('mouseleave', () => {
      if (!isManualMode) {
        carouselTrack.style.animationPlayState = 'running';
      }
    });

    // Update card width on resize
    window.addEventListener('resize', updateCardWidth);

    // Open modal
    function openModal(interest) {
      modalTitle.textContent = interest.title;
      modalBody.innerHTML = '';

      const mediaGrid = document.createElement('div');
      mediaGrid.className = 'media-grid';

      // Add all videos
      interest.videos.forEach(videoSrc => {
        const mediaItem = document.createElement('div');
        mediaItem.className = 'media-item';
        const video = document.createElement('video');
        video.src = videoSrc;
        video.controls = true;
        video.playsInline = true;
        mediaItem.appendChild(video);
        mediaGrid.appendChild(mediaItem);
      });

      // Add all images
      interest.images.forEach(imgSrc => {
        const mediaItem = document.createElement('div');
        mediaItem.className = 'media-item';
        const img = document.createElement('img');
        img.src = imgSrc;
        img.alt = interest.title;
        mediaItem.appendChild(img);
        mediaGrid.appendChild(mediaItem);
      });

      modalBody.appendChild(mediaGrid);
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    // Close modal
    function closeModal() {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
      
      // Pause all videos in modal
      const videos = modalBody.querySelectorAll('video');
      videos.forEach(video => video.pause());
    }

    closeBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });

    // ESC key to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
      }
    });

    // Initialize
    populateCarousel();

   })(); 

   
// ===== ACTIVE LINK HIGHLIGHT =====
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

  if (!sections.length || !navLinks.length) return;

  let current = "";
  const scrollPosition = window.pageYOffset;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 200;
    const sectionHeight = section.offsetHeight;

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}


// ===== PROFILE MODAL =====
const profileImg = document.getElementById('profileImg');
const profileModal = document.getElementById('profileModal');
const modalProfileImg = document.getElementById('modalProfileImg');
const closeProfileBtn = document.getElementById('closeProfileModal');

if (profileImg && profileModal && modalProfileImg && closeProfileBtn) {

  profileImg.onclick = () => {
    profileModal.style.display = 'flex';
    modalProfileImg.src = profileImg.src;
  };

  closeProfileBtn.onclick = () => {
    profileModal.style.display = 'none';
  };

  profileModal.onclick = (e) => {
    if (e.target !== modalProfileImg && e.target !== closeProfileBtn) return;
  };
}


// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('a[href^="#"]');
  if (!navLinks.length) return;

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const targetId = href.substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        e.preventDefault();
        const offsetTop = targetSection.offsetTop - 70;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
}


// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  const animateElements = document.querySelectorAll(".about-card, .activity-card, .contact-item");
  animateElements.forEach((el, index) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(el);
  });
}


// === IMAGE SLIDESHOW ABOUT SECTION ===
const images = [
  "Images/mii.jpg",
  "Images/miiiiiiii2.jpg",
  "Images/miiiii3.jpg"
];

let currentImageIndex = 0;
const aboutImg = document.getElementById("about-img");

if (aboutImg) {
  
  function changeImage() {
    aboutImg.classList.add("fade");
    setTimeout(() => {
      currentImageIndex = (currentImageIndex + 1) % images.length;
      aboutImg.src = images[currentImageIndex];
      aboutImg.classList.remove("fade");
    }, 500);
  }

  setInterval(changeImage, 2000);

  // === IMAGE MODAL ===
  function openImageModal() {
    const imageModal = document.getElementById("imageModal");
    if (imageModal) {
      imageModal.style.display = "flex";
      document.body.style.overflow = "hidden";
    }
  }

  function closeImageModal() {
    const imageModal = document.getElementById("imageModal");
    if (imageModal) {
      imageModal.style.display = "none";
      document.body.style.overflow = "auto";
    }
  }

  aboutImg.addEventListener("click", openImageModal);

 
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeImageModal();
  });

  
  window.closeImageModal = closeImageModal;
}


// ===== SKILL BARS =====
function initSkillBars() {
  const skillBars = document.querySelectorAll(".skill-bar");
  if (!skillBars.length) return;

  skillBars.forEach((bar) => {
    const percentageText = bar.querySelector(".skill-percentage");
    const percentValue = percentageText ? parseInt(percentageText.textContent.replace("%", "").trim(), 10) : 0;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              bar.style.width = percentValue + "%";
            }, 100);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(bar);
  });
}



// ===== CV MODAL =====
  const viewCvBtn = document.getElementById("viewCvBtn");
  const cvModal = document.getElementById("cvModal");
  const cvClose = document.getElementById("cvClose");

  viewCvBtn.addEventListener("click", () => {
    cvModal.style.display = "flex";
  });

  cvClose.addEventListener("click", () => {
    cvModal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === cvModal) {
      cvModal.style.display = "none";
    }
  });


// ===== RESUME ITEM ANIMATIONS =====
function initResumeAnimations() {
  const resumeItems = document.querySelectorAll(".animate-on-scroll");
  if (!resumeItems.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  resumeItems.forEach((item) => observer.observe(item));
}


// ===== ACTIVITY MODAL =====
function initActivityModal() {
  const modal = document.getElementById("activity-modal");
  const activityDetails = document.getElementById("activity-details");
  const closeBtn = document.getElementById("close-modal");
  const activityCards = document.querySelectorAll(".activity-card");

  if (!modal || !activityDetails || !closeBtn || !activityCards.length) return;

  activityCards.forEach((card) => {
    card.addEventListener("click", () => {
      const activityId = card.getAttribute("data-activity");
      let folderPath = "";

      switch (activityId) {
        case "activity1":
        case "activity2":
          folderPath = "IT634-WebSystem/Activity1-2";
          break;
        case "activity3":
          folderPath = "IT634-WebSystem/Activity3";
          break;
        case "activity4":
          folderPath = "IT634-WebSystem/Activity4";
          break;
        case "activity5":
          folderPath = "IT634-WebSystem/Activity5";
          break;
        default:
          folderPath = "";
      }

      if (!folderPath) {
        activityDetails.innerHTML = "<p>Activity not found.</p>";
        return;
      }

      modal.classList.add("show");
      document.body.style.overflow = "hidden";

      activityDetails.innerHTML = `
        <div class="spinner-container">
          <div class="spinner"></div>
          <p class="loading-text">Loading activity...</p>
        </div>
      `;

      const contentWrapper = document.createElement("div");
      contentWrapper.className = "activity-content-wrapper";
      contentWrapper.style.display = "none";

      // Preview iframe
      const previewContainer = document.createElement("div");
      previewContainer.className = "activity-preview";
      previewContainer.innerHTML = `<h3 class="preview-title">Live Preview</h3>`;
      const iframe = document.createElement("iframe");
      iframe.src = `${folderPath}/index.html`;
      previewContainer.appendChild(iframe);

      // Screenshots grid
      const screenshotsContainer = document.createElement("div");
      screenshotsContainer.className = "activity-screenshots";
      screenshotsContainer.innerHTML = `
        <h3 class="screenshots-title">Code Screenshots <span class="click-hint">(Click to enlarge)</span></h3>
        <div class="screenshots-grid"></div>
      `;

      const grid = screenshotsContainer.querySelector(".screenshots-grid");
      for (let i = 1; i <= 3; i++) {
        const img = document.createElement("img");
        img.src = `${folderPath}/code${i}.png`;
        img.alt = `Code Screenshot ${i}`;
        img.className = "screenshot-img";
        img.addEventListener("click", function () {
          openImageViewer(this.src);
        });
        grid.appendChild(img);
      }

      contentWrapper.appendChild(previewContainer);
      contentWrapper.appendChild(screenshotsContainer);

      let loaded = false;
      const showContent = () => {
        if (loaded) return;
        loaded = true;
        activityDetails.innerHTML = "";
        activityDetails.appendChild(contentWrapper);
        contentWrapper.style.display = "block";
        contentWrapper.style.animation = "fadeIn 0.3s ease";
      };

      setTimeout(showContent, 1000);
      iframe.onload = () => setTimeout(showContent, 800);
      iframe.onerror = () => {
        activityDetails.innerHTML = `
          <div class="error-container">
            <p class="error-text">⚠️ Failed to load activity</p>
            <p class="error-subtext">Path: ${folderPath}/index.html</p>
          </div>
        `;
      };
    });
  });

  function closeModal() {
    modal.classList.remove("show");
    const iframes = activityDetails.querySelectorAll("iframe");
    iframes.forEach((iframe) => {
      iframe.src = "about:blank";
      iframe.remove();
    });
    activityDetails.innerHTML = "";
    document.body.style.overflow = "auto";
  }

  closeBtn.addEventListener("click", closeModal);

  // Close by clicking outside modal content
  window.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}


// ===== IMAGE LIGHTBOX =====
function initImageLightbox() {
  const images = document.querySelectorAll(".enlargeable");
  const lightbox = document.getElementById("image-lightbox");
  const lightboxImg = lightbox ? lightbox.querySelector("img") : null;
  const closeBtn = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  const backdrop = lightbox ? lightbox.querySelector(".lightbox-backdrop") : null;

  if (!images.length || !lightbox || !lightboxImg || !closeBtn || !backdrop) return;

  const openLightbox = (img) => {
    lightbox.classList.add("active");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || "Enlarged image";
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("active");
    lightboxImg.src = "";
    document.body.style.overflow = "";
  };

  images.forEach((img) => img.addEventListener("click", () => openLightbox(img)));

  closeBtn.addEventListener("click", closeLightbox);
  backdrop.addEventListener("click", closeLightbox);

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("active")) closeLightbox();
  });
}


// ===== IMAGE VIEWER  =====
function openImageViewer(imgSrc) {
  const existingModal = document.querySelector(".image-modal");
  if (existingModal) existingModal.remove();

  const imageModal = document.createElement("div");
  imageModal.className = "image-modal";
  imageModal.innerHTML = `
    <div class="image-modal-content">
      <button class="image-close-btn" aria-label="Close image">&times;</button>
      <img src="${imgSrc}" alt="Screenshot Enlarged" class="modal-image">
    </div>
  `;

  document.body.appendChild(imageModal);

  setTimeout(() => imageModal.classList.add("show"), 10);

  const closeBtn = imageModal.querySelector(".image-close-btn");
  const backdrop = imageModal; 

  const close = () => {
    imageModal.classList.remove("show");
    setTimeout(() => imageModal.remove(), 300);
  };

  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });
}


document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const imageModal = document.querySelector(".image-modal");
    if (imageModal) {
      imageModal.classList.remove("show");
      setTimeout(() => imageModal.remove(), 300);
    }
  }
});


// PROJECT MODALS
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.style.display = "flex";
  modal.style.opacity = "0";
  setTimeout(() => {
    modal.style.transition = "opacity 0.3s ease";
    modal.style.opacity = "1";
  }, 10);
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.style.transition = "opacity 0.3s ease";
  modal.style.opacity = "0";
  setTimeout(() => {
    modal.style.display = "none";
    document.body.style.overflow = "";
  }, 300);
}


window.addEventListener("click", (event) => {
  document.querySelectorAll(".modal").forEach((modal) => {
    if (event.target === modal) closeModal(modal.id);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal").forEach((modal) => {
      if (modal.style.display === "flex") closeModal(modal.id);
    });
  }
});

(() => {


  // WIX PROJECT
  const wixProject = document.getElementById("wix-project");
  const wixModal = document.getElementById("wix-modal");
  const wixClose = wixModal ? wixModal.querySelector(".close") : null;

  if (wixProject && wixModal) {
    wixProject.addEventListener("click", () => {
      wixModal.style.display = "flex";
      document.body.style.overflow = "hidden";
    });
  }
  if (wixClose && wixModal) {
    wixClose.addEventListener("click", () => {
      wixModal.style.display = "none";
      document.body.style.overflow = "auto";
    });
    window.addEventListener("click", (event) => {
      if (event.target === wixModal) {
        wixModal.style.display = "none";
        document.body.style.overflow = "auto";
      }
    });
  }

  
  // POSTER PROJECT
  const posterProject = document.getElementById("poster-project");
  const posterModal = document.getElementById("poster-modal");
  const posterClose = posterModal ? posterModal.querySelector(".close") : null;

  if (posterProject && posterModal) {
    posterProject.addEventListener("click", () => {
      posterModal.style.display = "flex";
      document.body.style.overflow = "hidden";
    });
  }
  if (posterClose && posterModal) {
    posterClose.addEventListener("click", () => {
      posterModal.style.display = "none";
      document.body.style.overflow = "auto";
    });
    window.addEventListener("click", (event) => {
      if (event.target === posterModal) {
        posterModal.style.display = "none";
        document.body.style.overflow = "auto";
      }
    });
  }
})();


/* ===== DARK MODE FUNCTIONALITY  */

document.addEventListener('DOMContentLoaded', function() {
  const darkModeToggle = document.getElementById('darkModeToggle');
  const body = document.body;

 
  const isDarkMode = localStorage.getItem('darkMode') === 'true';
  

  if (isDarkMode) {
    body.classList.add('dark-mode');
    updateToggleIcon(true);
  }

  
  darkModeToggle.addEventListener('click', function() {
    body.classList.toggle('dark-mode');
    const isNowDarkMode = body.classList.contains('dark-mode');
    
   
    localStorage.setItem('darkMode', isNowDarkMode);
    
    // Update the icon
    updateToggleIcon(isNowDarkMode);
  });


  function updateToggleIcon(isDark) {
    const icon = darkModeToggle.querySelector('i');
    if (isDark) {
      icon.classList.remove('fa-moon');
      icon.classList.add('fa-sun');
    } else {
      icon.classList.remove('fa-sun');
      icon.classList.add('fa-moon');
    }
  }


  if (localStorage.getItem('darkMode') === null) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      body.classList.add('dark-mode');
      updateToggleIcon(true);
      localStorage.setItem('darkMode', true);
    }
  }
});

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if (localStorage.getItem('darkMode') === null) {
    const body = document.body;
    if (e.matches) {
      body.classList.add('dark-mode');
    } else {
      body.classList.remove('dark-mode');
    }
  }
});



// GAME SECTION

const gameLaunchBtn = document.getElementById('gameLaunchBtn');
const gameModal = document.getElementById('gameModal');
const gameModalOverlay = document.getElementById('gameModalOverlay');
const gameModalClose = document.getElementById('gameModalClose');
const gameContainer = document.getElementById('gameContainer');

let gameInitialized = false;

// Open game modal
gameLaunchBtn.addEventListener('click', () => {
  gameModal.classList.add('active');
  if (!gameInitialized) {
    initializeGame();
    gameInitialized = true;
  }
});

// Close game modal
gameModalClose.addEventListener('click', () => {
  gameModal.classList.remove('active');
  if (window.gameActive) {
    endGame();
  }
});

gameModalOverlay.addEventListener('click', () => {
  gameModal.classList.remove('active');
  if (window.gameActive) {
    endGame();
  }
});

function initializeGame() {
  gameContainer.innerHTML = `
    <div class="start-screen" id="startScreen">
      <h1>🎯 Catch the Objects</h1>
      <div class="game-rules">
        <p>✅ Green = +10 points</p>
        <p>❌ Red = -5 points</p>
        <p>⚠️ 3 lives to play</p>
      </div>
      <button class="game-start-btn" id="gameStartBtn">START GAME</button>
    </div>

    <div class="game-info" id="gameInfo" style="display: none;">
      <div class="info-item">Score: <span id="scoreValue">0</span></div>
      <div class="info-item">Lives: <span id="livesValue">3</span></div>
    </div>

    <div id="gameArena" style="display: none;"></div>

    <div class="game-over-screen" id="gameOverScreen" style="display: none;">
      <h2>Game Over!</h2>
      <p>Final Score: <span id="finalScore">0</span></p>
      <button class="game-restart-btn" id="gameRestartBtn">PLAY AGAIN</button>
    </div>
  `;

  const gameStartBtn = document.getElementById('gameStartBtn');
  gameStartBtn.addEventListener('click', startGame);
}

function startGame() {
  document.getElementById('startScreen').style.display = 'none';
  document.getElementById('gameInfo').style.display = 'flex';
  document.getElementById('gameArena').style.display = 'block';
  document.getElementById('gameOverScreen').style.display = 'none';

  window.score = 0;
  window.lives = 3;
  window.gameActive = true;

  document.getElementById('scoreValue').textContent = 0;
  document.getElementById('livesValue').textContent = 3;

  createBasket();
  spawnObjects();
}

function createBasket() {
  const gameArena = document.getElementById('gameArena');
  
  if (document.getElementById('basket')) {
    document.getElementById('basket').remove();
  }

  const basket = document.createElement('div');
  basket.id = 'basket';
  basket.style.cssText = `
    position: absolute;
    bottom: 10px;
    left: 50%;
    transform: translateX(-50%);
    width: 70px;
    height: 45px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    border: 2px solid white;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 25px;
    z-index: 10;
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
  `;
  basket.textContent = '🧺';

  gameArena.appendChild(basket);

  gameArena.addEventListener('mousemove', (e) => {
    const rect = gameArena.getBoundingClientRect();
    const x = e.clientX - rect.left;
    basket.style.left = Math.max(35, Math.min(x, rect.width - 35)) + 'px';
  });
}

function spawnObjects() {
  if (!window.gameActive) return;

  const gameArena = document.getElementById('gameArena');
  const object = document.createElement('div');

  const isGood = Math.random() > 0.3;
  const randomX = Math.random() * (gameArena.clientWidth - 40);

  object.style.cssText = `
    position: absolute;
    left: ${randomX}px;
    top: -40px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    z-index: 5;
    background: ${isGood ? 'linear-gradient(135deg, #84fab0, #8fd3f4)' : 'linear-gradient(135deg, #fa709a, #fee140)'};
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  `;

  object.textContent = isGood ? '✅' : '❌';
  gameArena.appendChild(object);

  const speed = 4 + Math.random() * 3;
  let posY = -40;

  const fallInterval = setInterval(() => {
    if (!window.gameActive) {
      clearInterval(fallInterval);
      object.remove();
      return;
    }

    posY += speed;
    object.style.top = posY + 'px';

    const basket = document.getElementById('basket');
    const gameArena = document.getElementById('gameArena');

    if (basket && checkCollision(object, basket, gameArena)) {
      const points = isGood ? 10 : -5;
      window.score += points;
      document.getElementById('scoreValue').textContent = window.score;
      object.remove();
      clearInterval(fallInterval);
      spawnObjects();
      return;
    }

    if (posY > gameArena.clientHeight) {
      if (isGood) {
        window.lives--;
        document.getElementById('livesValue').textContent = window.lives;
        if (window.lives <= 0) {
          endGame();
          return;
        }
      }
      object.remove();
      clearInterval(fallInterval);
      spawnObjects();
    }
  }, 30);
}

function checkCollision(obj, basket, arena) {
  const objRect = obj.getBoundingClientRect();
  const basketRect = basket.getBoundingClientRect();
  const arenaRect = arena.getBoundingClientRect();

  const objX = objRect.left - arenaRect.left;
  const objY = objRect.top - arenaRect.top;
  const basketX = basketRect.left - arenaRect.left;
  const basketY = basketRect.top - arenaRect.top;

  return (
    objX + 40 > basketX &&
    objX < basketX + 70 &&
    objY + 40 > basketY &&
    objY < basketY + 45
  );
}

function endGame() {
  window.gameActive = false;

  const gameArena = document.getElementById('gameArena');
  if (gameArena) {
    gameArena.innerHTML = '';
  }

  document.getElementById('gameInfo').style.display = 'none';
  document.getElementById('gameArena').style.display = 'none';
  document.getElementById('gameOverScreen').style.display = 'flex';
  document.getElementById('finalScore').textContent = window.score;

  const gameRestartBtn = document.getElementById('gameRestartBtn');
  if (gameRestartBtn) {
    gameRestartBtn.addEventListener('click', startGame);
  }
}