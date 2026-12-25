import { getCurrentUser } from "./user.js";

const registerCard = document.querySelector(".register-card");
const profileDes = document.querySelector(".profile-description");
const profileTitle = document.querySelector(".profile-title");
const emptyTitle = document.querySelector(".empty-title-p");
const emptyState = document.querySelector(".empty-state-p");
const addressEmpty = document.querySelector(".address-empty-p");
const guest = document.querySelector(".guest-mode");
const badge = document.querySelector(".notification-badge");
if (getCurrentUser()) {
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const fullName = getCurrentUser().fullName;
  registerCard.classList.add("hidden");
  profileDes.innerHTML = `
    <button class='btn-custom btn-primary-custom'>
      Đăng Xuất
      <span class='material-symbols-outlined'> arrow_forward </span>
    </button> `;
  profileTitle.textContent = fullName;
  emptyTitle.classList.add("hidden");
  emptyState.classList.add("hidden");
  addressEmpty.classList.add("hidden");
  guest.classList.add("hidden");
  badge.classList.add("hidden");
  function handleLogout() {
    localStorage.removeItem("currentUser");
    window.location.href = "../html code/homepage.html";
  }
  profileDes.addEventListener("click", handleLogout);
}

