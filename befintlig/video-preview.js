document.addEventListener("DOMContentLoaded", function () {

  if (!window.Vimeo || !window.Vimeo.Player) {
    console.error("Vimeo Player API kunde inte laddas.");
    return;
  }

  const cards = document.querySelectorAll(".video-card");
  const videos = [];
  let hasUserGesture = false;

  cards.forEach(function (card) {

    const iframe = card.querySelector("[data-video-preview]");
    if (!iframe) return;

    const player = new Vimeo.Player(iframe);

    const video = {
      card: card,
      player: player,
      visibility: 0,
      hovered: false,
      active: false,
      unmuted: false
    };

    videos.push(video);

    // Ljudlöst från början
    player.setMuted(true).catch(() => {});

    // Hover på dator
    card.addEventListener("mouseenter", function () {
      video.hovered = true;
      updateVideos();
    });

    card.addEventListener("mouseleave", function () {
      video.hovered = false;
      updateVideos();
    });

  });

  function applyAudio(video, shouldUnmute) {
    const targetMuted = !(shouldUnmute && hasUserGesture);

    if (video.unmuted === !targetMuted) {
      return Promise.resolve();
    }

    return video.player.setMuted(targetMuted)
      .then(() => {
        video.unmuted = !targetMuted;
      })
      .catch(() => {
        // Fallback om webbläsaren blockerar ljud
        return video.player.setMuted(true).then(() => {
          video.unmuted = false;
        }).catch(() => {});
      });
  }

  // Prioritera den video som syns mest
  function updateVideos() {

    let selected = null;
    let highestScore = 0.55;

    videos.forEach(function (video) {
      const score = video.hovered ? 2 : video.visibility;
      if (score > highestScore) {
        highestScore = score;
        selected = video;
      }
    });

    videos.forEach(function (video) {

      if (video === selected) {

        if (!video.active) {
          video.active = true;

          // Starta alltid säkert (tyst om ingen interaktion skett än), slå sedan på ljud om tillåtet
          video.player.setMuted(true)
            .then(() => {
              video.unmuted = false;
              return video.player.play();
            })
            .then(() => applyAudio(video, true))
            .catch(() => {
              video.active = false;
            });
        } else {
          applyAudio(video, true);
        }

      } else {

        applyAudio(video, false);

        if (video.active) {
          video.active = false;
          video.player.pause().catch(() => {});
        }

      }

    });

  }

  // Lås upp ljud efter första klick/pek/tangenttryck på sidan
  function unlockAudio() {
    hasUserGesture = true;
    updateVideos();
  }

  document.addEventListener("pointerdown", unlockAudio, { once: true });
  document.addEventListener("keydown", unlockAudio, { once: true });

  // Scrollavkänning
  const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {
      const video = videos.find(v => v.card === entry.target);
      if (video) {
        video.visibility = entry.isIntersecting
          ? entry.intersectionRatio
          : 0;
      }
    });

    updateVideos();

  }, {
    threshold: [0, 0.25, 0.5, 0.55, 0.75, 1]
  });

  videos.forEach(function (video) {
    observer.observe(video.card);
  });

  // Pausa och mutea när besökaren lämnar webbläsarfliken
  document.addEventListener("visibilitychange", function () {

    if (document.hidden) {
      videos.forEach(function (video) {
        video.active = false;
        video.unmuted = false;
        video.player.setMuted(true).catch(() => {});
        video.player.pause().catch(() => {});
      });
    } else {
      updateVideos();
    }

  });

});
