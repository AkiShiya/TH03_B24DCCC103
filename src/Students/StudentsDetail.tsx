import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

export default function StudentDetail() {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setStudent(res.data))
      .catch(console.error);
  }, [id]);

  if (!student) return <p style={{ padding: "2rem" }}>Đang tải dữ liệu...</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          padding: "2rem",
          maxWidth: "600px",
          margin: "auto",
        }}
      >
        <h2>Chi tiết sinh viên</h2>
        <p>
          <strong>Tên:</strong> {student.name}
        </p>
        <p>
          <strong>Email:</strong> {student.email}
        </p>
        <p>
          <strong>Điện thoại:</strong> {student.phone}
        </p>
        <p>
          <strong>Website:</strong> {student.website}
        </p>

        <Link
          to="/students"
          style={{ color: "purple", textDecoration: "none" }}
        >
          ← Quay lại danh sách
        </Link>
      </div>
    </div>
  );
}
