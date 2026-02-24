const LastName = ({ value, onChange }) => (
  <div>
    <label>Last Name:</label>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange("lastName", e.target.value)}
    />
  </div>
);
export default LastName;