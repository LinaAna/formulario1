type TextArea = {
  label: string;
  id: string;
  placeholder: string;
};

export default function TextAreaField({ label, id, placeholder }: TextArea) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}:</label>
      <textarea id={id} placeholder={placeholder} />
    </div>
  );
}