import { getCurrentUser } from "./user.js";

const registerCard = document.querySelector(".register-card");
const profileDes = document.querySelector(".profile-description");
const profileTitle = document.querySelector(".profile-title");
const emptyTitle = document.querySelector(".empty-title-p");
const emptyState = document.querySelector(".empty-state-p");
const addressEmpty = document.querySelector(".address-empty-p");
const guest = document.querySelector(".guest-mode");
const badge = document.querySelector(".notification-badge");

const currentUser = getCurrentUser();

if (currentUser) {
  registerCard.classList.add("hidden");
  profileDes.innerHTML = `
    <button class='btn-custom btn-primary-custom'>
      Đăng Xuất
      <span class='material-symbols-outlined'> arrow_forward </span>
    </button> `;
  profileTitle.textContent = currentUser.fullName;
  emptyTitle.classList.add("hidden");
  emptyState.classList.add("hidden");
  addressEmpty.classList.add("hidden");
  guest.classList.add("hidden");
  badge.classList.add("hidden");

  function handleLogout() {
    localStorage.removeItem("currentUser");
    window.location.href = "./homepage.html";
  }

  profileDes.addEventListener("click", handleLogout);
}
