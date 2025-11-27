const About = () => {

  const pageStyle = {
    backgroundColor: "black",
    minHeight: "100vh",
    paddingTop: "40px",
    paddingBottom: "40px"
  };

  const containerStyle = {
    color: "white",
    backgroundColor: "gray",
    padding: "30px",
    borderRadius: "75px",
    width: "80%",
    margin: "40px auto",
    lineHeight: "1.6",
    fontSize: "18px",
    fontFamily: "Arial, sans-serif",
    boxShadow: "0 0 50px lightgreen",
    textAlign: "justify"
  };

  const headingStyle = {
    color: "white",
    
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "15px",
    textAlign: "center"
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <h2 style={headingStyle}>About ITVEDANT</h2>

        Itvedant is an IT training institute in India that offers both online and classroom courses in fields like Full Stack Development, Data Science, and Digital Marketing, emphasizing a hands-on approach with placement assistance. Founded in 2012, it has over 12 years of experience and aims to provide career guidance, global certifications, and job placement opportunities to students with its partner companies. Itvedant has branches in multiple cities, including Pune, Mumbai, and Bangalore, and has trained over 40,000 students.
      </div>
    </div>
  );
};

export default About;
