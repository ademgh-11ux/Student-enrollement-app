function getStatusClasses(status) {
  if (status === 'Active') {
    return 'bg-emerald-100 text-emerald-700 ring-emerald-200';
  }

  if (status === 'Pending') {
    return 'bg-amber-100 text-amber-700 ring-amber-200';
  }

  return 'bg-slate-100 text-slate-700 ring-slate-200';
}

function StudentList({
  students,
  isLoading,
  onDelete,
  onStatusChange,
  statusUpdatingId,
  deletingId
}) {
  return (
    <div className="rounded border bg-white p-6 shadow">
      <h2 className="mb-4 text-2xl font-bold text-slate-800">Enrollment Records</h2>

      {isLoading ? (
        <div className="py-8 text-center text-slate-500">
          Loading student records...
        </div>
      ) : students.length === 0 ? (
        <div className="py-8 text-center text-slate-500">
          No students found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-slate-200">
            <thead className="bg-slate-100 text-left text-sm text-slate-700">
              <tr>
                <th className="border px-4 py-3">Student Name</th>
                <th className="border px-4 py-3">Programme</th>
                <th className="border px-4 py-3">Enrollment Status</th>
                <th className="border px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const nextStatus =
                  student.enrollmentStatus === 'Active' ? 'Pending' : 'Active';

                return (
                  <tr key={student.id}>
                    <td className="border px-4 py-3">{student.studentName}</td>
                    <td className="border px-4 py-3">{student.programme}</td>
                    <td className="border px-4 py-3">
                      <span
                        className={`inline-block rounded px-3 py-1 text-sm font-semibold ${getStatusClasses(student.enrollmentStatus)}`}
                      >
                        {student.enrollmentStatus}
                      </span>
                    </td>
                    <td className="border px-4 py-3">
                      <div className="flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => onStatusChange(student.id, nextStatus)}
                          disabled={statusUpdatingId === student.id}
                          className="rounded bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700 disabled:bg-slate-400"
                        >
                          {statusUpdatingId === student.id ? 'Updating...' : `Set ${nextStatus}`}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(student.id)}
                          disabled={deletingId === student.id}
                          className="rounded bg-red-500 px-3 py-2 text-sm text-white hover:bg-red-600 disabled:bg-slate-400"
                        >
                          {deletingId === student.id ? 'Deleting...' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentList;
