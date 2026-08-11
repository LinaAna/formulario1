type Select = {
  label: string;
  id: string;
  options: string[];
};

export default function SelectField({ label, id, options }: Select) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}:</label>
      <select id={id}>
        {options.map((option, index) => (
          <option key={index}>{option}</option>
        ))}
      </select>
    </div>
  );
}