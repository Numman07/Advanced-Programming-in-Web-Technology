import React from 'react';
import PropTypes from 'prop-types';
import { useStudents, useTheme } from './contexts';

export function DashboardHeader({ title, tagline }) {
  const { favoriteIds } = useStudents();
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="dashboard-header">
      <div className="container">
        <h1>{title}</h1>
        <p>{tagline}</p>
        <nav aria-label="Dashboard navigation">
          <a href="#overview">Overview</a>
          <a href="#students">Students</a>
          <a href="#add-student">Add student</a>
          <span aria-live="polite">Favorites: {favoriteIds.length}</span>
          <button type="button" onClick={toggleTheme}>
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </nav>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
};

export function SearchBar() {
  const { search, setSearch } = useStudents();
  return (
    <label className="search">
      Search by name or major
      <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
    </label>
  );
}

export function SortControls() {
  const { sort, setSort } = useStudents();
  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <button type="button" aria-pressed={sort === 'default'} onClick={() => setSort('default')}>Default</button>
      <button type="button" aria-pressed={sort === 'name'} onClick={() => setSort('name')}>Name (A–Z)</button>
      <button type="button" aria-pressed={sort === 'gpa'} onClick={() => setSort('gpa')}>GPA (high to low)</button>
    </div>
  );
}

export function CourseTag({ courseName, color }) {
  return <span className="course-tag" style={{ backgroundColor: color }}>{courseName}</span>;
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

export function StatBadge({ label, value }) {
  return (
    <div className="stat-badge">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

export function StudentCard({ name, id, avatar, gpa, major, courses }) {
  const { favoriteIds, toggleFavorite, removeStudent } = useStudents();
  const favorite = favoriteIds.includes(id);

  return (
    <article className="student-card">
      <div className="student-heading">
        <span className="avatar" aria-hidden="true">{avatar}</span>
        <div>
          <h3>{name}</h3>
          <p>ID {id} · {major}</p>
        </div>
        <button
          type="button"
          className="favorite-button"
          aria-label={`Favorite ${name}`}
          aria-pressed={favorite}
          onClick={() => toggleFavorite(id)}
        >
          {favorite ? '★' : '☆'}
        </button>
      </div>
      <StatBadge label="GPA" value={gpa.toFixed(2)} />
      <h4>Enrolled courses</h4>
      <ul className="course-list">
        {courses.map((course) => (
          <li key={course.courseName}>
            <CourseTag courseName={course.courseName} color={course.color} />
          </li>
        ))}
      </ul>
      <button type="button" className="remove-button" aria-label={`Remove ${name}`} onClick={() => removeStudent(id)}>
        Remove student
      </button>
    </article>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(PropTypes.shape(CourseTag.propTypes).isRequired).isRequired,
};
