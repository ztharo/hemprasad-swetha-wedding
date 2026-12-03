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
  // Kalyana Then Nila flute ringtone, played through the original YouTube Short.
  // YouTube's player stays visible and retains its own controls/attribution.
  const musicButton = document.getElementById("music-toggle");
  const musicDock = document.getElementById("youtube-music-dock");
  const musicFrameHost = document.getElementById("youtube-player-frame");
  const closeMusicButton = document.getElementById("close-youtube-music");
  const musicNote = document.getElementById("youtube-music-note");
  const youtubeVideoId = "YbJPEln-FtA";
  let youtubeFrame = null;
  let isYoutubePlaying = false;

  function updateMusicButton(playing) {
    isYoutubePlaying = playing;
    if (!musicButton) return;
    musicButton.setAttribute("aria-pressed",String(playing));
    musicButton.setAttribute("aria-label",playing
      ? "Pause Kalyana Then Nila flute music"
      : "Play Kalyana Then Nila flute music");
    const label = musicButton.querySelector("span");
    if (label) label.textContent = playing ? "MUSIC ON" : "MUSIC";
  }

  function sendYoutubeCommand(command) {
    if (!youtubeFrame?.contentWindow) return;
    youtubeFrame.contentWindow.postMessage(JSON.stringify({
      event:"command",func:command,args:[]
    }),"https://www.youtube-nocookie.com");
  }

  function createYoutubePlayer() {
    if (youtubeFrame || !musicFrameHost) return;
    musicFrameHost.innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.title = "Kalyana Then Nila Flute Ringtone by Sleeep Studio";
    iframe.width = "280";
    iframe.height = "200";
    iframe.loading = "eager";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.src = "https://www.youtube-nocookie.com/embed/" + youtubeVideoId
      + "?autoplay=1&controls=1&playsinline=1&rel=0&loop=1&playlist=" + youtubeVideoId
      + "&enablejsapi=1&origin=" + encodeURIComponent(window.location.origin);
    iframe.addEventListener("load",() => {
      // Autoplay is requested by the iframe as a result of the guest's button tap.
      // Send play as a second attempt once the YouTube player has loaded.
      window.setTimeout(() => sendYoutubeCommand("playVideo"),450);
    },{once:true});
    musicFrameHost.appendChild(iframe);
    youtubeFrame = iframe;
  }

  function startWeddingMusicFromGuestGesture() {
    if (!musicDock) return;
    musicDock.hidden = false;
    createYoutubePlayer();
    sendYoutubeCommand("playVideo");
    updateMusicButton(true);
    if (musicNote) musicNote.textContent =
      "Kalyana Then Nila · Flute Ringtone. If playback does not start, press Play in the YouTube player.";
  }

  function pauseWeddingMusic() {
    sendYoutubeCommand("pauseVideo");
    updateMusicButton(false);
    if (musicNote) musicNote.textContent = "Music paused. Press the music button to resume.";
  }

  openButton.addEventListener("click",() => {
    startWeddingMusicFromGuestGesture();
    closeIntro();
  });
  skipButton.addEventListener("click",() => {
    startWeddingMusicFromGuestGesture();
    closeIntro();
  });

  musicButton?.addEventListener("click",() => {
    if (isYoutubePlaying) pauseWeddingMusic();
    else startWeddingMusicFromGuestGesture();
  });

  closeMusicButton?.addEventListener("click",() => {
    pauseWeddingMusic();
    if (musicDock) musicDock.hidden = true;
    if (youtubeFrame) {
      youtubeFrame.src = "about:blank";
      youtubeFrame.remove();
      youtubeFrame = null;
    }
    if (musicFrameHost) {
      musicFrameHost.innerHTML = '<a class="youtube-open-fallback" href="https://youtube.com/shorts/YbJPEln-FtA" target="_blank" rel="noopener">Open the original flute track on YouTube ↗</a>';
    }
  });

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


  // Resolve missing optional hero crops to the existing mandapam art in the repository root.
  const heroPicture = document.getElementById("hero-background");
  const heroImage = heroPicture?.querySelector("img");
  if (heroImage) {
    heroImage.addEventListener("error", () => {
      heroPicture.querySelectorAll("source").forEach(source => source.removeAttribute("srcset"));
      if (!heroImage.src.endsWith("/pillar-hall-clean.webp")) heroImage.src = "pillar-hall-clean.webp";
    }, { once: true });
  }

  // Optional veena ambience: never autoplay. The guest must explicitly press the music control.
  if (music && musicButton) {
    music.volume = 0.24;
    music.muted = true;
    music.pause();
    musicButton.addEventListener("click",async () => {
      if (music.paused || music.muted) {
        music.muted = false;
        try {
          await music.play();
          reflectMusicState(true);
        } catch (error) {
          music.muted = true;
          reflectMusicState(false);
          const label = musicButton.querySelector("span");
          if (label) label.textContent = "MUSIC UNAVAILABLE";
        }
      } else {
        music.pause();
        music.muted = true;
        reflectMusicState(false);
      }
    });
  }

  // GSAP / ScrollTrigger chapter motion. Native scroll and the IntersectionObserver fallback
  // keep the site functional if the CDN is unavailable.
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const chapterLinks = Array.from(document.querySelectorAll(".chapter-dot"));
  const chapterIds = ["home","invitation","celebrations","venue","gallery","rsvp"];
  function setActiveChapter(id) {
    chapterLinks.forEach(link => link.classList.toggle("is-active",link.dataset.chapter === id));
  }

  if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add("gsap-enhanced");

    // Welcome fades softly into the temple. Existing door panels make the intro feel ceremonial.
    gsap.fromTo(".hero-content",
      {autoAlpha:0,y:22},
      {autoAlpha:1,y:0,duration:1.15,ease:"power2.out",delay:.12}
    );

    // Temple doors part as the guest moves from the opening into the invitation.
    const curtainPanels = gsap.utils.toArray(".temple-curtains span");
    if (curtainPanels.length === 2) {
      gsap.to(curtainPanels[0],{
        xPercent:-105,ease:"none",
        scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}
      });
      gsap.to(curtainPanels[1],{
        xPercent:105,ease:"none",
        scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}
      });
    }

    // Slow background parallax, disabled for reduced-motion visitors.
    gsap.to(".hero-background img",{
      yPercent:13,ease:"none",
      scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1.2}
    });

    // Section chapter content rises gently in a readable sequence.
    const revealSelectors = [
      ".invitation .eyebrow, .invitation h2, .invitation .kolam-divider, .invitation-copy, .couple-lockup, .tamil-blessing, .invitation-date, .invitation .text-link",
      ".journey-copy > *",
      ".section-heading .eyebrow, .section-heading h2, .section-heading .kolam-divider, .section-heading > p:last-child",
      ".countdown-content > *",
      ".family-copy > *",
      ".venue-copy > *",
      ".rsvp-panel > *",
      ".blessing-copy > *"
    ];
    revealSelectors.forEach(selector => {
      gsap.utils.toArray(selector).forEach((element,index) => {
        gsap.fromTo(element,{autoAlpha:0,y:24},{
          autoAlpha:1,y:0,duration:.95,delay:(index%5)*.06,ease:"power2.out",
          scrollTrigger:{trigger:element,start:"top 86%",once:true}
        });
      });
    });

    // Event cards enter in order; the Muhurtham card retains its antique-gold focus.
    gsap.fromTo(".event-card",
      {autoAlpha:0,y:28},
      {autoAlpha:1,y:0,duration:1,ease:"power2.out",stagger:.17,
        scrollTrigger:{trigger:".event-grid",start:"top 78%",once:true}}
    );

    // Kolam dividers draw themselves as their chapter enters view.
    gsap.utils.toArray(".kolam-divider").forEach(divider => {
      ScrollTrigger.create({
        trigger:divider,start:"top 82%",once:true,
        onEnter:()=>divider.classList.add("is-drawn")
      });
    });

    // Gallery photographs are revealed through their arched frames.
    gsap.fromTo(".couple-gallery-grid .gallery-item",
      {autoAlpha:0,clipPath:"inset(82% 0 0 0 round 50% 50% 8px 8px)",scale:1.035},
      {autoAlpha:1,clipPath:"inset(0% 0 0 0 round 48% 48% 8px 8px)",scale:1,
        duration:1.15,ease:"power2.out",stagger:.13,
        scrollTrigger:{trigger:".couple-gallery-grid",start:"top 78%",once:true}}
    );

    // Venue art drifts slightly slower than the copy.
    gsap.to(".venue-visual img",{
      yPercent:8,ease:"none",
      scrollTrigger:{trigger:".venue-section",start:"top bottom",end:"bottom top",scrub:1}
    });

    // Final brass lamps light in sequence as the closing blessing arrives.
    ScrollTrigger.create({
      trigger:".blessings-section",start:"top 72%",once:true,
      onEnter:()=>document.querySelector(".final-lamp-row")?.classList.add("is-lit")
    });

    // Chapter indicator tracks the current section.
    chapterIds.forEach(id => {
      const section = document.getElementById(id);
      if (!section) return;
      ScrollTrigger.create({
        trigger:section,start:"top 45%",end:"bottom 45%",
        onEnter:()=>setActiveChapter(id),
        onEnterBack:()=>setActiveChapter(id)
      });
    });
    ScrollTrigger.refresh();
  } else {
    // Lightweight fade-up fallback; reduced-motion users receive content without parallax.
    const fadeTargets = document.querySelectorAll(
      ".invitation,.journey-copy,.section-heading,.event-card,.countdown-content,.family-copy,.venue-copy,.venue-visual,.gallery-item,.rsvp-panel,.blessing-copy"
    );
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const motionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            motionObserver.unobserve(entry.target);
          }
        });
      },{threshold:.12});
      fadeTargets.forEach(element => { element.classList.add("reveal"); motionObserver.observe(element); });
    } else fadeTargets.forEach(element => element.classList.add("is-visible"));
    const lamps = document.querySelector(".final-lamp-row");
    if (lamps && "IntersectionObserver" in window) {
      const lampObserver = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          lamps.classList.add("is-lit");
          lampObserver.disconnect();
        }
      },{threshold:.4});
      lampObserver.observe(lamps);
    }
  }

  // Keep manual chapter navigation and the active state keyboard-accessible.
  chapterLinks.forEach(link => link.addEventListener("click",() => setActiveChapter(link.dataset.chapter)));

})();