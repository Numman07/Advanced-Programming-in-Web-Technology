import React, { useEffect, useState } from 'react';
import AddStudentForm from './AddStudentForm';
import { DashboardHeader, SearchBar, SortControls, StatBadge, StudentCard } from './components';
import { useStudents } from './contexts';

export default function App() {
  const { students, loading, search, sort } = useStudents();
  const [addedStudent, setAddedStudent] = useState(null);

  useEffect(() => {
    if (!addedStudent) return;
    const timer = setTimeout(() => setAddedStudent(null), 3000);
    return () => clearTimeout(timer);
  }, [addedStudent]);

  const query = search.trim().toLowerCase();
  const visibleStudents = students.filter((student) =>
    student.name.toLowerCase().includes(query) || student.major.toLowerCase().includes(query),
  );

  if (sort === 'name') {
    visibleStudents.sort((first, second) => first.name.localeCompare(second.name));
  }
  if (sort === 'gpa') {
    visibleStudents.sort((first, second) => second.gpa - first.gpa);
  }

  useEffect(() => {
    const count = visibleStudents.length;
    document.title = loading ? 'Dashboard — Loading' : `Dashboard — ${count} ${count === 1 ? 'Student' : 'Students'}`;
  }, [loading, visibleStudents.length]);

  const averageGpa = students.length === 0 ? '—' : (
    students.reduce((total, student) => total + student.gpa, 0) / students.length
  ).toFixed(2);

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Student profiles, grades, and course enrollments"
      />
      <main className="container">
        <section id="overview">
          <h2>Overview</h2>
          <div className="overview-stats">
            <StatBadge label="Students" value={loading ? '—' : students.length} />
            <StatBadge label="Average GPA" value={averageGpa} />
          </div>
        </section>
        <section id="students">
          <h2>Students</h2>
          <div className="student-controls">
            <SearchBar />
            <SortControls />
          </div>
          {loading && <p className="loading" role="status"><span className="spinner" />Loading students…</p>}
          {!loading && visibleStudents.length === 0 && <p role="status">No matching students.</p>}
          <div className="student-grid" aria-busy={loading}>
            {visibleStudents.map((student) => (
              <StudentCard key={student.id} {...student} />
            ))}
          </div>
        </section>
        <section id="add-student">
          <h2>Add student</h2>
          {addedStudent && <p className="success" role="status">{addedStudent.name} was added.</p>}
          <AddStudentForm onAdded={setAddedStudent} />
        </section>
      </main>
    </>
  );
}

App.propTypes = {};
