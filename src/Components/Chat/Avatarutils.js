// Deterministic avatar color + initials so the same user always
// renders the same "photo-less" avatar, WhatsApp-contact-list style.

const PALETTE = [
  "#F56A6A",
  "#F0932B",
  "#F7C948",
  "#38B26B",
  "#128C7E",
  "#3B82C4",
  "#7B68EE",
  "#D6558C",
];

export function getInitials(name = "") {
  const parts = name.trim().split(" ").filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0];
  return `${parts[0][0]}${parts[parts.length - 1][0]}`;
}

export function getAvatarColor(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

export function formatTime(dateString) {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}