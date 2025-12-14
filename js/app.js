// ===============================
// APP BOOTSTRAP & GLOBAL EVENTS
// ===============================

// Pastikan DOM sudah siap
document.addEventListener("DOMContentLoaded", () => {

  // ===============================
  // OPEN MODAL: KELOLA KATEGORI
  // ===============================
  const openCategoryBtn = document.getElementById("openCategoryModal");

  if (openCategoryBtn) {
    openCategoryBtn.addEventListener("click", () => {
      openModal("categoryModal");
    });
  }

  // ===============================
  // SAFETY: TUTUP MODAL SAAT KLIK BACKDROP
  // ===============================
  document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", e => {
      if (e.target.classList.contains("modal")) {
        modal.classList.add("hidden");
      }
    });
  });

});
