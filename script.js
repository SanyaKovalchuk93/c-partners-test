(function () {
  'use strict';

  const tabBtns       = document.querySelectorAll('.tab-btn');
  const tabContents   = document.querySelectorAll('.tab-content');
  const openBtn       = document.getElementById('openCardsBtn');
  const timerEl       = document.getElementById('timer');
  const timerBlock    = document.getElementById('timerBlock');
  const popupOverlay  = document.getElementById('popupOverlay');
  const popupClose    = document.getElementById('popupClose');
  const popupTitle    = document.getElementById('popupTitle');
  const popupDesc     = document.getElementById('popupDesc');
  const popupIcon     = document.getElementById('popupIcon');
  const prevBtn       = document.getElementById('prevBtn');
  const nextBtn       = document.getElementById('nextBtn');
  const carouselTrack = document.getElementById('carouselTrack');

  const desktopCards  = document.querySelectorAll('.cards-desktop .card');
  const mobileCards   = document.querySelectorAll('.carousel-track .card');

  let cardsOpened  = false;
  let timeLeft     = 10;
  let timerInterval = null;
  let mobileIndex  = 0;
  const TOTAL      = mobileCards.length;

  const cardData = [
    {
      icon: '🏆',
      title: 'Emblem of Valor',
      desc: 'This legendary emblem has been awarded to only 47 champions throughout history. To hold it is to carry the weight of generations.',
    },
    {
      icon: '💎',
      title: 'Arcane Crystal',
      desc: 'Only 333 of these crystals exist across all known realms. Each contains a fragment of primordial magic capable of bending reality.',
    },
    {
      icon: '🗿',
      title: 'Shadow Relic',
      desc: 'Excavated from ruins of the sunken city of Karathas, this relic predates known civilizations. None have unlocked its full mystery.',
    },
  ];

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + target).classList.add('active');
    });
  });

  function startTimer() {
    updateTimer();
    timerInterval = setInterval(() => {
      timeLeft--;
      updateTimer();
      if (timeLeft <= 3) timerEl.classList.add('urgent');
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        hideTimer();
        revealCards();
      }
    }, 1000);
  }

  function updateTimer() {
    timerEl.textContent = timeLeft;
  }

  function stopTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    hideTimer();
  }

  function hideTimer() {
    timerBlock.classList.add('hidden');
  }

  function revealCards() {
    if (cardsOpened) return;
    cardsOpened = true;
    stopTimer();

    openBtn.disabled = true;
    openBtn.textContent = 'Cards Revealed ✓';

    desktopCards.forEach((card, i) => {
      setTimeout(() => {
        card.classList.add('flipped');
        card.style.cursor = 'default';
      }, i * 350);
    });

    mobileCards.forEach((card, i) => {
      setTimeout(() => {
        card.classList.add('flipped');
        card.style.cursor = 'default';
      }, i * 350);
    });
  }

  openBtn.addEventListener('click', revealCards);

  function openPopup(index) {
    const d = cardData[index];
    popupIcon.textContent  = d.icon;
    popupTitle.textContent = d.title;
    popupDesc.textContent  = d.desc;
    popupOverlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  function closePopup() {
    popupOverlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  desktopCards.forEach(card => {
    card.addEventListener('click', () => {
      if (cardsOpened) openPopup(+card.dataset.index);
    });
  });

  mobileCards.forEach(card => {
    card.addEventListener('click', () => {
      if (cardsOpened) openPopup(+card.dataset.index);
    });
  });

  popupClose.addEventListener('click', closePopup);
  popupOverlay.addEventListener('click', e => { if (e.target === popupOverlay) closePopup(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopup(); });

  function updateCarousel() {
    const vw = carouselTrack.parentElement.offsetWidth;
    carouselTrack.style.transform = `translateX(${-mobileIndex * vw}px)`;
    prevBtn.disabled = mobileIndex === 0;
    nextBtn.disabled = mobileIndex === TOTAL - 1;
  }

  prevBtn.addEventListener('click', () => {
    if (mobileIndex > 0) { mobileIndex--; updateCarousel(); }
  });

  nextBtn.addEventListener('click', () => {
    if (mobileIndex < TOTAL - 1) { mobileIndex++; updateCarousel(); }
  });

  window.addEventListener('resize', () => {
    updateCarousel();
  });

  updateCarousel();
  startTimer();

})();
