// Project Filtering System
(function() {
  // Get DOM elements
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  // Initialize filtering
  function initializeFilters() {
    filterButtons.forEach(button => {
      button.addEventListener('click', handleFilterClick);
      button.addEventListener('keydown', handleFilterKeydown);
    });

    // Set "All" as active on page load
    const allButton = document.querySelector('[data-filter="all"]');
    if (allButton) {
      setActiveFilter(allButton);
    }
  }

  // Handle filter button click
  function handleFilterClick(e) {
    const clickedButton = e.currentTarget;
    setActiveFilter(clickedButton);
  }

  // Handle keyboard navigation
  function handleFilterKeydown(e) {
    const buttons = Array.from(filterButtons);
    const currentIndex = buttons.indexOf(e.currentTarget);

    let nextButton = null;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      nextButton = buttons[(currentIndex + 1) % buttons.length];
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      nextButton = buttons[(currentIndex - 1 + buttons.length) % buttons.length];
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleFilterClick(e);
    }

    if (nextButton) {
      nextButton.focus();
      setActiveFilter(nextButton);
    }
  }

  // Set active filter and update view
  function setActiveFilter(button) {
    // Update active state on buttons
    filterButtons.forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    });

    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');

    // Get selected filter
    const selectedFilter = button.getAttribute('data-filter');

    // Update project visibility
    projectCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');

      if (selectedFilter === 'all') {
        card.classList.remove('hidden');
      } else if (cardCategory === selectedFilter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeFilters);
  } else {
    initializeFilters();
  }
})();
