const Skills = ({ selected, onChange }) => {
  const skillsList = ["Java", "Python", "C++", "React"];

  return (
    <div>
      <label>Skills:</label>
      {skillsList.map(skill => (
        <div key={skill}>
          <input
            type="checkbox"
            checked={selected.includes(skill)}
            onChange={() => onChange(skill)}
          />
          {skill}
        </div>
      ))}
    </div>
  );
};

export default Skills;