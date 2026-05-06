import React, { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then((res) => res.json())
      .then((data) => {
        setData(JSON.stringify(data));
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>React + Express + PostgreSQL</h1>
      <p>{data}</p>
    </div>
  );
}

export default App;