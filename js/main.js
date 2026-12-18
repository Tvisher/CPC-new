const firstScreenBg = document.querySelector(".first-screen__bg");
const changeImage = (sliderEl) => {
  const currentSlide = sliderEl.slides[sliderEl.activeIndex];
  if (currentSlide) {
    const slideImage = currentSlide.querySelector("img");
    if (slideImage) {
      const imagePath = slideImage.getAttribute("src");
      firstScreenBg.style.backgroundImage = `url(${imagePath})`;
    }
  }
};

const mainSlider = new Swiper(".first-screen__slider", {
  spaceBetween: 40,
  speed: 800,
  // loop: 1,
  pagination: {
    el: ".swiper-pagination",
    type: "bullets",
    clickable: 1,
  },
  on: {
    init(swiper) {
      changeImage(swiper);
    },
    activeIndexChange(swiper) {
      changeImage(swiper);
    },
  },
});

const leftMenuInner = document.querySelector(".left-menu__content");
const bodyEl = document.querySelector("body");
const leftMenu = document.querySelector(".left-menu");
document.addEventListener("click", (e) => {
  const target = e.target;
  if (
    bodyEl.classList.contains("menu-open") &&
    !target.closest(".left-menu__content")
  ) {
    leftMenu.classList.remove("open");
    leftMenuInner.classList.remove("open");
    bodyEl.classList.remove("menu-open");
    return;
  }
  if (target.closest(".left-menu") || target.closest(".left-menu__btn._mob")) {
    leftMenu.classList.toggle("open");
    leftMenuInner.classList.toggle("open");
    bodyEl.classList.toggle("menu-open");
    if (leftMenu.classList.contains("open")) {
      history.pushState({ menuOpen: true }, "");
    }
    return;
  }

  if (target.closest(".next-arrow")) {
    mainSlider.slideNext(800);
  }
  if (target.closest(".prev-arrow")) {
    mainSlider.slidePrev(800);
  }


});

const header = document.querySelector("header.header");
const fixedHeader = document.querySelector(".fixed-header");
if (header && fixedHeader) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      fixedHeader.classList.toggle("show", !entry.isIntersecting);
    },
    { threshold: 0 },
  );

  observer.observe(header);
}

$(".nav-menu__item .open-arrow").on("click", function () {
  const innerMenu = $(this)
    .parents(".nav-menu__item")
    .find(".nav-menu__submenu-wrapper");
  $(this).toggleClass("open");
  innerMenu.slideToggle("slow", function () { });
});

window.addEventListener("popstate", function (event) {
  const openedMemu = document.querySelector(".left-menu__content.open");
  if (openedMemu) {
    leftMenu.classList.remove("open");
    leftMenuInner.classList.remove("open");
    bodyEl.classList.remove("menu-open");
    if (history.state && history.state.menuOpen) {
      history.back();
    }
  }
});

const filterParams = {};
$(document).ready(function () {
  $(".select-item").each(function () {
    const placeholder = $(this).attr("placeholder");
    filterParams[`${$(this).attr("name")}`] = "";
    $(this).select2({
      minimumResultsForSearch: -1,
      placeholder: placeholder,
    });

    $(this).on("select2:select", function (e) {
      filterParams[`${$(this).attr("name")}`] = e.target.value;
      submitFilters();
    });
  });
});

const datePicker = new AirDatepicker(".datepicker-range", {
  isMobile: true,
  autoClose: true,
  range: true,
  multipleDatesSeparator: " - ",
  onSelect({ formattedDate }) {
    if (formattedDate.length > 1) {
      filterParams.date = formattedDate;
      submitFilters();
    }
  },
});
if (datePicker) {
  filterParams.date = [];
}

const resetFilter = document.querySelector(".filter-reset");
if (resetFilter) {
  resetFilter.addEventListener("click", (e) => {
    if (datePicker) {
      datePicker.clear();
    }
    $(".select-item").val(null).trigger("change");

    Object.keys(filterParams).forEach((key) => {
      filterParams[key] = key === "date" ? [] : "";
    });

    // надо дописать логику сброса формы поиска...

    submitFilters();
  });
}

function submitFilters() {
  console.log(filterParams);

  window.history.replaceState(
    null,
    '',
    window.location.pathname
  );

  let urlSect = (window.location.origin + window.location.pathname).split('/')
    .filter(Boolean)
    .pop();

  $.ajax({
    url: '/ajax/sectArticlesFilter.php',
    type: 'POST',
    dataType: 'json',
    data: {
      filterParams,
      urlSect: urlSect
    },
    success: function (data) {
      $('.articles').html(data["articles"]);

      if (filterParams["reset"] != "yes") {
        $(".sect_art").attr('data-allpages', data["sectpages"]);
        $('.sect_art').addClass('sect_art_filter').removeClass('sect_art');
      }
      else {
        $(".sect_art_filter").attr('data-allpages', data["sectpages"]);
        $('.sect_art_filter').addClass('sect_art').removeClass('sect_art_filter');
        $(".sect_art").show();
      }

      if (data["buttonsect"] == "N") {
        $(".sect_art").hide();
        $(".sect_art_filter").hide();
      }

      /*console.log(data["elemsect"]);
       console.log(data["sectpages"]);*/

    },
    error: function (xhr, status, error) {
      console.error('Ошибка AJAX:', error);
    }
  });

}
const articleSlider = new Swiper(".article-content__slider-el", {
  spaceBetween: 40,
  slidesPerView: 1,
  speed: 800,
  loop: 1,
  pagination: {
    el: ".article-content__slider-el .swiper-pagination",
    type: "bullets",
    clickable: 1,
  },
  navigation: {
    nextEl: ".article-content__slider-el .swiper-button-next",
    prevEl: ".article-content__slider-el .swiper-button-prev",
  },
});

Fancybox.bind("[data-fancybox]", {
  Carousel: {
    formatCaption: (carouselRef, slide) => {
      console.log(slide);

      return `${slide.caption ? slide.caption : ""}<a class='caption-link' target='_blank' download href='${slide.src}'>Скачать оригинал</a>`;
    },
  },
});

$("[data-toggle-item]").on("click", function () {
  const innerItem = $(this)
    .parents(".geography-toggle-item")
    .find(".geography-toggle-item__body");
  $(this).toggleClass("open");
  innerItem.slideToggle("slow", function () { });
});



const ecoinformerSlider = new Swiper(".ecoinformer__slider", {
  spaceBetween: 24,
  speed: 800,
  slidesPerView: 1,
  loop: 1,
  navigation: {
    nextEl: '.ecoinformer__slider-wrapper .swiper-button-next',
    prevEl: '.ecoinformer__slider-wrapper .swiper-button-prev',
  },
  breakpoints: {
    1280: {
      slidesPerView: 4,
    },

    1120: {
      slidesPerView: 3,
    },

    768: {
      slidesPerView: 2,
    },
  }
});


document.addEventListener('DOMContentLoaded', () => {
  const blocks = document.querySelectorAll('[data-calculation-block]');

  blocks.forEach(block => {
    const progressLine = block.querySelector('[data-progress-line]');
    const maxValItem = block.querySelector('[data-max-value]');
    const limitingValElem = block.querySelector('[data-limiting-value]');
    const progressMore = block.querySelector('[data-progress-more]')
    if (!progressLine || !maxValItem || !limitingValElem) return;

    const maxValue = parseFloat(maxValItem.getAttribute('data-max-value'));
    const limitingValue = parseFloat(limitingValElem.getAttribute('data-limiting-value'));

    if (isNaN(maxValue) || isNaN(limitingValue) || limitingValue === 0) return;

    let percentage = (maxValue / limitingValue) * 100;

    if (percentage > 100) {
      percentage = 100;
      progressMore.classList.add('active');
    }
    progressLine.style.width = `${percentage}%`;
  });
});

const letterSlider = document.querySelector('.letter-slider');
if (letterSlider) {
  const lettersSliderInit = new Swiper(letterSlider, {
    spaceBetween: 15,
    speed: 800,
    slidesPerView: 'auto',
  });

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (target.closest('.letter-item.has-items')) {
      const currentLetter = target.closest('.letter-item');
      const prevActiveLetter = document.querySelector('.letter-item.active');
      prevActiveLetter && prevActiveLetter.classList.remove('active');
      currentLetter.classList.add('active');
      letterSlider.setAttribute('data-selected-letter', currentLetter.getAttribute('data-letter'));
    }
  })
}




document.querySelectorAll('[data-history]').forEach((widget) => {
  const buttons = [...widget.querySelectorAll('[data-history-year]')];
  const events = [...widget.querySelectorAll('[data-history-event]')];
  const empty = widget.querySelector('[data-history-empty]');
  const track = widget.querySelector('.history-years');
  const previous = widget.querySelector('[data-history-prev]');
  const next = widget.querySelector('[data-history-next]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const refreshOverflow = () => track.classList.toggle('can-drag', track.scrollWidth > track.clientWidth);
  refreshOverflow();
  new ResizeObserver(refreshOverflow).observe(track);

  let drag = null;
  let suppressClick = false;
  track.addEventListener('pointerdown', event => {
    suppressClick = false;
    if (event.pointerType !== 'mouse' || event.button !== 0 || track.scrollWidth <= track.clientWidth) return;
    drag = { id: event.pointerId, x: event.clientX, left: track.scrollLeft };
    event.target.setPointerCapture(event.pointerId);
  });
  track.addEventListener('pointermove', event => {
    if (event.pointerId !== drag?.id) return;
    const delta = event.clientX - drag.x;
    if (!suppressClick && Math.abs(delta) < 5) return;
    suppressClick = true;
    track.classList.add('is-dragging');
    track.scrollLeft = drag.left - delta;
  });
  const endDrag = event => {
    if (event.pointerId !== drag?.id) return;
    drag = null;
    track.classList.remove('is-dragging');
  };
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) track.addEventListener(type, endDrag);
  track.addEventListener('click', event => {
    if (!suppressClick || event.detail === 0) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }, true);
  let selected = 0;
  const select = (index, scroll = true) => {
    if (!buttons.length) return;
    selected = Math.max(0, Math.min(index, buttons.length - 1));
    const active = buttons[selected];
    const year = active.dataset.historyYear;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === selected)));
    let found = false;
    events.forEach((event) => { const show = event.dataset.historyEvent === year; event.hidden = !show; found ||= show; });
    empty.hidden = found;
    previous.disabled = selected === 0;
    next.disabled = selected === buttons.length - 1;
    if (scroll) track.scrollTo({ left: active.offsetLeft - (track.clientWidth - active.offsetWidth) / 2, behavior: motion.matches ? 'instant' : 'smooth' });
  };
  buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
  previous.addEventListener('click', () => select(selected - 1));
  next.addEventListener('click', () => select(selected + 1));
  track.addEventListener('keydown', (event) => {
    const target = {
      ArrowLeft: selected - 1, ArrowRight: selected + 1, Home: 0, End: buttons.length - 1
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target);
    buttons[selected]?.focus({ preventScroll: true });
  });
  select(Math.max(0, buttons.findIndex((x) => x.getAttribute('aria-pressed') === 'true')), false);
});