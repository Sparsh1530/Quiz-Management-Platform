import { useEffect, useState } from "react";
import api from "../services/api";

function UserManagement() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [message, setMessage] = useState("");

  const fetchStudents = async (keyword = "") => {
    try {
      const response = await api.get(
        `/users?search=${encodeURIComponent(keyword)}`
      );

      setStudents(response.data);
    } catch (error) {
      console.error("Failed to load students:", error);

      setMessage(
        error.response?.data ||
          "Unable to load students."
      );
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;

    setSearch(value);
    fetchStudents(value);
  };

  const handleStatus = async (student) => {
    try {
      await api.patch(
        `/users/${student.id}/status?active=${!student.active}`
      );

      setMessage(
        `Student ${
          student.active ? "deactivated" : "activated"
        } successfully.`
      );

      fetchStudents(search);
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data ||
          "Failed to update student status."
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/users/${id}`);

      setMessage("Student deleted successfully.");

      if (selectedStudent?.id === id) {
        setSelectedStudent(null);
        setAttempts([]);
      }

      fetchStudents(search);
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data ||
          "Failed to delete student."
      );
    }
  };

  const viewProfile = async (student) => {
    try {
      const studentResponse = await api.get(
        `/users/${student.id}`
      );

      const attemptResponse = await api.get(
        `/users/${student.id}/attempts`
      );

      setSelectedStudent(studentResponse.data);
      setAttempts(attemptResponse.data);
    } catch (error) {
      console.error(error);

      setMessage(
        error.response?.data ||
          "Unable to load student profile."
      );
    }
  };

  return (
    <div>
      <h1>User Management</h1>

      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={handleSearch}
      />

      {message && <p>{message}</p>}

      <h2>Students</h2>

      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        students.map((student) => (
          <div key={student.id}>
            <h3>{student.name}</h3>

            <p>{student.email}</p>

            <p>
              Status:{" "}
              {student.active
                ? "Active"
                : "Inactive"}
            </p>

            <p>
              Quizzes Attempted:{" "}
              {student.quizzesAttempted}
            </p>

            <p>
              Average Score:{" "}
              {Number(
                student.averageScore
              ).toFixed(2)}
              %
            </p>

            <p>
              Highest Score:{" "}
              {Number(
                student.highestScore
              ).toFixed(2)}
              %
            </p>

            <button
              onClick={() => viewProfile(student)}
            >
              View Profile
            </button>

            <button
              onClick={() =>
                handleStatus(student)
              }
            >
              {student.active
                ? "Deactivate"
                : "Activate"}
            </button>

            <button
              onClick={() =>
                handleDelete(student.id)
              }
            >
              Delete
            </button>

            <hr />
          </div>
        ))
      )}

      {selectedStudent && (
        <div>
          <h2>Student Profile</h2>

          <p>
            Name: {selectedStudent.name}
          </p>

          <p>
            Email: {selectedStudent.email}
          </p>

          <p>
            Registered:{" "}
            {selectedStudent.createdAt}
          </p>

          <p>
            Average Score:{" "}
            {Number(
              selectedStudent.averageScore
            ).toFixed(2)}
            %
          </p>

          <p>
            Highest Score:{" "}
            {Number(
              selectedStudent.highestScore
            ).toFixed(2)}
            %
          </p>

          <h3>Quiz History</h3>

          {attempts.length === 0 ? (
            <p>No attempts yet.</p>
          ) : (
            attempts.map((attempt) => (
              <div key={attempt.attemptId}>
                <strong>
                  {attempt.quizTitle}
                </strong>

                <p>
                  Status: {attempt.status}
                </p>

                {attempt.percentage != null && (
                  <p>
                    Score:{" "}
                    {Number(
                      attempt.percentage
                    ).toFixed(2)}
                    %
                  </p>
                )}

                {attempt.passed != null && (
                  <p>
                    Result:{" "}
                    {attempt.passed
                      ? "PASS"
                      : "FAIL"}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default UserManagement;