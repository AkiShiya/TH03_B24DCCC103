import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

export default function StudentList() {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setStudents(res.data))
      .catch(console.error);
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Danh sách sinh viên</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((s) => (
          <li key={s.id} style={{ margin: "8px 0" }}>
            <Link
              to={`/students/${s.id}`}
              style={{
                textDecoration: "none",
                color: "#007bff",
                fontWeight: "bold",
              }}
            >
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
