const AuthField = ({ label, type = "text", value, onChange, placeholder, required }) => {
  return (
    <div className="sf-field">
      <label>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );
};

export default AuthField;