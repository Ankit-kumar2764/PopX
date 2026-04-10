function Input({ label, id, type = 'text', value, onChange, placeholder, required = false, name }) {
  return (
    <label htmlFor={id} className="block">
      <span className="field-label">
        {label}
        {required ? ' *' : ''}
      </span>
      <input
        id={id}
        name={name || id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="text-input"
      />
    </label>
  );
}

export default Input;
