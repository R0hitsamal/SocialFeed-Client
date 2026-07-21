import { getInitials, getAvatarColor } from "./Avatarutils";

const Avatar = ({ name, size = 44 }) => {
  return (
    <div
      className="wa-avatar"
      style={{
        width: size,
        height: size,
        minWidth: size,
        background: getAvatarColor(name || ""),
        fontSize: size * 0.4,
      }}
    >
      {getInitials(name)}
    </div>
  );
};

export default Avatar;