import React, { useState } from 'react';
import PropTypes from 'prop-types';

export function DashboardHeader({ title, tagline, favoriteCount }) {
  return (
    <header className="dashboard-header">
      <div className="container">
        <h1>{title}</h1>
        <p>{tagline}</p>
        <nav aria-label="Dashboard navigation">
          <a href="#overview">Overview</a>
          <a href="#students">Students</a>
          <span aria-live="polite">Favorites: {favoriteCount}</span>
        </nav>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  favoriteCount: PropTypes.number.isRequired,
};

export function SearchBar({ value, onSearch }) {
  return (
    <label className="search">
      Search by name or major
      <input type="search" value={value} onChange={(event) => onSearch(event.target.value)} />
    </label>
  );
}

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onSearch: PropTypes.func.isRequired,
};

export function SortControls({ sort, onSort }) {
  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <button type="button" aria-pressed={sort === 'default'} onClick={() => onSort('default')}>Default</button>
      <button type="button" aria-pressed={sort === 'name'} onClick={() => onSort('name')}>Name (A–Z)</button>
      <button type="button" aria-pressed={sort === 'gpa'} onClick={() => onSort('gpa')}>GPA (high to low)</button>
    </div>
  );
}

SortControls.propTypes = {
  sort: PropTypes.string.isRequired,
  onSort: PropTypes.func.isRequired,
};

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

export function StudentCard({ name, id, avatar, gpa, major, courses, isFavorite, onToggleFavorite }) {
  const [favorite, setFavorite] = useState(isFavorite);

  function handleFavoriteClick() {
    setFavorite(!favorite);
    onToggleFavorite(id);
  }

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
          onClick={handleFavoriteClick}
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
  isFavorite: PropTypes.bool.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
};
