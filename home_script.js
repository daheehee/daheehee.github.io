
    const x_origin = 0
    const y_origin = 0.43
    const stars = document.querySelectorAll('.stars img');
    const scale = 0.7; 
    const star_data = new Map();
    function originFor(img, pointX, pointY) {
        const r = img.getBoundingClientRect();
        const hypo = Math.hypot(r.left- pointX, r.top - pointY )
        const angle = Math.asin((r.top - pointY) / hypo)
        return [angle, hypo, r.left, r.top];
    }
    const pointX = x_origin * window.innerWidth;
    const pointY = y_origin * window.innerHeight;

    stars.forEach(
    img => {
    const applyWidth = () => {img.style.width = `${img.naturalWidth * scale}px`;};
    if (img.complete && img.naturalWidth > 0) {
        applyWidth();                 // already loaded (cached)
    } else {
        img.addEventListener('load', applyWidth);
    };
    star_data.set(img, originFor(img, pointX, pointY))
    });



    // page transition stuff
    const glow = document.querySelectorAll('.glow');
    document.addEventListener("DOMContentLoaded", function () {
      const swipe = document.querySelector(".page-swipe");
      
      const perfEntries = performance.getEntriesByType('navigation');
      if (perfEntries.length && perfEntries[0].type === 'back_forward') {
        swipe.classList.add("exist");
      }

      document.querySelectorAll("a.plain-link").forEach(function (link) {
        link.addEventListener("click", function (e) {
          e.preventDefault();

          const linkTo = e.currentTarget.href; // the link that was clicked

          swipe.classList.add("active");

          swipe.addEventListener("animationend", function () {
            const dest = linkTo;
            window.location.href = dest;
            linkTo = null;   
          });
        });
      });

      // If the user hits Back and the page is restored from cache,
      // remove the overlay so the page isn't stuck black
      window.addEventListener("pageshow", function (e) {
        if (e.persisted) {
          swipe.classList.remove("active");
          swipe.classList.add("exist");
        }
      });
    });


    
    // star animation
    document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    const angle = Math.asin((y - y_origin) / Math.hypot(y - y_origin, x - x_origin)) * 0.5  ;

    const glow = document.querySelectorAll('.glow');
    glow.forEach(img => {
    img.style.transform = 'rotate(' + angle +'rad)';
    });

    stars.forEach(img => {
    const star_y= Math.sin(star_data.get(img)[0] + angle * 1.5) * star_data.get(img)[1] + pointY
    const star_x = Math.cos(star_data.get(img)[0] + angle *1.5) * star_data.get(img)[1] + pointX
    img.style.left = star_x +'px';
    img.style.top = star_y+'px';
    });
    });


    