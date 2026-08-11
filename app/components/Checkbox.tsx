type Checkbox = {
  label: string;
  id: string;
};

export default function Checkbox({ label, id }: Checkbox) {
  return (
    <div className="checkbox">
      <input type="checkbox" id={id} />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}