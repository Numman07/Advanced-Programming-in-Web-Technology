import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useStudents } from './contexts';

const emptyForm = { name: '', id: '', major: '', gpa: '', courses: '' };
const fields = [
  { key: 'name', label: 'Full name' },
  { key: 'id', label: 'Student ID' },
  { key: 'major', label: 'Major' },
  { key: 'gpa', label: 'GPA', inputMode: 'decimal' },
  { key: 'courses', label: 'Courses (comma-separated)' },
];

export default function AddStudentForm({ onAdded }) {
  const { students, loading, addStudent, setSearch } = useStudents();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();
    const name = form.name.trim();
    const id = form.id.trim();
    const major = form.major.trim();
    const gpa = Number(form.gpa);
    const nextErrors = {};

    if (!name) nextErrors.name = 'Enter a full name.';
    if (!id) nextErrors.id = 'Enter a student ID.';
    else if (students.some((student) => student.id === id)) nextErrors.id = 'This student ID already exists.';
    if (!major) nextErrors.major = 'Enter a major.';
    if (!form.gpa.trim() || !Number.isFinite(gpa) || gpa < 0 || gpa > 4) {
      nextErrors.gpa = 'Enter a GPA between 0 and 4.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const courseNames = form.courses.split(',').map((course) => course.trim()).filter(Boolean);
    const courses = [...new Set(courseNames)].map((courseName) => ({ courseName, color: '#e4e4e4' }));
    const avatar = name.split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase();
    const student = { name, id, major, gpa, courses, avatar };

    addStudent(student);
    setSearch('');
    setForm(emptyForm);
    onAdded(student);
  }

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <fieldset disabled={loading}>
        {fields.map(({ key, label, inputMode }) => (
          <label key={key}>
            {label}
            <input
              value={form[key]}
              inputMode={inputMode}
              required={key !== 'courses'}
              aria-invalid={Boolean(errors[key])}
              aria-describedby={errors[key] ? `error-${key}` : undefined}
              onChange={(event) => setForm({ ...form, [key]: event.target.value })}
            />
            {errors[key] && <span className="field-error" id={`error-${key}`}>{errors[key]}</span>}
          </label>
        ))}
        <button type="submit">Add student</button>
      </fieldset>
    </form>
  );
}

AddStudentForm.propTypes = { onAdded: PropTypes.func.isRequired };
