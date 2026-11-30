// Turns the side index link dark for the section you're looking at.

// const links = document.querySelectorAll(".works-nav a");
// const sections = document.querySelectorAll(".works-content section");

// function markActive(id) {
//   links.forEach(function (link) {
//     // true for the link that points at this section, false for the rest
//     const isMatch = link.getAttribute("href") === "#" + id;
//     link.classList.toggle("active", isMatch);
//   });
// }

// // IntersectionObserver tells us when a section crosses a line on the screen.
// // The rootMargin squeezes that "line" to a thin band about 40% down the screen.
// const watcher = new IntersectionObserver(
//   function (entries) {
//     entries.forEach(function (entry) {
//       if (entry.isIntersecting) {
//         markActive(entry.target.id);
//       }
//     });
//   },
//   { rootMargin: "-40% 0px -55% 0px" }
// );

// sections.forEach(function (section) {
//   watcher.observe(section);
// });
