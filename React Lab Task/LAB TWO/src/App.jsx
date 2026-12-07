import React, { useEffect, useState } from 'react';
import { DashboardHeader, SearchBar, SortControls, StatBadge, StudentCard } from './components';

const web = { courseName: 'Advanced Web', color: '#e4e4e4' };
const database = { courseName: 'Database Systems', color: '#ededed' };
const design = { courseName: 'UI Design', color: '#dbdbdb' };
const networks = { courseName: 'Computer Networks', color: '#d2d2d2' };

const sampleStudents = [
  { name: 'Md.Numman', id: '23-54538-3', avatar: 'MN', gpa: 3.77, major: 'Computer Science', courses: [web, database] },
  { name: 'Tanvir Hasan', id: '23-54539-3', avatar: 'TH', gpa: 3.62, major: 'Software Engineering', courses: [web, design] },
  { name: 'Nusrat Jahan', id: '23-54540-3', avatar: 'NJ', gpa: 3.94, major: 'Information Technology', courses: [database, networks] },
  { name: 'Sami Ahmed', id: '23-54541-3', avatar: 'SA', gpa: 3.71, major: 'Computer Science', courses: [web, networks] },
];

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(sampleStudents);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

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

  function toggleFavorite(id) {
    setFavoriteIds((ids) => ids.includes(id)
      ? ids.filter((favoriteId) => favoriteId !== id)
      : [...ids, id]);
  }

  const averageGpa = loading ? '—' : (
    students.reduce((total, student) => total + student.gpa, 0) / students.length
  ).toFixed(2);

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Student profiles, grades, and course enrollments"
        favoriteCount={favoriteIds.length}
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
            <SearchBar value={search} onSearch={setSearch} />
            <SortControls sort={sort} onSort={setSort} />
          </div>
          {loading && <p className="loading" role="status"><span className="spinner" />Loading students…</p>}
          {!loading && visibleStudents.length === 0 && <p role="status">No matching students.</p>}
          <div className="student-grid" aria-busy={loading}>
            {visibleStudents.map((student) => (
              <StudentCard
                key={student.id}
                {...student}
                isFavorite={favoriteIds.includes(student.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

App.propTypes = {};
