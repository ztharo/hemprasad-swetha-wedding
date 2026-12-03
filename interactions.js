(() => {
  const intro = document.getElementById("invitation-intro");
  const openButton = document.getElementById("open-invitation");
  const skipButton = document.getElementById("skip-intro");
  document.body.classList.add("intro-active");
  function closeIntro() {
    if (!intro || intro.classList.contains("closing")) return;
    intro.classList.add("closing");
    window.setTimeout(() => {
      intro.remove();
      document.body.classList.remove("intro-active");
    }, 850);
  }
  openButton.addEventListener("click", closeIntro);
  skipButton.addEventListener("click", closeIntro);

  const events = [
    {title:"Engagement",date:"13 DECEMBER 2026",time:"6:30 PM",start:"20261213T183000",description:"A joyful promise and the beginning of our celebrations."},
    {title:"Reception",date:"13 DECEMBER 2026",time:"7:30 PM",start:"20261213T193000",description:"An evening of warmth, laughter and togetherness."},
    {title:"Wedding Muhurtham",date:"14 DECEMBER 2026",time:"6:00 AM",start:"20261214T060000",description:"The sacred moment when we begin our life together."}
  ];
  const modal = document.getElementById("event-modal");
  const closeModalButton = document.getElementById("close-event-modal");
  let selectedEvent = null;
  let lastCard = null;
  function openEvent(index,card) {
    selectedEvent = events[index];
    if (!selectedEvent) return;
    lastCard = card;
    document.getElementById("event-modal-title").textContent = selectedEvent.title;
    document.getElementById("event-modal-date").textContent = selectedEvent.date + " · " + selectedEvent.time;
    document.getElementById("event-modal-description").textContent = selectedEvent.description;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
    closeModalButton.focus();
  }
  function closeEvent() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
    if (lastCard) lastCard.focus();
  }
  document.querySelectorAll(".event-card[data-event-index]").forEach(card => {
    card.addEventListener("click",() => openEvent(Number(card.dataset.eventIndex),card));
    card.addEventListener("keydown",event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openEvent(Number(card.dataset.eventIndex),card);
      }
    });
  });
  closeModalButton.addEventListener("click",closeEvent);
  modal.addEventListener("click",event => { if (event.target === modal) closeEvent(); });
  document.addEventListener("keydown",event => { if (event.key === "Escape" && modal.classList.contains("open")) closeEvent(); });

  function escapeIcs(value) {
    const slash = String.fromCharCode(92);
    return value.split(slash).join(slash+slash).split(",").join(slash+",").split(";").join(slash+";").split(String.fromCharCode(10)).join(slash+"n");
  }
  document.getElementById("event-add-calendar").addEventListener("click",() => {
    if (!selectedEvent) return;
    const address = "Anandha SengamalaThayar Thirumana Mandapam, Thiruvanthipuram, Tamil Nadu, India";
    const stamp = new Date().toISOString().replaceAll("-","").replaceAll(":","").split(".")[0] + "Z";
    const lines = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Hemprasad and Swetha//Wedding Invitation//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT",
      "UID:hemprasad-swetha-"+selectedEvent.start+"@wedding-invitation","DTSTAMP:"+stamp,"DTSTART;TZID=Asia/Kolkata:"+selectedEvent.start,
      "SUMMARY:"+escapeIcs(selectedEvent.title+" — Hemprasad & Swetha"),"DESCRIPTION:"+escapeIcs(selectedEvent.description),
      "LOCATION:"+escapeIcs(address),"END:VEVENT","END:VCALENDAR"];
    const newline = String.fromCharCode(13,10);
    const url = URL.createObjectURL(new Blob([lines.join(newline)],{type:"text/calendar;charset=utf-8"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = selectedEvent.title.split(" ").join("-")+"-Hemprasad-Swetha.ics";
    document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
  });

  document.getElementById("share-invitation").addEventListener("click",async () => {
    const payload = {title:"Hemprasad & Swetha — Wedding Invitation",text:"You are warmly invited to celebrate with us on 13–14 December 2026 in Thiruvanthipuram, Tamil Nadu.",url:window.location.href};
    const button = document.getElementById("share-invitation");
    const original = button.innerHTML;
    try {
      if (navigator.share) await navigator.share(payload);
      else {
        await navigator.clipboard.writeText(payload.url);
        button.innerHTML = '<span class="share-symbol">✓</span><span>LINK COPIED</span>';
        window.setTimeout(() => button.innerHTML = original,2200);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        try {
          await navigator.clipboard.writeText(payload.url);
          button.innerHTML = '<span class="share-symbol">✓</span><span>LINK COPIED</span>';
          window.setTimeout(() => button.innerHTML = original,2200);
        } catch { window.prompt("Copy your wedding invitation link:",payload.url); }
      }
    }
  });

  const revealItems = document.querySelectorAll(".invitation,.journey-copy,.event-card,.countdown-content,.family-copy,.venue-copy,.venue-visual,.gallery-item,.rsvp-panel,.blessing-copy");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:0.12});
    revealItems.forEach(item => { item.classList.add("reveal"); observer.observe(item); });
  } else revealItems.forEach(item => item.classList.add("is-visible"));

  // Cinematic cross-fading photo slideshow.
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const slideDots = Array.from(document.querySelectorAll(".slide-dot"));
  const slideCounter = document.getElementById("slide-counter");
  const previousSlide = document.getElementById("slide-previous");
  const nextSlide = document.getElementById("slide-next");
  const slideToggle = document.getElementById("slide-toggle");
  let currentSlide = 0;
  let slideTimer = null;
  let slideshowPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slideDuration = 6800;

  function showSlide(index) {
    if (!heroSlides.length) return;
    currentSlide = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((slide,i) => {
      slide.classList.toggle("is-active", i === currentSlide);
      slide.setAttribute("aria-hidden", i === currentSlide ? "false" : "true");
    });
    slideDots.forEach((dot,i) => {
      const active = i === currentSlide;
      dot.classList.toggle("is-active",active);
      if (active) dot.setAttribute("aria-current","true");
      else dot.removeAttribute("aria-current");
    });
    if (slideCounter) slideCounter.textContent = String(currentSlide + 1).padStart(2,"0") + " / " + String(heroSlides.length).padStart(2,"0");
  }
  function stopSlideshowTimer() {
    if (slideTimer) window.clearInterval(slideTimer);
    slideTimer = null;
  }
  function startSlideshowTimer() {
    stopSlideshowTimer();
    if (slideshowPaused || document.hidden || heroSlides.length < 2) return;
    slideTimer = window.setInterval(() => showSlide(currentSlide + 1),slideDuration);
  }
  function setSlideshowPaused(paused) {
    slideshowPaused = paused;
    if (slideToggle) {
      slideToggle.textContent = paused ? "▶" : "Ⅱ";
      slideToggle.setAttribute("aria-label",paused ? "Play slideshow" : "Pause slideshow");
    }
    if (paused) stopSlideshowTimer();
    else startSlideshowTimer();
  }
  if (heroSlides.length) {
    showSlide(0);
    previousSlide?.addEventListener("click",() => { showSlide(currentSlide - 1); startSlideshowTimer(); });
    nextSlide?.addEventListener("click",() => { showSlide(currentSlide + 1); startSlideshowTimer(); });
    slideDots.forEach(dot => dot.addEventListener("click",() => {
      showSlide(Number(dot.dataset.goSlide));
      startSlideshowTimer();
    }));
    slideToggle?.addEventListener("click",() => setSlideshowPaused(!slideshowPaused));
    document.addEventListener("visibilitychange",() => {
      if (document.hidden) stopSlideshowTimer();
      else startSlideshowTimer();
    });
    startSlideshowTimer();
  }

})();