import axios from "axios";
import { useEffect, useState } from "react";

interface Article {
  id: number;
  title: string;
  url: string;
  image_url: string;
}

export default function NewsApp() {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    axios
      .get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
      .then((res) => setArticles(res.data.results))
      .catch(console.error);
  }, []);

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Tin tức</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1rem",
        }}
      >
        {articles.map((a) => (
          <div
            key={a.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "1rem",
            }}
          >
            <img
              src={a.image_url}
              alt={a.title}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h4>{a.title}</h4>
            <a href={a.url} target="_blank">
              Xem bài viết
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
