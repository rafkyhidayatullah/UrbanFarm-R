document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const closeMenu = () => {
    sidebar?.classList.remove("open");
    backdrop?.classList.remove("show");
    toggle?.setAttribute("aria-expanded", "false");
  };
  toggle?.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    backdrop.classList.toggle("show", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  backdrop?.addEventListener("click", closeMenu);
  sidebar?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));

  const checklist = document.querySelectorAll("#gardenChecklist input[type='checkbox']");
  const progressText = document.getElementById("checkProgress");
  const progressBar = document.getElementById("progressBar");
  const updateProgress = () => {
    if (!checklist.length || !progressText || !progressBar) return;
    const done = [...checklist].filter(item => item.checked).length;
    progressText.textContent = `${done} dari ${checklist.length} persiapan selesai`;
    progressBar.style.width = `${(done / checklist.length) * 100}%`;
  };
  checklist.forEach(item => item.addEventListener("change", updateProgress));
  updateProgress();
});
