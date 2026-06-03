import { useState } from 'react';

function StudentForm({ onStudentAdded, isSubmitting }) {
  const [studentName, setStudentName] = useState('');
  const [programme, setProgramme] = useState('');
  const [enrollmentStatus, setEnrollmentStatus] = useState('Pending');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newStudent = {
      studentName: studentName.trim(),
      programme: programme.trim(),
      enrollmentStatus
    };

    await onStudentAdded(newStudent);

    setStudentName('');
    setProgramme('');
    setEnrollmentStatus('Pending');
  };

  return (
    <form onSubmit={handleSubmit} className="rounded border bg-white p-6 shadow">
      <div>
        <h2 className="mb-4 text-2xl font-bold text-slate-800">Student Registration Form</h2>
      </div>

      <div>
        <label className="mb-2 block font-medium text-slate-700">Student Name</label>
        <input
          type="text"
          className="w-full rounded border border-slate-300 px-3 py-2"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          placeholder="Enter student name"
          required
        />
      </div>

      <div className="mt-4">
        <label className="mb-2 block font-medium text-slate-700">Programme</label>
        <input
          type="text"
          className="w-full rounded border border-slate-300 px-3 py-2"
          value={programme}
          onChange={(e) => setProgramme(e.target.value)}
          placeholder="Enter programme"
          required
        />
      </div>

      <div className="mt-4">
        <label className="mb-2 block font-medium text-slate-700">Enrollment Status</label>
        <select
          className="w-full rounded border border-slate-300 px-3 py-2"
          value={enrollmentStatus}
          onChange={(e) => setEnrollmentStatus(e.target.value)}
        >
          <option value="Pending">Pending</option>
          <option value="Active">Active</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-slate-400"
      >
        {isSubmitting ? 'Registering...' : 'Register Student'}
      </button>
    </form>
  );
}
export default StudentForm;
