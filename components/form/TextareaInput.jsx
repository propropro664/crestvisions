import PropTypes from "prop-types";

export default function TextareaInput({
  id,
  name,
  label,
  register,
  errors,
  placeholder = "",
  rows = 4
}) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <textarea id={id} {...register(name)} rows={rows} placeholder={placeholder}></textarea>
      {errors[name] && <small className="error-message">{errors[name]?.message}</small>}
    </div>
  );
};

TextareaInput.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  register: PropTypes.func.isRequired,
  errors: PropTypes.object,
  placeholder: PropTypes.string,
  rows: PropTypes.number,
};