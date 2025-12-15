(function () {
  const slider = document.getElementById("slider");
  const slides = Array.from(slider.querySelectorAll(".slide"));
  const prevBtn = slider.querySelector(".prev");
  const nextBtn = slider.querySelector(".next");
  const dotsContainer = document.getElementById("dots");

  let current = 0;
  //точки
  slides.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.dataset.index = i;
    if (i === 0) btn.classList.add("active");
    dotsContainer.appendChild(btn);
  });
  const dots = Array.from(dotsContainer.children);

  function goTo(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }

  function next() {
    goTo(current + 1);
  }
  function prev() {
    goTo(current - 1);
  }

  nextBtn.addEventListener("click", () => {
    next();
  });
  prevBtn.addEventListener("click", () => {
    prev();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", (e) => {
      goTo(Number(e.currentTarget.dataset.index));
    });
  });

  //клавиши влево/вправо
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      next();
    }
    if (e.key === "ArrowLeft") {
      prev();
    }
  });

  //свайп для мобильных
  let startX = 0;
  slider.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });
  slider.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) {
      if (dx < 0) next();
      else prev();
    }
  });
})();
