import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { students } from '../data/students';

function StudentDetail() {
  const { id } = useParams();
  const student = students.find(s => s.id === parseInt(id));

  if (!student) {
    return (
      <div className="container mt-5 text-center">
        <h2>Студент не найден</h2>
        <Link to="/" className="btn btn-primary mt-3">
          Вернуться к каталогу
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6">
          <div className="card shadow-lg">
            <img 
              src={student.image} 
              className="card-img-top img-fluid" 
              alt={student.name}
              style={{ objectFit: 'cover', height: '400px' }}
            />
            <div className="card-body">
              <h3 className="card-title mb-4">{student.name}</h3>
              <div className="info-section">
                <p className="mb-3">
                  <strong>ID:</strong> <span className="badge bg-secondary">{student.id}</span>
                </p>
                <p className="mb-3">
                  <strong>Группа:</strong> {student.group}
                </p>
                <p className="mb-3">
                  <strong>Год обучения:</strong> {student.year}
                </p>
                <p className="mb-4">
                  <strong>GPA:</strong> <span className="badge bg-success">{student.gpa}</span>
                </p>
              </div>
              
              <Link to="/" className="btn btn-primary w-100">
                ← Вернуться к каталогу
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDetail;
