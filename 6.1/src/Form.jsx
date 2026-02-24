import React, { useState } from "react";
import FirstName from "./components/FirstName";
import LastName from "./components/LastName";
import Gender from "./components/Gender";
import DateOfBirth from "./components/DateOfBirth";
import State from "./components/State";
import Address from "./components/Address";
import Skills from "./components/Skills";
import Age from "./components/Age";
import "./Form.css";

const Form = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    dob: "",
    state: "",
    address: "",
    skills: [],
    age: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (name, value) => {
    if (name === "dob") {
      const today = new Date();
      const birthDate = new Date(value);

      if (birthDate >= today) {
        alert("DOB must be before today");
        return;
      }

      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();

      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }

      setFormData({ ...formData, dob: value, age });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSkillChange = (skill) => {
    let updatedSkills = [...formData.skills];

    if (updatedSkills.includes(skill)) {
      updatedSkills = updatedSkills.filter(s => s !== skill);
    } else {
      updatedSkills.push(skill);
    }

    setFormData({ ...formData, skills: updatedSkills });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.gender ||
      !formData.dob ||
      !formData.state ||
      !formData.address ||
      formData.skills.length === 0
    ) {
      alert("Please fill all fields");
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      gender: "",
      dob: "",
      state: "",
      address: "",
      skills: [],
      age: ""
    });
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Registration Successfull</h2>

        <p><b>Name:</b> {formData.firstName} {formData.lastName}</p>
        <p><b>Gender:</b> {formData.gender}</p>
        <p><b>Date of Birth:</b> {formData.dob}</p>
        <p><b>Age:</b> {formData.age}</p>
        <p><b>State:</b> {formData.state}</p>
        <p><b>Address:</b> {formData.address}</p>
        <p><b>Skills:</b> {formData.skills.join(", ")}</p>

        <button onClick={handleReset}>OK</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registration Form</h2>

      <FirstName value={formData.firstName} onChange={handleChange} />
      <LastName value={formData.lastName} onChange={handleChange} />
      <Gender value={formData.gender} onChange={handleChange} />
      <DateOfBirth value={formData.dob} onChange={handleChange} />
      <Age value={formData.age} />
      <State value={formData.state} onChange={handleChange} />
      <Address value={formData.address} onChange={handleChange} />
      <Skills selected={formData.skills} onChange={handleSkillChange} />

      <button type="submit">Submit</button>
      <button type="button" onClick={handleReset}>Clear</button>
    </form>
  );
};

export default Form;