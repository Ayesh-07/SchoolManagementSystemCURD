import React, { useState } from "react";

const StudentManagement = () => {
    const [students, setStudents] = useState([
        { id: 1, name: "Ahmed Raza", email: "ahmed@example.com", status: "Applied", appliedDate: "2023-10-20" },
        { id: 2, name: "Fatima Noor", email: "fatima@example.com", status: "Accepted", appliedDate: "2023-10-15" },
        { id: 3, name: "Usman Ali", email: "usman@example.com", status: "Rejected", appliedDate: "2023-10-22" },
        { id: 4, name: "Aisha Khan", email: "aisha@example.com", status: "Applied", appliedDate: "2023-11-01" },
    ]);

    const [showModal, setShowModal] = useState(false);
    const [currentStudent, setCurrentStudent] = useState({
        id: null,
        name: "",
        email: "",
        status: "Applied",
        appliedDate: "",
    });

    // Open modal for Add or Edit
    const openModal = (student = null) => {
        if (student) {
            setCurrentStudent(student); // Prefill for edit
        } else {
            setCurrentStudent({
                id: null,
                name: "",
                email: "",
                status: "Applied",
                appliedDate: "",
            });
        }
        setShowModal(true);
    };

    // Add or Update Student
    const handleSaveStudent = (e) => {
        e.preventDefault();

        if (currentStudent.id) {
            // Update existing student
            setStudents(
                students.map((s) => (s.id === currentStudent.id ? currentStudent : s))
            );
        } else {
            // Add new student
            setStudents([
                ...students,
                { ...currentStudent, id: Date.now(), appliedDate: new Date().toISOString().slice(0, 10) },
            ]);
        }

        setShowModal(false);
    };

    // Delete Student
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            setStudents(students.filter((s) => s.id !== id));
        }
    };

    return (
        <div className="container mx-auto">
            <h1 className="text-4xl font-extrabold text-slate-800 mb-8 border-b-2 border-slate-300 pb-3">
                Student Management
            </h1>


            <div className="flex justify-end mb-6">
                <button
                    className="bg-green-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-green-700 transition duration-200 flex items-center"
                    onClick={() => openModal()}
                >
                    <span className="text-xl mr-2">+</span> Add New Student
                </button>
            </div>


            <div className="overflow-x-auto shadow-xl rounded-lg bg-white">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applied Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="bg-white divide-y divide-gray-200">
                        {students.map((student) => (
                            <tr key={student.id}>
                                <td className="px-6 py-4 whitespace-nowrap">{student.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{student.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{student.appliedDate}</td>

                                <td className="px-6 py-4 whitespace-nowrap">
                                    <select
                                        value={student.status}

                                        onChange={(e) =>
                                            setStudents(
                                                students.map((s) =>
                                                    s.id === student.id ? { ...s, status: e.target.value } : s
                                                )
                                            )
                                        }
                                        className={
                                            student.status === "Accepted"
                                                ? "text-green-600 font-semibold"
                                                : student.status === "Rejected"
                                                    ? "text-red-600 font-semibold"
                                                    : "text-yellow-600 font-semibold"
                                        } >
                                        <option value="Applied">Applied</option>
                                        <option value="Accepted">Accepted</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                </td>

                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button
                                        className="text-blue-600 hover:text-blue-800 mr-4 transition duration-150"
                                        onClick={() => openModal(student)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="text-red-600 hover:text-red-800 transition duration-150"
                                        onClick={() => handleDelete(student.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>


            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <div className="bg-white p-6 w-96 rounded-lg shadow-xl">
                        <h2 className="text-2xl font-bold mb-4">
                            {currentStudent.id ? "Edit Student" : "Add Student"}
                        </h2>

                        <form onSubmit={handleSaveStudent} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Name"
                                value={currentStudent.name}
                                onChange={(e) =>
                                    setCurrentStudent({ ...currentStudent, name: e.target.value })
                                }
                                required
                                className="w-full border rounded-md p-2"
                            />

                            <input
                                type="email"
                                placeholder="Email"
                                value={currentStudent.email}
                                onChange={(e) =>
                                    setCurrentStudent({ ...currentStudent, email: e.target.value })
                                }
                                required
                                className="w-full border rounded-md p-2"
                            />

                            <select
                                value={currentStudent.status}
                                onChange={(e) =>
                                    setCurrentStudent({ ...currentStudent, status: e.target.value })
                                }
                                className="w-full border rounded-md p-2"
                            >
                                <option value="Applied">Applied</option>
                                <option value="Accepted">Accepted</option>
                                <option value="Rejected">Rejected</option>
                            </select>

                            <div className="flex justify-end gap-4 mt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 border rounded-md"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                                >
                                    {currentStudent.id ? "Update" : "Add"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentManagement;
