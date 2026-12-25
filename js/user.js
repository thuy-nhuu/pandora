async function loadUserData() {
  try {
    const response = await fetch("../js/users.json?t=" + Date.now());
    return await response.json();
  } catch (error) {
    console.error("Không thể đọc file users.json:", error);
    return [];
  }
}

// Gửi dữ liệu cho server.js ghi thẳng vào file users.json
async function saveToUsersJson(newUser) {
  const response = await fetch("/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newUser),
  });
  return response.ok;
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("currentUser"));
}

export { loadUserData, saveToUsersJson, getCurrentUser };
