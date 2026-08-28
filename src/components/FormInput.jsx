export default function FormInput({
  value,
  name,
  label,
  isRequire,
  type,
  onChange,
}) {
  return (
    <section>
      <label htmlFor={name}>
        {label}

        {isRequire && <span style={{ color: "red" }}>*</span>}
      </label>

      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
      />
    </section>
  );
}
