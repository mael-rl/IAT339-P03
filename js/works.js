// side index ** link goes dark for the section ur on

// const links = document.querySelectorAll(".works-nav a");
// const sections = document.querySelectorAll(".works-content section");

// function markActive(id) {
//   links.forEach(function (link) {
//     // true for the link that matches this section, false for the rest
//     const isMatch = link.getAttribute("href") === "#" + id;
//     link.classList.toggle("active", isMatch);
//   });
// }

// // IntersectionObserver ** tells u when a section crosses a line on the screen
// // rootMargin makes that line a thin band ~40% down the screen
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
