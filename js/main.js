// reveal sections as they scroll into view
const revealed = document.querySelectorAll(".reveal");

if (revealed.length) {
  if (!("IntersectionObserver" in window)) {
    revealed.forEach((el) => el.classList.add("is-visible"));
  } else {
    // threshold 0: a section taller than the screen can never show a fixed
    // share of its height, so it is revealed on first contact, once its
    // top edge is a little way inside the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );

    revealed.forEach((el) => observer.observe(el));
  }
}
