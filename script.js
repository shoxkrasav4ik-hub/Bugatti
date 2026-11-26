
const carData = [
  {
    id: "divo",
    name: "Bugatti Divo",
    type: "coupe",
    body: "Kupe",
    img: "images/Divo.jpg",
    engine: "8.0L W16",
    fuel: "22.5 L / 100 km",
    gearbox: "7 pog‘onali DCT",
    price: 85000000000,
    power: "1 500 ot kuchi",
    speed: "380 km/soat",
    drive: "To‘liq uzatma (AWD)",
    seats: "2",
    year: "2019",
    trims: [{name:"Divo standard",price:85000000000}]
  },
  {
    id: "chiron",
    name: "Bugatti Chiron",
    type: "coupe",
    body: "Kupe",
    img: "images/Chiron.jpg",
    engine: "8.0L W16",
    fuel: "21.5 L / 100 km",
    gearbox: "7 pog‘onali DCT",
    price: 42000000000,
    power: "1 500 ot kuchi",
    speed: "420 km/soat",
    drive: "To‘liq uzatma (AWD)",
    seats: "2",
    year: "2016",
    trims: [{name:"Chiron",price:42000000000}]
  },
  {
    id: "mistral",
    name: "Bugatti Mistral",
    type: "roadster",
    body: "Roadster",
    img: "images/Mistral.jpg",
    engine: "8.0L W16",
    fuel: "22.0 L / 100 km",
    gearbox: "7 pog‘onali DCT",
    price: 65000000000,
    power: "1 600 ot kuchi",
    speed: "420 km/soat",
    drive: "To‘liq uzatma (AWD)",
    seats: "2",
    year: "2024",
    trims: [{name:"Mistral",price:65000000000}]
  },
  {
    id: "la-noire",
    name: "La Voiture Noire",
    type: "coupe",
    body: "Grand Touring kupe",
    img: "images/la-Noire.jpg",
    engine: "8.0L W16",
    fuel: "22.5 L / 100 km",
    gearbox: "7 pog‘onali DCT",
    price: 180000000000,
    power: "1 500 ot kuchi",
    speed: "420 km/soat",
    drive: "To‘liq uzatma (AWD)",
    seats: "2",
    year: "2019",
    trims: [{name:"La Voiture Noire",price:180000000000}]
  },
  {
    id: "veyron",
    name: "Bugatti Veyron",
    type: "coupe",
    body: "Kupe",
    img: "images/Veyron.jpg",
    engine: "8.0L W16",
    fuel: "24.0 L / 100 km",
    gearbox: "7 pog‘onali DSG",
    price: 28000000000,
    power: "1 001 ot kuchi",
    speed: "407 km/soat",
    drive: "To‘liq uzatma (AWD)",
    seats: "2",
    year: "2005",
    trims: [{name:"Veyron 16.4",price:28000000000}]
  },
  {
    id: "bolide",
    name: "Bugatti Bolide",
    type: "coupe",
    body: "Trek uchun kupe",
    img: "images/Bolide.jpg",
    engine: "8.0L W16",
    fuel: "Trek konfiguratsiyasi",
    gearbox: "7 pog‘onali DCT",
    price: 70000000000,
    power: "1 600 ot kuchi",
    speed: "500 km/soat",
    drive: "To‘liq uzatma (AWD)",
    seats: "2",
    year: "2024",
    trims: [{name:"Bolide",price:70000000000}]
  },
  {
    id: "centodieci",
    name: "Bugatti Centodieci",
    type: "coupe",
    body: "Kupe",
    img: "images/Centodieci.jpg",
    engine: "8.0L W16",
    fuel: "22.5 L / 100 km",
    gearbox: "7 pog‘onali DCT",
    price: 95000000000,
    power: "1 600 ot kuchi",
    speed: "380 km/soat",
    drive: "To‘liq uzatma (AWD)",
    seats: "2",
    year: "2022",
    trims: [{name:"Centodieci",price:95000000000}]
  },
  {
    id: "eb110",
    name: "Bugatti EB110",
    type: "coupe",
    body: "Kupe",
    img: "images/EB110.jpg",
    engine: "3.5L V12",
    fuel: "20.0 L / 100 km",
    gearbox: "6 pog‘onali mexanik",
    price: 18000000000,
    power: "560 ot kuchi",
    speed: "342 km/soat",
    drive: "To‘liq uzatma (AWD)",
    seats: "2",
    year: "1991",
    trims: [{name:"EB110 GT",price:18000000000}]
  }
];

const formatUZS = value => new Intl.NumberFormat("uz-UZ").format(value) + " so‘m";
const getCar = id => carData.find(car => car.id === id);

function renderCars(list = carData) {
  const $grid = $("#carGrid").empty();

  list.forEach((car, index) => {
    const $item = $(`
      <div class="col-md-6 col-xl-3 car-item reveal"
           data-type="${car.type}">

        <article class="car-card" data-id="${car.id}">

          <div class="car-image">
            <span class="car-number">0${index + 1}</span>

            <img
              src="${car.img}"
              alt="${car.name}"
              loading="lazy"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
            >

            <span class="image-placeholder" style="display:none">
              IMAGE NOT FOUND
            </span>
          </div>

          <div class="car-info">
            <span class="car-category">${car.body}</span>

            <h3>${car.name}</h3>

            <div class="car-specs">
              <div>
                <span>DVIGATEL</span>
                <strong>${car.engine}</strong>
              </div>

              <div>
                <span>YOQILG‘I</span>
                <strong>${car.fuel}</strong>
              </div>

              <div>
                <span>UZATMА</span>
                <strong>${car.gearbox}</strong>
              </div>

              <div>
                <span>YIL</span>
                <strong>${car.year}</strong>
              </div>
            </div>

            <div class="car-card-bottom">
              <span class="car-price">
                ${formatUZS(car.price)}
              </span>

              <button class="details-btn" data-car="${car.id}">
                Batafsil ↗
              </button>
            </div>
          </div>

        </article>
      </div>
    `);

    $grid.append($item);
  });

  observeReveals();
  initTilt();
}

function renderSelects() {
  const options = carData.map(car => `<option value="${car.id}">${car.name}</option>`).join("");
  $("#compareOne, #compareTwo").html(options);
  $("#compareTwo").val(carData[1].id);
  $("#contactModel").append(carData.map(car => `<option value="${car.id}">${car.name}</option>`).join(""));
  renderComparison();
}

function renderComparison() {
  const first = getCar($("#compareOne").val());
  const second = getCar($("#compareTwo").val());
  if (!first || !second) return;
  $("#compareNameOne").text(first.name);
  $("#compareNameTwo").text(second.name);
  const rows = [
    ["Kuzov turi", first.body, second.body],
    ["Dvigatel", first.engine, second.engine],
    ["Quvvat", first.power, second.power],
    ["Yoqilg‘i sarfi", first.fuel, second.fuel],
    ["Uzatmalar qutisi", first.gearbox, second.gearbox],
    ["Maksimal tezlik", first.speed, second.speed],
    ["Uzatma", first.drive, second.drive],
    ["Ishlab chiqarilgan yil", first.year, second.year],
    ["Narxi", formatUZS(first.price), formatUZS(second.price)]
  ];
  $("#compareBody").html(rows.map(row => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`).join(""));
}

function openCarModal(id) {
  const car = getCar(id);

  if (!car) return;

  $("#modalTitle").text(car.name);

  const trims = car.trims.map(trim => `
    <div class="trim-row">
      <span>${trim.name}</span>
      <strong>${formatUZS(trim.price)}</strong>
    </div>
  `).join("");

  $("#modalBody").html(`
    <div class="modal-car-visual">
      <img
        src="${car.img}"
        alt="${car.name}"
        style="width:100%;height:100%;object-fit:cover"
        onerror="this.style.display='none'"
      >
    </div>

    <p class="text-secondary small">
      Quyidagi ko‘rsatkichlar namuna tariqasida keltirilgan.
    </p>

    <div class="detail-specs">
      <div><span>KUZOV</span><strong>${car.body}</strong></div>
      <div><span>DVIGATEL</span><strong>${car.engine}</strong></div>
      <div><span>QUVVAT</span><strong>${car.power}</strong></div>
      <div><span>YOQILG‘I SARFI</span><strong>${car.fuel}</strong></div>
      <div><span>UZATMALAR QUTISI</span><strong>${car.gearbox}</strong></div>
      <div><span>MAKS. TEZLIK</span><strong>${car.speed}</strong></div>
      <div><span>UZATMA</span><strong>${car.drive}</strong></div>
      <div><span>O‘RINDIQ</span><strong>${car.seats} ta</strong></div>
      <div><span>MODEL YILI</span><strong>${car.year}</strong></div>
    </div>

    <h5 class="h6 mt-4 mb-3">Komplektatsiyalar</h5>

    <div class="trim-list">
      ${trims}
    </div>
  `);

  bootstrap.Modal
    .getOrCreateInstance(document.getElementById("carModal"))
    .show();
}

// jQuery filter tabs
$("#carFilters").on("click", ".filter-btn", function () {
  const filter = $(this).data("filter");
  $(".filter-btn").removeClass("active");
  $(this).addClass("active");
  $(".car-item").each(function () {
    const match = filter === "all" || $(this).data("type") === filter;
    $(this).toggleClass("is-hidden", !match);
    if (match) $(this).find(".reveal").addClass("visible");
  });
});
$("#carGrid").on("click", ".details-btn", function () { openCarModal($(this).data("car")); });
$("#compareOne, #compareTwo").on("change", renderComparison);

// Reveal observer: scroll paytida elementlar navbatma-navbat ko‘rinadi.
let revealObserver;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    $(".reveal").addClass("visible");
    return;
  }
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const siblings = [...entry.target.parentElement.children];
        const delay = Math.max(0, siblings.indexOf(entry.target)) * 70;
        entry.target.style.transitionDelay = `${Math.min(delay, 350)}ms`;
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal:not(.visible)").forEach(el => revealObserver.observe(el));
}

// 3D tilt and glow follow effect
function initTilt() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  document.querySelectorAll(".car-card").forEach(card => {
    if (card.dataset.tiltReady) return;
    card.dataset.tiltReady = "true";
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.transform = `perspective(900px) rotateX(${(0.5-y)*7}deg) rotateY(${(x-0.5)*8}deg)`;
      card.style.setProperty("--glow-x", `${x*100}%`);
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}

// Canvas: responsive particles + pointer-reactive light streaks.
(function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  const ctx = canvas.getContext("2d");
  let width, height, particles = [], pointer = {x: .5, y: .5};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({length: Math.min(95, Math.floor(width/13))}, () => ({
      x: Math.random()*width, y: Math.random()*height,
      vx: (Math.random()-.5)*.35, vy: (Math.random()-.5)*.35,
      r: Math.random()*1.5+.3, a: Math.random()*.5+.12
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    const px = pointer.x*width, py = pointer.y*height;
    // Subtle radial glow follows the mouse.
    const glow = ctx.createRadialGradient(px, py, 0, px, py, Math.max(width*.36, 220));
    glow.addColorStop(0, "rgba(185,162,122,.10)");
    glow.addColorStop(1, "rgba(185,162,122,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, width, height);
    // Perspective light lanes.
    ctx.save();
    ctx.translate(width*.66, height*.67);
    ctx.rotate(-.16 + (pointer.x-.5)*.035);
    for (let i=0; i<8; i++) {
      const offset = i*32 + (pointer.y-.5)*18;
      const grad = ctx.createLinearGradient(-width, offset, width, offset);
      grad.addColorStop(0, "rgba(185,162,122,0)");
      grad.addColorStop(.55, `rgba(185,162,122,${.018+i*.003})`);
      grad.addColorStop(1, "rgba(185,162,122,0)");
      ctx.strokeStyle = grad; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-width, offset); ctx.lineTo(width, offset); ctx.stroke();
    }
    ctx.restore();
    particles.forEach(p => {
      if (!reducedMotion) { p.x += p.vx; p.y += p.vy; }
      if (p.x<0) p.x=width; if (p.x>width) p.x=0;
      if (p.y<0) p.y=height; if (p.y>height) p.y=0;
      const dx = p.x-px, dy = p.y-py, dist = Math.sqrt(dx*dx+dy*dy);
      const alpha = p.a + Math.max(0, 1-dist/190)*.35;
      ctx.fillStyle = `rgba(220,211,192,${alpha})`;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
      if (dist<145) {
        ctx.strokeStyle = `rgba(185,162,122,${(1-dist/145)*.14})`;
        ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(px,py); ctx.stroke();
      }
    });
    if (!reducedMotion) requestAnimationFrame(draw);
  }
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", e => { pointer.x=e.clientX/innerWidth; pointer.y=e.clientY/innerHeight; }, {passive:true});
  resize(); draw();
})();

// Navbar sticky state, progress marker and subtle parallax.
function onScroll() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? scrollTop/maxScroll : 0;
  $("#siteNav").toggleClass("scrolled", scrollTop > 40);
  $("#progressBar").css("width", `${progress*100}%`);
  $(".progress-car").css("left", `${progress*100}%`);
  if (scrollTop < window.innerHeight) {
    $("#heroCanvas").css("transform", `translateY(${scrollTop*.18}px)`);
  }
}
$(window).on("scroll", onScroll);
onScroll();

// Counters animate once when stats enter the viewport.
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target, target = Number(el.dataset.count), suffix = el.dataset.suffix || "";
    const start = performance.now(), duration = 1500;
    function tick(now) {
      const t = Math.min((now-start)/duration, 1);
      const eased = 1-Math.pow(1-t, 3);
      el.textContent = Math.floor(target*eased).toLocaleString("uz-UZ") + suffix;
      if (t<1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, {threshold:.5});
document.querySelectorAll(".counter").forEach(el => counterObserver.observe(el));

// Demo contact form. Connect an API/backend to actually deliver enquiries.
$("#contactForm").on("submit", function (event) {
  event.preventDefault();
  const name = $("#contactName").val().trim();
  $("#formMessage").text(`Rahmat, ${name}! So‘rovingiz demo rejimida qabul qilindi. Haqiqiy yuborish uchun backend/API ulang.`);
  this.reset();
});

// Close mobile menu after selecting a section.
$(".navbar-nav .nav-link").on("click", function () {
  const menu = document.getElementById("mainNav");
  if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
});

// Initial boot
$(window).on("load", function () {
  setTimeout(() => $("#preloader").addClass("is-hidden"), 450);
});
$(function () {
  renderCars();
  renderSelects();
  observeReveals();
});
