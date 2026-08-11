type Input = {
  label: string;
  id: string;
  placeholder?: string;
};

export default function InputField({ label, id, placeholder }: Input) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}:</label>
      <input id={id} type="text" placeholder={placeholder} />
    </div>
  );
}