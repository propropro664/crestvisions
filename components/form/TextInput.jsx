import PropTypes from "prop-types";

export default function TextInput({
  id,
  name,
  label,
  type = "text",
  register,
  errors,
  placeholder
}) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} {...register(name)} placeholder={placeholder} />
      {errors[name] && <small className="error-message">{errors[name]?.message}</small>}
    </div>
  );
};

TextInput.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
  register: PropTypes.func.isRequired,
  errors: PropTypes.object.isRequired,
};