const FirstName = ({ value, onChange }) => (
  <div>
    <label>First Name:</label>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange("firstName", e.target.value)}
    />
  </div>
);
export default FirstName;