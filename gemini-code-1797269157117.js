const welcomeScreen = document.getElementById("welcomeScreen");
const messagesList = document.getElementById("messagesList");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");

function addMessage(text, sender) {
  if (welcomeScreen) {
    welcomeScreen.style.display = "none";
  }
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.textContent = text;
  messagesList.appendChild(div);
  messagesList.scrollTop = messagesList.scrollHeight;
}

function generateMockReply(promptText) {
  const lower = promptText.toLowerCase();
  if (lower.includes("tema") || lower.includes("rencana aksi")) {
    return "Untuk menyusun tema Rencana Aksi, tentukan dulu unit kerja, masalah prioritas layanan/proses, dan target output jangka pendek. Mau mulai dari unit kerja atau isu utama yang ingin diperbaiki?";
  }
  if (lower.includes("rpl")) {
    return "Untuk topik Regulasi RPL, pastikan Anda merujuk pada ketentuan resmi terbaru dan menyesuaikan konteks implementasi dengan kebutuhan organisasi.";
  }
  return `Konteks diterima: "${promptText}". Jelaskan tujuan utama, target audiens/unit, dan batas waktu agar langkah pendampingannya lebih terarah.`;
}

function handleSend(text) {
  const clean = text.trim();
  if (!clean) return;
  addMessage(clean, "user");
  userInput.value = "";

  setTimeout(() => {
    addMessage(generateMockReply(clean), "bot");
  }, 300);
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleSend(userInput.value);
});

document.querySelectorAll("[data-prompt]").forEach((btn) => {
  btn.addEventListener("click", () => {
    handleSend(btn.dataset.prompt);
  });
});