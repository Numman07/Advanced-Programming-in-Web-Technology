import React from 'react';
import PropTypes from 'prop-types';

export function DashboardHeader({ title, tagline }) {
  return (
    <header className="dashboard-header">
      <div className="container">
        <h1>{title}</h1>
        <p>{tagline}</p>
        <nav aria-label="Dashboard navigation">
          <a href="#overview">Overview</a>
          <a href="#students">Students</a>
        </nav>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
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

export function StudentCard({ name, id, avatar, gpa, major, courses }) {
  return (
    <article className="student-card">
      <div className="student-heading">
        <span className="avatar" aria-hidden="true">{avatar}</span>
        <div>
          <h3>{name}</h3>
          <p>ID {id} · {major}</p>
        </div>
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
};
