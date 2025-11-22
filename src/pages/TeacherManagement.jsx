import React, { useState } from "react";

const TeacherManagement = () => {
  const [teachers, setTeachers] = useState([
    { id: 1, name: "Dr. Ayan", subject: "Physics", email: "ali@school.com", phone: "0300-1234567" },
    { id: 2, name: "Ms. Zara Butt", subject: "English", email: "zara@school.com", phone: "0301-7654321" },
    { id: 3, name: "Engr. Saad Ahmed", subject: "Computer Science", email: "saad@school.com", phone: "0302-1122334" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [currentTeacher, setCurrentTeacher] = useState({ id: null, name: "", subject: "", email: "", phone: "" });

  // Open modal for Add or Edit
  const openModal = (teacher = null) => {
    if (teacher) {
      setCurrentTeacher(teacher); // prefill for edit
    } else {
      setCurrentTeacher({ id: null, name: "", subject: "", email: "", phone: "" }); // reset for add
    }
    setShowModal(true);
  };


  // Add or Update Teacher
  const handleSaveTeacher = (e) => {
    e.preventDefault();

    if (currentTeacher.id) {
      // Update existing teacher
      setTeachers(
        teachers.map((t) => (t.id === currentTeacher.id ? currentTeacher : t))
      );
    } else {
      // Add new teacher
      setTeachers([...teachers, { ...currentTeacher, id: Date.now() }]);
    }
    setShowModal(false);
  };

  
  // Delete Teacher
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this teacher?")) {
      setTeachers(teachers.filter((t) => t.id !== id));
    }
  };

  return (
    <div className="container mx-auto">
      <h1 className="text-4xl font-extrabold text-slate-800 mb-8 border-b-2 border-slate-300 pb-3">
        Teacher Management
      </h1>

    
      <div className="flex justify-end mb-6">
        <button
          className="bg-green-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-green-700 transition duration-200 flex items-center"
          onClick={() => openModal()}
        >
          <span className="text-xl mr-2">+</span> Add New Teacher
        </button>
      </div>

     
      <div className="overflow-x-auto shadow-xl rounded-lg bg-white">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {teachers.map((teacher) => (
              <tr key={teacher.id}>
                <td className="px-6 py-4 whitespace-nowrap">{teacher.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">{teacher.subject}</td>
                <td className="px-6 py-4 whitespace-nowrap">{teacher.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">{teacher.phone}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    className="text-blue-600 hover:text-blue-800 mr-4 transition duration-150"
                    onClick={() => openModal(teacher)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-red-600 hover:text-red-800 transition duration-150"
                    onClick={() => handleDelete(teacher.id)}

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
              {currentTeacher.id ? "Edit Teacher" : "Add Teacher"}
            </h2>

            <form onSubmit={handleSaveTeacher} className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                value={currentTeacher.name}
                onChange={(e) => setCurrentTeacher({ ...currentTeacher, name: e.target.value })}
                required
                className="w-full border rounded-md p-2"
              />
              <input
                type="text"
                placeholder="Subject"
                value={currentTeacher.subject}
                onChange={(e) => setCurrentTeacher({ ...currentTeacher, subject: e.target.value })}
                required
                className="w-full border rounded-md p-2"
              />
              <input
                type="email"
                placeholder="Email"
                value={currentTeacher.email}
                onChange={(e) => setCurrentTeacher({ ...currentTeacher, email: e.target.value })}
                required
                className="w-full border rounded-md p-2"
              />
              <input
                type="text"
                placeholder="Phone"
                value={currentTeacher.phone}
                onChange={(e) => setCurrentTeacher({ ...currentTeacher, phone: e.target.value })}
                className="w-full border rounded-md p-2"
              />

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
                  {currentTeacher.id ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherManagement;
