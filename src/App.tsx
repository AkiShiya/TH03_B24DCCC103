import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import WeatherApp from "./Weather/Weather";
import StudentList from "./Students/Students";
import StudentDetail from "./Students/StudentsDetail";
import NewsApp from "./News/News";

export default function App() {
  return (
    <Router>
      <header style={{ background: "#007bff", padding: "10px 20px" }}>
        <nav style={{ display: "flex", gap: "20px" }}>
          <NavLink
            to="/weather"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Bài 1
          </NavLink>
          <NavLink
            to="/students"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Bài 2
          </NavLink>
          <NavLink
            to="/news"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Bài 3
          </NavLink>
        </nav>
      </header>

      <main style={{ backgroundColor: "#f4f4f4", minHeight: "100vh" }}>
        <Routes>
          <Route path="/" element={<WeatherApp />} />
          <Route path="/weather" element={<WeatherApp />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/news" element={<NewsApp />} />
        </Routes>
      </main>
    </Router>
  );
}
