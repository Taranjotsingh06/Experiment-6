const DateOfBirth = ({ value, onChange }) => {
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD format

  return (
    <div>
      <label>Date of Birth:</label>
      <input
        type="date"
        value={value}
        max={today}   // 🔥 restrict future dates
        onChange={(e) => onChange("dob", e.target.value)}
      />
    </div>
  );
};

export default DateOfBirth;