import PropTypes from "prop-types";

export default function SelectInput({
  id,
  name,
  label,
  register,
  errors,
  options
}) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} {...register(name)}>
        <option value="">Select an option</option>
        {options?.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {errors[name] && <small className="error-message">{errors[name]?.message}</small>}
    </div>
  );
};

SelectInput.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  register: PropTypes.func.isRequired,
  errors: PropTypes.object,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
};
