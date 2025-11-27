const Placement = () => {
  const companiesList = [
    "Microsoft",
    "Google",
    "Amazon",
    "Oracle",
    "Red Hat",
    "Infosys",
    "HCL Technologies",
    "Tech Mahindra",
    "Accenture",
    "Cognizant",
    "Capgemini",
    "Tata Consultancy Services (TCS)",
    "EXL Analytics",
    "Tiger Analytics",
    "Mastercard",
    "PhonePe"
  ];

  const pageStyle = {
    backgroundColor: "black",
    minHeight: "100vh",
    padding: "30px 0",
  };

  const containerStyle = {
    width: "60%",
    margin: "0 auto",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    color: "white",
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <h2>Companies</h2>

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
                Company Name
              </th>
            </tr>
          </thead>

          <tbody>
            {companiesList.map((company, index) => (
              <tr
                key={index}
                style={{
                  backgroundColor: index % 2 === 0 ? "#f2f2f2" : "white",
                }}
              >
                <td
                  style={{
                    border: "1px solid #333",
                    padding: "12px",
                    color: "black",
                  }}
                >
                  {index + 1}
                </td>
                <td
                  style={{
                    border: "1px solid #333",
                    padding: "12px",
                    color: "black",
                  }}
                >
                  {company}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Placement;
