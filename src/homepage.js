const Home = () => {

  const containerStyle = {
    textAlign: "center",
    width: "100%",
    height: "100vh",
    overflow: "hidden",
    position: "relative",
  };

  const imgStyle = {
    width: "100%",
    height: "100vh",
    objectFit: "fill",
  };

  const quoteStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    color: "white",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    padding: "20px 30px",
    borderRadius: "12px",
    fontSize: "24px",
    fontWeight: "bold",
    width: "70%",
    textAlign: "center",
    lineHeight: "1.5",
    boxShadow: "0 0 12px rgba(255,255,255,0.3)",
  };

  return (
    <div style={containerStyle}>
      
      <img 
        src={require('./ITV.png')} 
        alt="ITVEDANT" 
        style={imgStyle} 
      />

      <div style={quoteStyle}>
        "India's Leading and Trusted IT Training Institute Offering Classroom & Online Training"<br/>
        "When The Efforts Are Genuine, Numbers Speak Louder"<br/>
        "Turn Your Learning Into a Career That You're Proud Of"
      </div>

    </div>
  );
};

export default Home;
