import React, { createContext, useContext, useEffect, useState } from 'react';
import PropTypes from 'prop-types';

const ThemeContext = createContext();
const StudentContext = createContext();
const storageKey = 'lab-three-students';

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

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  function toggleTheme() {
    setTheme((current) => current === 'light' ? 'dark' : 'light');
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="dashboard" data-theme={theme}>{children}</div>
    </ThemeContext.Provider>
  );
}

ThemeProvider.propTypes = { children: PropTypes.node.isRequired };

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      let initialStudents = sampleStudents;
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (Array.isArray(saved)) initialStudents = saved;
      } catch {
        // Use the sample list when saved data cannot be read.
      }
      setStudents(initialStudents);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loading) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(students));
    } catch {
      // The dashboard can still be used when storage is unavailable.
    }
  }, [loading, students]);

  function addStudent(student) {
    setStudents((current) => [...current, student]);
  }

  function removeStudent(id) {
    setStudents((current) => current.filter((student) => student.id !== id));
    setFavoriteIds((ids) => ids.filter((favoriteId) => favoriteId !== id));
  }

  function toggleFavorite(id) {
    setFavoriteIds((ids) => ids.includes(id)
      ? ids.filter((favoriteId) => favoriteId !== id)
      : [...ids, id]);
  }

  return (
    <StudentContext.Provider value={{
      students, loading, search, setSearch, sort, setSort,
      favoriteIds, toggleFavorite, addStudent, removeStudent,
    }}>
      {children}
    </StudentContext.Provider>
  );
}

StudentProvider.propTypes = { children: PropTypes.node.isRequired };

export function useTheme() {
  return useContext(ThemeContext);
}

export function useStudents() {
  return useContext(StudentContext);
}
