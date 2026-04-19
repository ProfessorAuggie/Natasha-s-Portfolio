lucide.createIcons();

const themeToggleDesktop = document.getElementById('theme-toggle-desktop');
const themeToggleMobile = document.getElementById('theme-toggle-mobile');
const htmlElement = document.documentElement;

function toggleTheme() {
  htmlElement.classList.toggle('dark');
  if (htmlElement.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
}

themeToggleDesktop.addEventListener('click', toggleTheme);
themeToggleMobile.addEventListener('click', toggleTheme);

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('bg-white/80', 'dark:bg-bgDark/80', 'backdrop-blur-xl', 'shadow-sm', 'py-4', 'border-b', 'border-slate-200/50', 'dark:border-slate-800/50');
    navbar.classList.remove('bg-transparent', 'py-6');
  } else {
    navbar.classList.remove('bg-white/80', 'dark:bg-bgDark/80', 'backdrop-blur-xl', 'shadow-sm', 'py-4', 'border-b', 'border-slate-200/50', 'dark:border-slate-800/50');
    navbar.classList.add('bg-transparent', 'py-6');
  }
});

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  menuIcon.classList.toggle('hidden');
  closeIcon.classList.toggle('hidden');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  });
});

const startDate = new Date(2026, 0);
const currentDate = new Date();
const totalMonths = (currentDate.getFullYear() - startDate.getFullYear()) * 12 + (currentDate.getMonth() - startDate.getMonth()) + 1;

if (totalMonths > 0) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  let durationStr = '';
  if (years > 0) durationStr += `${years} yr${years > 1 ? 's' : ''} `;
  if (months > 0) durationStr += `${months} mo${months > 1 ? 's' : ''}`;

  const durationElement = document.getElementById('current-job-duration');
  if (durationElement && durationStr.trim() !== '') {
    durationElement.textContent = `· ${durationStr.trim()}`;
  }
}

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  root: null,
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

const words = document.querySelectorAll('.rotating-text span');
let currentWordIndex = 0;

function rotateText() {
  const currentWord = words[currentWordIndex];
  const nextWordIndex = (currentWordIndex + 1) % words.length;
  const nextWord = words[nextWordIndex];

  currentWord.classList.remove('active');
  currentWord.classList.add('out');

  nextWord.classList.remove('out');
  nextWord.classList.add('active');

  setTimeout(() => {
    currentWord.classList.remove('out');
  }, 500);

  currentWordIndex = nextWordIndex;
}

words.forEach((word, index) => {
  if (index !== 0) word.classList.remove('active');
});
setInterval(rotateText, 2500);

const cursor = document.querySelector('.custom-cursor');
const cursorFollower = document.querySelector('.custom-cursor-follower');
const interactiveElements = document.querySelectorAll('a, button, .interactive-element, img[onclick]');

if (cursor && cursorFollower && window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    setTimeout(() => {
      cursorFollower.style.left = e.clientX + 'px';
      cursorFollower.style.top = e.clientY + 'px';
    }, 80);
  });

  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('hovering');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('hovering');
    });
  });
}

const sliderContainer = document.getElementById('slider-container');
const sliderLeft = document.getElementById('slider-left');
const sliderRight = document.getElementById('slider-right');

if (sliderContainer && sliderLeft && sliderRight) {
  const scrollAmount = 300;

  sliderLeft.addEventListener('click', () => {
    sliderContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  sliderRight.addEventListener('click', () => {
    sliderContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });

  let autoSlideInterval;

  const startAutoSlide = () => {
    autoSlideInterval = setInterval(() => {
      if (sliderContainer.scrollLeft + sliderContainer.clientWidth >= sliderContainer.scrollWidth - 10) {
        sliderContainer.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        sliderContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }, 3000);
  };

  const stopAutoSlide = () => {
    clearInterval(autoSlideInterval);
  };

  startAutoSlide();

  const sliderWrapper = sliderContainer.parentElement;
  sliderWrapper.addEventListener('mouseenter', stopAutoSlide);
  sliderWrapper.addEventListener('mouseleave', startAutoSlide);
  sliderContainer.addEventListener('touchstart', stopAutoSlide);
  sliderContainer.addEventListener('touchend', startAutoSlide);
}

const imageModal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
const closeModalBtn = document.getElementById('close-modal');

window.openModal = function(src, alt) {
  modalImage.src = src;
  modalImage.alt = alt;
  imageModal.classList.remove('hidden');
  imageModal.classList.add('flex');

  setTimeout(() => {
    imageModal.classList.remove('opacity-0');
    modalImage.classList.remove('scale-95');
    modalImage.classList.add('scale-100');
  }, 10);

  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  imageModal.classList.add('opacity-0');
  modalImage.classList.remove('scale-100');
  modalImage.classList.add('scale-95');

  setTimeout(() => {
    imageModal.classList.add('hidden');
    imageModal.classList.remove('flex');
    modalImage.src = '';
  }, 300);

  document.body.style.overflow = '';
};

if (closeModalBtn && imageModal) {
  closeModalBtn.addEventListener('click', closeModal);
  imageModal.addEventListener('click', (e) => {
    if (e.target === imageModal) {
      closeModal();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !imageModal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

const resumeModal = document.getElementById('resume-modal');
const resumeModalContent = document.getElementById('resume-modal-content');
const closeResumeBtn = document.getElementById('close-resume-modal');

window.openResumeModal = function(triggerEvent) {
  if (triggerEvent && triggerEvent.preventDefault) triggerEvent.preventDefault();

  resumeModal.classList.remove('hidden');
  resumeModal.classList.add('flex');

  setTimeout(() => {
    resumeModal.classList.remove('opacity-0');
    resumeModalContent.classList.remove('scale-95');
    resumeModalContent.classList.add('scale-100');
  }, 10);

  document.body.style.overflow = 'hidden';
};

const closeResumeModal = () => {
  resumeModal.classList.add('opacity-0');
  resumeModalContent.classList.remove('scale-100');
  resumeModalContent.classList.add('scale-95');

  setTimeout(() => {
    resumeModal.classList.add('hidden');
    resumeModal.classList.remove('flex');
  }, 300);

  document.body.style.overflow = '';
};

if (closeResumeBtn && resumeModal) {
  closeResumeBtn.addEventListener('click', closeResumeModal);
  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) {
      closeResumeModal();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !resumeModal.classList.contains('hidden')) {
      closeResumeModal();
    }
  });
}