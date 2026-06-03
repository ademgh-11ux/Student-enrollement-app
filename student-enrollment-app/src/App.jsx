import { useEffect, useState } from 'react';
import axios from 'axios';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

function App() {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusUpdatingId, setStatusUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5275/api/students';

  const fetchStudents = async () => {
    try {
      setErrorMessage('');
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch {
      setErrorMessage('Unable to load student records.');
    } finally {
      setIsLoading(false);
    }
  };

  const addStudent = async (student) => {
    try {
      setIsSubmitting(true);
      setErrorMessage('');
      await axios.post(API_URL, student);
      await fetchStudents();
    } catch {
      setErrorMessage('Unable to register student.');
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateStudentStatus = async (id, enrollmentStatus) => {
    try {
      setStatusUpdatingId(id);
      setErrorMessage('');
      await axios.put(`${API_URL}/${id}`, { enrollmentStatus });
      await fetchStudents();
    } catch {
      setErrorMessage('Unable to update enrollment status.');
    } finally {
      setStatusUpdatingId(null);
    }
  };

  const deleteStudent = async (id) => {
    try {
      setDeletingId(id);
      setErrorMessage('');
      await axios.delete(`${API_URL}/${id}`);
      await fetchStudents();
    } catch {
      setErrorMessage('Unable to delete student record.');
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-center text-3xl font-bold text-slate-800">
          Student Enrollment Management System
        </h1>

        {errorMessage ? (
          <div className="mb-4 rounded border border-red-300 bg-red-50 px-4 py-3 text-red-700">
            {errorMessage}
          </div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-2">
          <StudentForm onStudentAdded={addStudent} isSubmitting={isSubmitting} />

          <StudentList
            students={students}
            isLoading={isLoading}
            onDelete={deleteStudent}
            onStatusChange={updateStudentStatus}
            statusUpdatingId={statusUpdatingId}
            deletingId={deletingId}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
