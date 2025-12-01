import { useState, useEffect, useRef } from "react";
import "./page.css";

export default function Page() {
  const [versions, setVersions] = useState([]);
  const textRef = useRef();

  useEffect(() => {
    loadVersions();
  }, []);

  const loadVersions = async () => {
    const response = await fetch("https://mini-audit-backend-dzhm.onrender.com/versions");

    if (response.ok) {
      const data = await response.json();
      setVersions(data);  // <-- assume your backend returns an array
    }
  };

  const textSubmit = async (e) => {
    e.preventDefault();

    const newText = textRef.current.value;

    const response = await fetch("https://mini-audit-backend-dzhm.onrender.com/text", {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
      },
      body: newText,
    });

    if (response.ok) {
      // reload list after submit
      loadVersions();

      // clear textarea
      textRef.current.value = "";
    }
  };

  return (
    <div className="page">
      <textarea ref={textRef} placeholder="Enter text"></textarea>
      <button onClick={textSubmit}>Submit Text</button>

      <div className="versions">
        <h3>Versions:</h3>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Timestamp</th>
                    <th>Old Length</th>
                    <th>New Length</th>
                </tr>
            </thead>
             <tbody>
                {versions.map((version) => (
                        <tr key={version.id}>
                            <td>{version.id}</td>
                            <td>{version.timestamp}</td>
                            <td>{version.oldLength}</td>
                            <td>{version.newLength}</td>
                        </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
}
