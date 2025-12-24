import React from 'react';
import { Link } from 'react-router-dom';

function StudentCard({ student }) {
  return (
    <div className="card h-100 shadow-sm hover-card" style={{ cursor: 'pointer', transition: 'transform 0.3s ease' }}>
      <div className="d-flex" style={{ padding: '12px' }}>
        <img 
          src={student.image} 
          className="rounded-circle" 
          alt={student.name}
          style={{ width: '100px', height: '100px', objectFit: 'cover', flexShrink: 0, marginRight: '12px' }}
        />
        <div className="d-flex flex-column" style={{ flex: 1 }}>
          <h6 className="card-title mb-2">{student.name}</h6>
          <p className="card-text text-muted mb-2" style={{ fontSize: '0.85rem' }}>
            <div><strong>Группа:</strong> {student.group}</div>
            <div><strong>Год:</strong> {student.year}</div>
            <div><strong>GPA:</strong> <span className="badge bg-success">{student.gpa}</span></div>
          </p>
          <Link 
            to={`/student/${student.id}`} 
            className="btn btn-primary btn-sm mt-auto"
            style={{ textDecoration: 'none', alignSelf: 'flex-start' }}
          >
            Подробнее →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default StudentCard;
