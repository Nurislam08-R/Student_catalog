import React, { useState } from 'react';
import StudentCard from './StudentCard';
import { students } from '../data/students';

function StudentList() {
  const [visibleCount, setVisibleCount] = useState(10);
  const [activeTab, setActiveTab] = useState('all');

  const visibleStudents = students.slice(0, visibleCount);
  const hasMore = visibleCount < students.length;

  const handleSeeMore = () => {
    setVisibleCount(visibleCount + 10);
  };

  // Группируем студентов по направлениям
  const groupedStudents = {
    'Cyber Security': visibleStudents.filter(s => s.group === 'Cyber Security'),
    'IT Management': visibleStudents.filter(s => s.group === 'IT Management'),
    'Software Engineering': visibleStudents.filter(s => s.group === 'Software Engineering')
  };

  const groups = [
    { key: 'all', name: 'Все студенты', icon: '👥', color: '#6c757d' },
    { key: 'cyber', name: 'Cyber Security', icon: '🔒', color: '#dc3545' },
    { key: 'management', name: 'IT Management', icon: '📊', color: '#007bff' },
    { key: 'software', name: 'Software Engineering', icon: '💻', color: '#28a745' }
  ];

  const getTabContent = () => {
    let content = [];
    
    if (activeTab === 'all') {
      content = visibleStudents;
    } else if (activeTab === 'cyber') {
      content = groupedStudents['Cyber Security'];
    } else if (activeTab === 'management') {
      content = groupedStudents['IT Management'];
    } else if (activeTab === 'software') {
      content = groupedStudents['Software Engineering'];
    }
    
    return content;
  };

  const tabContent = getTabContent();

  return (
    <div className="container mt-5">
      <h1 className="mb-5 text-center">Каталог студентов</h1>
      
      {/* Вкладки */}
      <ul className="nav nav-tabs mb-4" style={{ borderBottom: '2px solid #e9ecef' }}>
        {groups.map((group) => (
          <li className="nav-item" key={group.key}>
            <button
              className={`nav-link ${activeTab === group.key ? 'active' : ''}`}
              onClick={() => setActiveTab(group.key)}
              style={{
                borderBottom: activeTab === group.key ? `3px solid ${group.color}` : 'none',
                color: activeTab === group.key ? group.color : '#6c757d',
                fontWeight: activeTab === group.key ? '600' : '500',
                transition: 'all 0.3s ease',
                paddingBottom: '12px'
              }}
            >
              {group.icon} {group.name}
              <span 
                className="badge ms-2" 
                style={{
                  backgroundColor: activeTab === group.key ? group.color : '#e9ecef',
                  color: activeTab === group.key ? '#fff' : '#6c757d'
                }}
              >
                {group.key === 'all' 
                  ? visibleStudents.length 
                  : group.key === 'cyber'
                  ? groupedStudents['Cyber Security'].length
                  : group.key === 'management'
                  ? groupedStudents['IT Management'].length
                  : groupedStudents['Software Engineering'].length
                }
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Контент вкладок */}
      <div className="tab-content">
        {tabContent.length > 0 ? (
          <div className="row g-3">
            {tabContent.map((student) => (
              <div key={student.id} className="col-12 col-md-6">
                <StudentCard student={student} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted text-center fs-5">Нет студентов в этой категории</p>
        )}
      </div>

      {/* Кнопка See more */}
      {activeTab === 'all' && (
        <div className="d-flex justify-content-center mt-5 mb-5">
          {hasMore ? (
            <button 
              className="btn btn-primary btn-lg"
              onClick={handleSeeMore}
            >
              See more
            </button>
          ) : (
            <p className="text-muted fs-5">Все студенты загружены</p>
          )}
        </div>
      )}
    </div>
  );
}

export default StudentList;
