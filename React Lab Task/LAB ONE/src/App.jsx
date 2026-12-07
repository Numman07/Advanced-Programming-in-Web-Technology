import React from 'react';
import { DashboardHeader, StatBadge, StudentCard } from './components';

const web = { courseName: 'Advanced Web', color: '#e0ebe2' };
const database = { courseName: 'Database Systems', color: '#e5e9ed' };
const design = { courseName: 'UI Design', color: '#eee6dc' };
const networks = { courseName: 'Computer Networks', color: '#eee3e3' };

const students = [
  { name: 'Md.Numman', id: '23-54538-3', avatar: 'MN', gpa: 3.77, major: 'Computer Science', courses: [web, database] },
  { name: 'Tanvir Hasan', id: '23-54539-3', avatar: 'TH', gpa: 3.62, major: 'Software Engineering', courses: [web, design] },
  { name: 'Nusrat Jahan', id: '23-54540-3', avatar: 'NJ', gpa: 3.94, major: 'Information Technology', courses: [database, networks] },
  { name: 'Sami Ahmed', id: '23-54541-3', avatar: 'SA', gpa: 3.71, major: 'Computer Science', courses: [web, networks] },
];

export default function App() {
  const averageGpa = students.reduce((total, student) => total + student.gpa, 0) / students.length;

  return (
    <>
      <DashboardHeader title="Student Dashboard" tagline="Student profiles, grades, and course enrollments" />
      <main className="container">
        <section id="overview">
          <h2>Overview</h2>
          <div className="overview-stats">
            <StatBadge label="Students" value={students.length} />
            <StatBadge label="Average GPA" value={averageGpa.toFixed(2)} />
          </div>
        </section>
        <section id="students">
          <h2>Students</h2>
          <div className="student-grid">
            {students.map((student) => <StudentCard key={student.id} {...student} />)}
          </div>
        </section>
      </main>
    </>
  );
}

App.propTypes = {};
