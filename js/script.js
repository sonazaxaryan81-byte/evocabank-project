document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

   // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.setAttribute("aria-expanded", "false");

    // Open and close menu
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Category filters used on Loans and Cards pages
  document.querySelectorAll("[data-filter-group]").forEach(group => {
    const page = group.dataset.filterGroup;
    const buttons = group.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll(page === "loan-category" ? ".product-row[data-category]" : ".card-product[data-category]");
    const emptyState = document.querySelector(".empty-state");

    buttons.forEach(button => {
      button.addEventListener("click", () => {
       const selected = button.dataset.filter;

buttons.forEach(item => {
  item.classList.toggle("selected", item === button);
});

let visible = 0;

cards.forEach(card => {
  const categories = (card.dataset.category || "").split(/\s+/);
  const show = selected === "all" || categories.includes(selected);

  card.hidden = !show;

  if (show) visible++;
});

if (emptyState) {
  emptyState.hidden = visible !== 0;
}

// Scroll to the product list on mobile
if (window.innerWidth <= 768) {
  const productList = document.querySelector(".product-list");

  if (productList) {
    productList.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}
        });

        if (emptyState) emptyState.hidden = visible !== 0;
      });
    });
        // Close menu with Escape key
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");  
      }
    // Close menu when clicking outside
    document.addEventListener("click", event => {
      const clickedInsideMenu = nav.contains(event.target);
      const clickedMenuButton = menuButton.contains(event.target);

      if (!clickedInsideMenu && !clickedMenuButton) {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
    });
  });

  // Mobile filter panel
  const filterToggle = document.querySelector("[data-filter-toggle]");
  const filterTabs = document.querySelector(".filter-tabs");
  if (filterToggle && filterTabs) {
    filterToggle.addEventListener("click", () => filterTabs.classList.toggle("show"));
  }

  // Provider search and category filters
  const providerSearch = document.querySelector("#provider-search");
  const providerCards = [...document.querySelectorAll(".provider-card")];
  const providerEmpty = document.querySelector("[data-provider-empty]");
  let providerCategory = "all";
  const updateProviders = () => {
    if (!providerCards.length) return;
    const term = (providerSearch?.value || "").trim().toLocaleLowerCase("hy");
    let count = 0;
    providerCards.forEach(card => {
      const matchesText = card.textContent.toLocaleLowerCase("hy").includes(term);
      const matchesCategory = providerCategory === "all" || card.dataset.kind === providerCategory;
      card.hidden = !(matchesText && matchesCategory);
      if (!card.hidden) count++;
    });
    if (providerEmpty) providerEmpty.hidden = count !== 0;
  };
  providerSearch?.addEventListener("input", updateProviders);
  document.querySelectorAll("[data-provider-filter]").forEach(button => {
    button.addEventListener("click", () => {
      providerCategory = button.dataset.providerFilter;
      document.querySelectorAll("[data-provider-filter]").forEach(item => item.classList.toggle("selected", item === button));
      updateProviders();
    });
  });

  // Currency selector visual state
  document.querySelectorAll(".currency-row").forEach(row => {
    row.querySelectorAll(".currency").forEach(button => {
      button.addEventListener("click", () => {
        row.querySelectorAll(".currency").forEach(item => item.classList.toggle("active", item === button));
      });
    });
  });
});