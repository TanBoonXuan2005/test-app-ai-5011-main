import React, { useState } from "react";

const Counter = () => {
  const [entryCount, setEntryCount] = useState(0);
  const [exitCount, setExitCount] = useState(0);
  const [actions, setActions] = useState([]);

  const recordAction = (type) => {
    const newAction = {
      type,
      time: new Date().toLocaleString(),
    };

    setActions((prev) => [newAction, ...prev].slice(0, 10));
  };

  const updateEntry = () => {
    setEntryCount(entryCount + 1);
    recordAction("Entry");
  };

  const updateExit = () => {
    setExitCount(exitCount + 1);
    recordAction("Exit");
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "400px",
        margin: "auto",
        textAlign: "center",
        border: "1px solid #ccc",
        borderRadius: "10px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h1 style={{ marginBottom: "20px", color: "#333" }}>Counter</h1>

      <div style={{ marginBottom: "20px" }}>
        <p style={{ fontSize: "18px", margin: "10px 0" }}>
          <strong>Entries:</strong>{" "}
          <span style={{ fontWeight: "bold", color: "#28a745" }}>
            {entryCount}
          </span>
        </p>
        <button
          className="btn btn-success"
          onClick={updateEntry}
          style={{ padding: "10px 20px", fontSize: "16px" }}
          aria-label="Add an entry"
        >
          Add Entry
        </button>
      </div>

      <div style={{ marginBottom: "30px" }}>
        <p style={{ fontSize: "18px", margin: "10px 0" }}>
          <strong>Exits:</strong>{" "}
          <span style={{ fontWeight: "bold", color: "#dc3545" }}>
            {exitCount}
          </span>
        </p>
        <button
          className="btn btn-danger"
          onClick={updateExit}
          style={{ padding: "10px 20px", fontSize: "16px" }}
          aria-label="Add an exit"
        >
          Add Exit
        </button>
      </div>

      {/* Action History Table */}
      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Action</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {actions.length === 0 ? (
            <tr>
              <td colSpan="3" className="text-center">
                No actions recorded
              </td>
            </tr>
          ) : (
            actions.map((action, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td
                  className={
                    action.type === "Entry"
                      ? "text-success fw-bold"
                      : "text-danger fw-bold"
                  }
                >
                  {action.type}
                </td>
                <td>{action.time}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Counter;
