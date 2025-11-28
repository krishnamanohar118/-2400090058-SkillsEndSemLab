import { useMemo, useState } from 'react';
import './App.css';

const STUDENTS = [
  { id: 'STD-001', name: 'Ananya Rao', roll: '21CSE001', userType: 'Undergraduate', department: 'Computer Science' },
  { id: 'STD-002', name: 'Rohan Gupta', roll: '21ECE012', userType: 'Undergraduate', department: 'Electronics' },
  { id: 'STD-003', name: 'Natasha Singh', roll: '20MBA006', userType: 'Postgraduate', department: 'Management' },
  { id: 'STD-004', name: 'Vikram Patel', roll: '22ME020', userType: 'Diploma', department: 'Mechanical' },
  { id: 'STD-005', name: 'Sara Thomas', roll: '19CSE099', userType: 'Research Scholar', department: 'Computer Science' },
  { id: 'STD-006', name: 'Mohit Yadav', roll: '23BIO043', userType: 'Undergraduate', department: 'Biotechnology' },
  { id: 'STD-007', name: 'Priya Nair', roll: '20EEE033', userType: 'Postgraduate', department: 'Electrical' },
  { id: 'STD-008', name: 'Harish Kumar', roll: '22CIV078', userType: 'Diploma', department: 'Civil' },
  { id: 'STD-009', name: 'Divya Menon', roll: '18ART055', userType: 'Research Scholar', department: 'Fine Arts' },
  { id: 'STD-010', name: 'Kunal Desai', roll: '21CSE045', userType: 'Undergraduate', department: 'Computer Science' },
  { id: 'STD-011', name: 'Shreya Banerjee', roll: '23LAW007', userType: 'Undergraduate', department: 'Law' },
  { id: 'STD-012', name: 'Imran Ali', roll: '20MBA021', userType: 'Postgraduate', department: 'Management' },
];

const UNIQUE_TYPES = Array.from(new Set(STUDENTS.map((student) => student.userType)));

function App() {
  const [nameQuery, setNameQuery] = useState('');
  const [rollQuery, setRollQuery] = useState('');
  const [activeTypes, setActiveTypes] = useState(new Set(UNIQUE_TYPES));

  const toggleType = (type) => {
    setActiveTypes((prev) => {
      const next = new Set(prev);
      next.has(type) ? next.delete(type) : next.add(type);
      return next;
    });
  };

  const filteredGroups = useMemo(() => {
    const nameNeedle = nameQuery.trim().toLowerCase();
    const rollNeedle = rollQuery.trim().toLowerCase();

    const result = {};

    for (const student of STUDENTS) {
      if (!activeTypes.has(student.userType)) continue;

      const matchesName = student.name.toLowerCase().includes(nameNeedle);
      const matchesRoll = student.roll.toLowerCase().includes(rollNeedle);

      if (!matchesName || !matchesRoll) continue;

      if (!result[student.userType]) {
        result[student.userType] = [];
      }

      result[student.userType].push(student);
    }

    return result;
  }, [nameQuery, rollQuery, activeTypes]);

  const visibleCount = useMemo(
    () => Object.values(filteredGroups).flat().length,
    [filteredGroups]
  );

  return (
    <main className="portal-shell">
      <header className="portal-header">
        <div>
          <p className="kicker">Student Portal</p>
          <h1>Directory & Live Filters</h1>
          <p className="subtitle">
            Search across the entire student base by name, roll number, or user type. Updates stream instantly as you type.
          </p>
        </div>
      </header>

      <section className="filters">
        <label>
          Search by name
          <input
            type="text"
            placeholder='Try "Ananya"...'
            value={nameQuery}
            onChange={(event) => setNameQuery(event.target.value)}
          />
        </label>
        <label>
          Search by roll number
          <input
            type="text"
            placeholder="e.g. 21CSE001"
            value={rollQuery}
            onChange={(event) => setRollQuery(event.target.value)}
          />
        </label>
      </section>

      <section className="type-toggle" aria-label="Filter by user type">
        {UNIQUE_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            className={`chip ${activeTypes.has(type) ? 'chip-active' : ''}`}
            onClick={() => toggleType(type)}
          >
            <span>{type}</span>
            <small>
              {STUDENTS.filter((student) => student.userType === type).length}
            </small>
          </button>
        ))}
      </section>

      <div className="results-meta">
        <strong>{visibleCount} students shown</strong>
        <span>Results refresh as you type</span>
      </div>

      <section className="type-groups">
        {visibleCount === 0 ? (
          <p className="empty-state">No students match this search.</p>
        ) : (
          Object.entries(filteredGroups).map(([type, list]) => (
            <article key={type} className="group-card">
              <header>
                <h2>{type}</h2>
                <span>{list.length} {list.length === 1 ? 'student' : 'students'}</span>
              </header>
              <div className="student-grid">
                {list.map((student) => (
                  <article key={student.id} className="student-card">
                    <div className="student-name">{student.name}</div>
                    <dl>
                      <div>
                        <dt>Roll</dt>
                        <dd>{student.roll}</dd>
                      </div>
                      <div>
                        <dt>Department</dt>
                        <dd>{student.department}</dd>
                      </div>
                      <div>
                        <dt>ID</dt>
                        <dd>{student.id}</dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

export default App;
