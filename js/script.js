
document.addEventListener("DOMContentLoaded", function () {
  // Global object to hold all project and experience data
  window.allProjects = window.allProjects || {};

  // Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const body = document.body;

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = body.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      body.setAttribute("data-theme", newTheme);
      themeIcon.className =
        newTheme === "dark" ? "fas fa-moon" : "fas fa-sun";
      localStorage.setItem("theme", newTheme);
      updateStoryTextColor(newTheme);
    });
  }

  // Load saved theme
  const savedTheme = localStorage.getItem("theme") || "dark";
  body.setAttribute("data-theme", savedTheme);
  if (themeIcon) {
    themeIcon.className = savedTheme === "dark" ? "fas fa-moon" : "fas fa-sun";
  }
  // Initial call to set text color based on loaded theme
  updateStoryTextColor(savedTheme);

  // Function to update story section text color based on theme
  function updateStoryTextColor(theme) {
    const storyParagraphs = document.querySelectorAll(".story-paragraph");
    const storyListItems = document.querySelectorAll(".story-card ul li");
    const textColor = theme === "dark" ? "#ffffff" : "#1e293b"; // Darker for light mode
    
    storyParagraphs.forEach(p => p.style.color = textColor);
    storyListItems.forEach(li => li.style.color = textColor);
  }
  
  // Language Toggle
  const languageSelector = document.getElementById("languageSelector");

  function updateLanguage(lang) {
    document
      .querySelectorAll("[data-fr], [data-en], [data-ar]")
      .forEach((element) => {
        if (element.hasAttribute(`data-${lang}`)) {
          if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
            element.placeholder = element.getAttribute(`data-${lang}`);
          } else {
            element.textContent = element.getAttribute(`data-${lang}`);
          }
        }
      });
    body.style.direction = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("language", lang);
  }

  if (languageSelector) {
    languageSelector.addEventListener("change", (e) => {
      updateLanguage(e.target.value);
    });

    const savedLang = localStorage.getItem("language") || "fr";
    languageSelector.value = savedLang;
    updateLanguage(savedLang);
  }

  // Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const navMenu = document.querySelector(".nav-menu");

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  // Set active class on nav link based on current page
  const currentPath = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-link").forEach((link) => {
    if (
      link.getAttribute("href") === currentPath ||
      (currentPath === "" && link.getAttribute("href") === "index.html")
    ) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // CV Modal Logic
  const cvDownloadBtn = document.getElementById("cvDownloadBtn");
  const cvModal = document.getElementById("cvModal");
  const closeCvModal = document.getElementById("closeCvModal");

  if (cvDownloadBtn && cvModal && closeCvModal) {
    cvDownloadBtn.addEventListener("click", function (e) {
      e.preventDefault();
      cvModal.classList.add("active"); // Use classList.add for consistency
      document.body.style.overflow = "hidden";
    });

    closeCvModal.addEventListener("click", function () {
      cvModal.classList.remove("active"); // Use classList.remove for consistency
      document.body.style.overflow = "";
    });

    cvModal.addEventListener("click", function (e) {
      if (e.target === cvModal) {
        cvModal.classList.remove("active"); // Use classList.remove for consistency
        document.body.style.overflow = "";
      }
    });
  }
  
  // Certificats data (moved from experience.js)
  const certificateData = {
    'certif-elearning': {
      image: 'https://drive.google.com/thumbnail?id=1Ud-Lli7uBKFZ33bgzx05ZGOBgUt52j3c&sz=w500',
      title: { fr: 'Certificat de Stage - Plateforme E-Learning', en: 'Internship Certificate - E-Learning Platform', ar: 'شهادة تدريب - منصة تعليم إلكتروني' }
    },
    'certif-menupro': {
      image: 'https://drive.google.com/thumbnail?id=1sWIZcgpvY7DU3tskBNorlkkcysyOmsJ-&sz=w500',
      title: { fr: 'Certificat de Stage - MenuPro', en: 'Internship Certificate - MenuPro', ar: 'شهادة تدريب - MenuPro' }
    }

  };

  // Gestion des certificats (moved from experience.js)
  document.querySelectorAll(".view-certificate-btn").forEach(button => {
    button.addEventListener("click", function(e) {
      e.preventDefault();
      const certId = this.getAttribute("data-certificate-id");

      const certData = certificateData[certId];
      
      if (certData && certData.image) {
          // Display certificate as image in gallery
          const currentLang = localStorage.getItem('language') || 'fr';
          const title = certData.title ? certData.title[currentLang] : 'Certificat';
          window.openImageGallery([certData.image], 0, title);

      } else {
          showNotification('Certificat non disponible.', 'error');
      }
    });
  });

  // Function to open screenshots gallery
  window.openScreenshots = function(projectId) {
      console.log('openScreenshots called with projectId:', projectId);
      const project = window.allProjects[projectId];
      if (!project || !project.screenshots || project.screenshots.length === 0) {
          console.error("No screenshots found for project:", projectId);
          showNotification('Aucune capture d\'écran disponible.', 'info');
          return;
      }
      const title = project.title ? project.title[localStorage.getItem('language') || 'fr'] : "Captures d'écran";
      console.log('Calling openImageGallery with images:', project.screenshots, 'and title:', title);
      window.openImageGallery(project.screenshots, 0, title);
  };

  // Fonction pour ouvrir les démos
  window.openDemo = function(projectId, videoIndex = 0) {
      const project = window.allProjects[projectId];
      if (!project) {
          console.error("Project data not found for ID:", projectId);
          window.showNotification('Démo non disponible.', 'error');
          return;
      }

      let actualDemoUrl = project.demoUrl;
      let demoType = project.demoType;

      if (project.demoType === 'video' && project.allVideos && project.allVideos[videoIndex]) {
          actualDemoUrl = project.allVideos[videoIndex];
      }

      if (demoType === 'image' && project.screenshots && project.screenshots.length > 0) {
          window.openScreenshots(projectId);
          return;
      }
      
      const demoModal = document.getElementById("demoModal");
      const demoTitle = document.getElementById("demoTitle");
      const demoContainer = document.getElementById("demoContainer");
      const currentLang = localStorage.getItem("language") || "fr";

      if (!demoModal || !demoTitle || !demoContainer) {
          console.error("One or more demo modal elements not found.");
          showNotification('Erreur: Composants de la démo introuvables.', 'error');
          return;
      }

      demoTitle.textContent = project.title ? project.title[currentLang] : "Démo Live";
      demoContainer.innerHTML = '';

      if (demoType === 'video') {
          // Handle video playback for Google Drive and regular URLs
          if (actualDemoUrl.includes('drive.google.com')) {
              // For Google Drive /preview URLs, use an iframe

              const iframeElement = document.createElement('iframe');
              iframeElement.src = actualDemoUrl;
              iframeElement.style.width = '100%';
              iframeElement.style.height = '100%';
              iframeElement.style.minHeight = '600px';

              iframeElement.style.border = 'none';
              iframeElement.setAttribute('allowfullscreen', '');
              iframeElement.setAttribute('allow', 'autoplay');
              demoContainer.appendChild(iframeElement);
          } else {
              // For non-Google Drive URLs, use HTML5 video player
              const videoElement = document.createElement('video');
              videoElement.controls = true;
              videoElement.autoplay = false;
              videoElement.style.width = '100%';
              videoElement.style.height = '100%';
              videoElement.style.maxHeight = '600px';
              videoElement.style.objectFit = 'contain';
              videoElement.src = actualDemoUrl;

              demoContainer.appendChild(videoElement);
          }
      } else if (demoType === 'iframe') {
          const iframeElement = document.createElement('iframe');
          iframeElement.src = actualDemoUrl;
          iframeElement.style.width = '100%';
          iframeElement.style.height = '100%';
          iframeElement.style.border = 'none';
          iframeElement.setAttribute('allowfullscreen', '');
          demoContainer.appendChild(iframeElement);
      } else if (demoType === 'external') {
          window.open(actualDemoUrl, '_blank');
          return;
      } else {
          demoContainer.innerHTML = `
              <div class="demo-placeholder">
                  <i class="fas fa-tools"></i>
                  <h3><span data-fr="Démo en Préparation" data-en="Demo in Preparation" data-ar="العرض قيد الإعداد">Démo en Préparation</span></h3>
                  <p><span data-fr="La démo live de ce projet sera bientôt disponible." data-en="The live demo of this project will be available soon." data-ar="سيكون العرض المباشر لهذا المشروع متاحًا قريبًا.">La démo live de ce projet sera bientôt disponible.</span></p>
                  <div style="margin-top: 2rem;">
                      <i class="fas fa-clock" style="font-size: 2rem; color: var(--primary-color);"></i>
                      <p><span data-fr="Démo en cours de développement..." data-en="Demo under development..." data-ar="العرض قيد التطوير...">Démo en cours de développement...</span></p>
                  </div>
              </div>
          `;
      }

      demoModal.classList.add("active");
      document.body.style.overflow = "hidden";
  };

  // Function to open project details modal
  window.openProjectDetails = function(projectId) {
      console.log(`Opening project details for: ${projectId}`);

      const project = window.allProjects[projectId];
      if (!project || !project.details) {
          console.error("Project details not found for project:", projectId);
          showNotification('Détails du projet non disponibles.', 'error');
          return;
      }

      const projectDetailsModal = document.getElementById("projectDetailsModal");
      const projectDetailsLogo = projectDetailsModal.querySelector('.project-details-logo');
      const projectDetailsTitle = document.getElementById("projectDetailsTitle");
      const projectDetailsDescription = document.getElementById("projectDetailsDescription");
      const projectDetailFeatures = document.getElementById("projectDetailFeatures");
      const projectDetailTechnologies = document.getElementById("projectDetailTechnologies");
      const projectDetailChallenges = document.getElementById("projectDetailChallenges");
      const currentLang = localStorage.getItem("language") || "fr";

      // Validate all required elements exist
      const requiredElements = [
          projectDetailsModal, projectDetailsLogo, projectDetailsTitle, 
          projectDetailsDescription, projectDetailFeatures, 
          projectDetailTechnologies, projectDetailChallenges
      ];
      
      if (requiredElements.some(el => !el)) {
          console.error("One or more project details modal elements not found.");
          showNotification('Erreur: Composants des détails du projet introuvables.', 'error');
          return;
      }

      // Clear previous logo
      projectDetailsLogo.innerHTML = '';

      // Predefined logo paths for known projects
      const projectLogoPaths = {
          'client-management': 'https://drive.google.com/thumbnail?id=1MmMeufcK9q6uMraAhSKMYPA-DvCEKKA0&sz=w500',
          'sales-management': 'https://drive.google.com/thumbnail?id=1DMvfAvKv9uZtY9j8OCnpL-ctm3s-0Jvt&sz=w500',
          'mexicano-food-branding': 'https://drive.google.com/thumbnail?id=1NLsZ8yFk30QpdEdzgEe_IsKUGH7pKOoW&sz=w500',
          'doctor-appointment': 'https://drive.google.com/thumbnail?id=1TQjrgOug_vByKrYCsWiD7ActQBM8oGM8&sz=w500',
          'fitness-app': 'https://drive.google.com/thumbnail?id=1Sairjw1mDrOQkdjPX_R3RjnIdDLvrPBq&sz=w500',
          'valentino-blender': 'https://drive.google.com/thumbnail?id=1XfiVgMBNJEu857YqiE5GmQo-KizHs7z8&sz=w500',
          'unity-game': 'img/2D Game.png',
          'ai-elearning': 'https://drive.google.com/thumbnail?id=12EfeHTP5p0SKgRZMomt3EF7xL-RmOmCO&sz=w500',
          'menu-pro': 'https://drive.google.com/thumbnail?id=1hcwZxXXsghUOmIONt45usftlI2Krfjmb&sz=w500'
      };

      // Determine logo source
      let logoSrc = null;
      
      // First, check if project has an explicit logoPath
      if (project.logoPath) {
          logoSrc = project.logoPath;
      } 
      // Then, check predefined logo paths
      else if (projectLogoPaths[projectId]) {
          logoSrc = projectLogoPaths[projectId];
      }
      // Find the project card and logo
      else {
          const projectCard = document.querySelector(`.project-card .project-title[data-fr="${project.title.fr}"]`);
          const originalLogo = projectCard ? projectCard.closest('.project-card').querySelector('.project-logo img') : null;
          
          if (originalLogo) {
              logoSrc = originalLogo.src;
          }
      }

      // Add logo if available
      if (logoSrc) {
          const logoImg = document.createElement('img');
          
          // Create a promise to handle image loading
          const imageLoadPromise = new Promise((resolve, reject) => {
              logoImg.onload = () => {
                  console.log('Logo loaded successfully:', logoSrc);
                  resolve();
              };
              logoImg.onerror = () => {
                  console.warn('Failed to load logo:', logoSrc);
                  logoImg.src = 'img/default-project-logo.png'; // Fallback to default logo
                  resolve();
              };
          });

          logoImg.src = logoSrc;
          logoImg.alt = `Logo ${project.title[currentLang]}`;
          
          // Add loading class for potential CSS animations
          projectDetailsLogo.classList.add('logo-loading');
          
          // Append logo and remove loading class when loaded
          imageLoadPromise.then(() => {
              projectDetailsLogo.appendChild(logoImg);
              projectDetailsLogo.classList.remove('logo-loading');
          });
      } else {
          console.warn('No logo found for the project');
          
          // Create a default logo
          const defaultLogoImg = document.createElement('img');
          defaultLogoImg.src = 'img/default-project-logo.png'; // Add a default logo path
          defaultLogoImg.alt = `Logo ${project.title[currentLang]}`;
          projectDetailsLogo.appendChild(defaultLogoImg);
      }

      // Set title
      projectDetailsTitle.textContent = project.title[currentLang];

      // Set description
      projectDetailsDescription.textContent = project.details[currentLang];

      // Set features
      if (project.features && project.features[currentLang]) {
          projectDetailFeatures.innerHTML = project.features[currentLang]
              .map(feature => `<li>${feature}</li>`)
              .join('');
      } else {
          projectDetailFeatures.innerHTML = '<li>Aucune fonctionnalité détaillée disponible.</li>';
      }

      // Set technologies
      if (project.technologies && project.technologies[currentLang]) {
          projectDetailTechnologies.innerHTML = project.technologies[currentLang]
              .map(tech => `<li>${tech}</li>`)
              .join('');
      } else {
          projectDetailTechnologies.innerHTML = '<li>Aucune technologie détaillée disponible.</li>';
      }

      // Set challenges
      projectDetailChallenges.textContent = project.challenges ? project.challenges[currentLang] : 
          "Aucun défi spécifique n'a été identifié pour ce projet.";

      // Show the modal
      projectDetailsModal.classList.add("active");
      document.body.style.overflow = "hidden";
      projectDetailsModal.scrollTop = 0; // Scroll to top when opened

      console.log('Project Details Modal Updated Successfully');
  };

  // Fonction pour précharger les images des captures d'écran (can remain as it is)
  function preloadScreenshots() {
      Object.values(window.allProjects).forEach(project => {
          if (project.screenshots) {
              project.screenshots.forEach(screenshotPath => {
                  const img = new Image();
                  img.src = screenshotPath;
              });
          }
      });
  }

  // Précharger les images au chargement de la page
  window.addEventListener('load', preloadScreenshots);

  // Close modals with Escape key (updated to remove certificateModal references)
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      const activeModals = [
        document.getElementById("cvModal"),
        document.getElementById("imageGalleryModal"),
        document.getElementById("videoModal"),
        document.getElementById("demoModal"),
        document.getElementById("projectDetailsModal"),
      ].filter(modal => modal && modal.classList.contains("active"));

      if (activeModals.length > 0) {
        closeModal(activeModals[0].id); // Close the topmost active modal
      }
    }
  });

  // Generic function to close modals
  window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "";
      // Pause any playing video when closing demo or video modal
      if (modalId === "demoModal") {
        const videoElement = document.querySelector("#demoContainer video");
        if (videoElement) {
          videoElement.pause();
          videoElement.src = ""; // Clear video source
          videoElement.remove();
        }
      } else if (modalId === "videoModal") {
        const videoPlayer = document.getElementById("videoPlayer");
        if (videoPlayer) {
          videoPlayer.pause();
          videoPlayer.src = ""; // Clear video source
        }
      }
    }
  };

  // Update existing modal close listeners to use the new closeModal function
  const demoModal = document.getElementById("demoModal");
  if (demoModal) {
    demoModal.querySelector(".close").addEventListener("click", () => closeModal("demoModal"));
  }

  const projectDetailsModal = document.getElementById("projectDetailsModal");
  if (projectDetailsModal) {
      projectDetailsModal.querySelector(".close").addEventListener("click", () => closeModal("projectDetailsModal"));
  }

  // Image Gallery Modal Logic (updated to use global functions)
  const imageGalleryModal = document.getElementById("imageGalleryModal");
  if (imageGalleryModal) {
    const closeImageGalleryModal = imageGalleryModal.querySelector(".close");

    if (closeImageGalleryModal) {
      closeImageGalleryModal.addEventListener("click", () => {
        closeModal("imageGalleryModal");
      });
    }
  }

  // Video Modal Logic (already uses videoModal.style.display and videoPlayer.pause/src reset)
  const videoModal = document.getElementById("videoModal");
  if (videoModal) {
      videoModal.querySelector(".close").addEventListener("click", () => closeModal("videoModal"));
  }

  // Close modals by clicking outside (updated to remove certificateModal references)
  window.addEventListener("click", (e) => {
      const activeModals = [
        document.getElementById("cvModal"),
        document.getElementById("imageGalleryModal"),
        document.getElementById("videoModal"),
        document.getElementById("demoModal"),
        document.getElementById("projectDetailsModal"),
      ].filter(modal => modal && modal.classList.contains("active"));

      // Only close if the click is outside the topmost active modal
      if (activeModals.length > 0 && e.target === activeModals[0]) {
        closeModal(activeModals[0].id);
      }
  });

  // Global variables for image gallery and demo/details
  let currentImageGallery = [];
  let currentImageGalleryIndex = 0;
  let currentGalleryTitle = "";
  
  // Function to open image gallery
  window.openImageGallery = function(images, startIndex = 0, title = "Captures d'écran") {
    currentImageGallery = images;
    currentImageGalleryIndex = startIndex;
    currentGalleryTitle = title;

    const imageGalleryModal = document.getElementById("imageGalleryModal");
    const galleryImage = document.getElementById("galleryImage");
    const imageCounter = document.getElementById("imageCounter");
    const modalTitle = document.getElementById("modalTitle");

    if (!imageGalleryModal || !galleryImage || !imageCounter || !modalTitle) {
        console.error("One or more image gallery elements not found.");
        showNotification('Erreur: Composants de la galerie d\'images introuvables.', 'error');
        return;
    }

    if (currentImageGallery.length > 0) {
      modalTitle.textContent = currentGalleryTitle;
      galleryImage.src = currentImageGallery[currentImageGalleryIndex];
      imageCounter.textContent = `${currentImageGalleryIndex + 1} / ${currentImageGallery.length}`;
      imageGalleryModal.classList.add("active");
      document.body.style.overflow = "hidden";
    } else {
      showNotification('Aucune image à afficher.', 'info');
    }
  };

  // Function to change image in gallery
  window.changeGalleryImage = function(direction) {
    if (currentImageGallery.length === 0) return;

    currentImageGalleryIndex = (
      currentImageGalleryIndex + direction + currentImageGallery.length
    ) % currentImageGallery.length;
    document.getElementById("galleryImage").src = currentImageGallery[currentImageGalleryIndex];
    document.getElementById("imageCounter").textContent = `${currentImageGalleryIndex + 1} / ${currentImageGallery.length}`;
  };

  // Add event listeners for gallery navigation buttons
  const prevImageBtn = document.getElementById("prevImage");
  const nextImageBtn = document.getElementById("nextImage");

  if (prevImageBtn) {
    prevImageBtn.addEventListener("click", () => window.changeGalleryImage(-1));
  }
  if (nextImageBtn) {
    nextImageBtn.addEventListener("click", () => window.changeGalleryImage(1));
  }

  // Smooth Scrolling for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      // Ensure it's a valid ID selector and not just '#'
      if (targetId.length > 1) {
        try {
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
            if (navMenu) {
              navMenu.classList.remove("active");
            }
          }
        } catch (error) {
          console.error("Could not scroll to element:", error);
        }
      }
    });
  });

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  document.querySelectorAll(".fade-in, .fade-in-up").forEach((el) => {
    observer.observe(el);
  });

  // LinkedIn QR Code Generation
  const qrCodeElement = document.getElementById("linkedin-qrcode");
  if (qrCodeElement) {
    const linkedinUrl = "https://www.linkedin.com/in/amira-ben-cheikh-181550308/";
    new QRCode(qrCodeElement, {
      text: linkedinUrl,
      width: 120,
      height: 120,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H,
    });
  }

  // Gestion du formulaire de contact
// Gestion du formulaire de contact - Version avec débogage complet
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  // Initialiser EmailJS
  (function() {
    emailjs.init("1EjATADN7EqT9Ud0j");
    console.log("✅ EmailJS initialisé avec User ID: 1EjATADN7EqT9Ud0j");
  })();

  contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    console.log("📧 Formulaire soumis, début de l'envoi...");
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
    
    // Récupérer les valeurs du formulaire
    const templateParams = {
      from_name: document.getElementById('name').value.trim(),
      from_email: document.getElementById('email').value.trim(),
      subject: document.getElementById('subject').value.trim(),
      message: document.getElementById('message').value.trim(),
    };
    
    console.log("📝 Paramètres du formulaire:", templateParams);
    console.log("🔧 Service ID: service_xiln5qq");
    console.log("📄 Template ID: template_ggshlnc");
    
    // Validation basique
    if (!templateParams.from_name || !templateParams.from_email || 
        !templateParams.subject || !templateParams.message) {
      console.error("❌ Validation échouée: tous les champs sont requis");
      showNotification('Veuillez remplir tous les champs.', 'error');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
      return;
    }
    
    // Envoyer l'email
    emailjs.send('service_xiln5qq', 'template_ggshlnc', templateParams)
      .then(function(response) {
        console.log('✅ SUCCESS!', response.status, response.text);
        console.log('📬 Email envoyé avec succès à amirabencheikhbelkacem@gmail.com');
        showNotification('Message envoyé avec succès ! Je vous répondrai bientôt.', 'success');
        contactForm.reset();
      })
      .catch(function(error) {
        console.error('❌ ERREUR EmailJS:', error);
        console.error('Status:', error.status);
        console.error('Text:', error.text);
        
        let errorMessage = 'Erreur lors de l\'envoi du message.';
        let debugInfo = '';
        
        switch(error.status) {
          case 412:
            errorMessage = 'Erreur de configuration EmailJS. Veuillez reconnecter votre compte Gmail.';
            debugInfo = 'Le compte Gmail nécessite une reconnexion. Allez sur dashboard.emailjs.com';
            break;
          case 400:
            errorMessage = 'Données du formulaire invalides.';
            debugInfo = 'Vérifiez que les noms de variables du template correspondent: from_name, from_email, subject, message';
            break;
          case 401:
            errorMessage = 'Erreur d\'authentification EmailJS.';
            debugInfo = 'Vérifiez votre User ID: 1EjATADN7EqT9Ud0j';
            break;
          case 404:
            errorMessage = 'Service ou template introuvable.';
            debugInfo = 'Vérifiez service_xiln5qq et template_ggshlnc sur dashboard.emailjs.com';
            break;
          default:
            errorMessage = `Erreur ${error.status}: ${error.text}`;
        }
        
        console.error('💡 Info de débogage:', debugInfo);
        showNotification(errorMessage, 'error');
        
        // Afficher une notification supplémentaire avec l'info de débogage
        setTimeout(() => {
          if (debugInfo) {
            showNotification(debugInfo, 'info');
          }
        }, 3000);
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        console.log("🔄 Bouton réinitialisé");
      });
  });
}

function showNotification(message, type = 'info') {
  // Supprimer les notifications existantes du même type
  document.querySelectorAll(`.notification.${type}`).forEach(n => n.remove());
  
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  
  const icons = {
    success: 'check-circle',
    error: 'exclamation-circle',
    info: 'info-circle'
  };
  
  notification.innerHTML = `
    <i class="fas fa-${icons[type]}"></i>
    <span>${message}</span>
  `;
  
  const colors = {
    success: '#4CAF50',
    error: '#f44336',
    info: '#2196F3'
  };
  
  Object.assign(notification.style, {
    position: 'fixed',
    top: '20px',
    right: '20px',
    padding: '15px 25px',
    borderRadius: '8px',
    color: 'white',
    zIndex: '10000',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    transform: 'translateX(120%)',
    transition: 'transform 0.3s ease-in-out',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    maxWidth: '400px',
    background: colors[type],
    fontSize: '14px',
    fontFamily: 'Arial, sans-serif'
  });
  
  document.body.appendChild(notification);
  
  setTimeout(() => notification.style.transform = 'translateX(0)', 100);
  
  setTimeout(() => {
    notification.style.transform = 'translateX(120%)';
    setTimeout(() => notification.remove(), 300);
  }, type === 'info' ? 7000 : 5000); // Info messages stay longer
}
});
