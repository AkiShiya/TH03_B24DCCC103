import React, { useState } from "react";
import axios from "axios";

const Weather: React.FC = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!city.trim()) {
      setError("Vui lòng nhập tên thành phố");
      return;
    }

    try {
      const res = await axios.get(`https://wttr.in/${city}?format=j1`);
      if (!res.data.current_condition) {
        setError("Không tìm thấy thông tin thời tiết cho thành phố này");
        setWeather(null);
      } else {
        setWeather(res.data);
        setError("");
      }
    } catch {
      setError("Lỗi khi lấy dữ liệu");
      setWeather(null);
    }
  };

  return (
    <div>
      <h2>Thời tiết</h2>
      <input
        type="text"
        placeholder="Nhập tên thành phố..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleSearch}>Xem</button>

      {error && <p>{error}</p>}

      {weather && !error && (
        <div>
          <h3>Nhiệt độ: {weather.current_condition[0].temp_C}°C</h3>
          <p>Thời tiết: {weather.current_condition[0].weatherDesc[0].value}</p>
          <p>Độ ẩm: {weather.current_condition[0].humidity}%</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
