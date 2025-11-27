const Cources = () => {
  const courseList = [
    "AI/ML Engineer",
    "JAVA",
    "DATA ANALYST",
    "DATA SCIENTIST",
    "Python",
    "CLOUD ENGINEER",
    "AWS/AZURE/GCP ENGINEER"
  ];

  const pageStyle = {
    backgroundColor: "black",
    minHeight: "100vh",
    paddingTop: "30px",
    paddingBottom: "30px",
  };

  const containerStyle = {
    width: "50%",
    margin: "0 auto",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 12px rgba(0, 0, 0, 0.2)",
  };

  return (
    <div style={pageStyle}>
      <style>
        {`
          .row-hover:hover {
            background-color: #d6e4ff;
            cursor: pointer;
          }
        `}
      </style>

      <div style={containerStyle}>
        <h2>Available Courses</h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr>
              <th
                style={{
                  border: "1px solid #333",
                  padding: "12px",
                  backgroundColor: "#007bff",
                  color: "white",
                }}
              >
                Sr. No.
              </th>
              <th
                style={{
                  border: "1px solid #333",
                  padding: "12px",
                  backgroundColor: "#007bff",
                  color: "white",
                }}
              >
                Course Name
              </th>
            </tr>
          </thead>

          <tbody>
            {courseList.map((course, index) => (
              <tr
                key={index}
                className="row-hover"
                style={{
                  backgroundColor: index % 2 === 0 ? "#f2f2f2" : "white",
                }}
              >
                <td style={{ border: "1px solid #333", padding: "12px" }}>
                  {index + 1}
                </td>
                <td style={{ border: "1px solid #333", padding: "12px" }}>
                  {course}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Cources;
