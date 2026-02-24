const Gender = ({ value, onChange }) => (
  <div>
    <label>Gender:</label>
    <input
      type="radio"
      name="gender"
      value="Male"
      checked={value === "Male"}
      onChange={(e) => onChange("gender", e.target.value)}
    /> Male

    <input
      type="radio"
      name="gender"
      value="Female"
      checked={value === "Female"}
      onChange={(e) => onChange("gender", e.target.value)}
    /> Female
  </div>
);
export default Gender;