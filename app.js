const navlist = document.querySelectorAll("#navlist li");

navlist.forEach((list) =>
  list.addEventListener("click", () => {
    navlist.forEach((list) => {
      list.classList.remove("text-[var(--color)]");
    });
    list.classList.add("text-[var(--color)]");
  }),
);

// projects
