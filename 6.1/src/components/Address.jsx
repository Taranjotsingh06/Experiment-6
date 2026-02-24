const Address = ({ value, onChange }) => (
  <div>
    <label>Address:</label>
    <textarea
      value={value}
      onChange={(e) => onChange("address", e.target.value)}
    />
  </div>
);
export default Address;