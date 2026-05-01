import React from "react";

export default function Website() {
  return (
    <div style={{background:"black", color:"white", minHeight:"100vh", fontFamily:"sans-serif"}}>
      <nav style={{display:"flex", justifyContent:"space-between", padding:"20px", borderBottom:"1px solid #222"}}>
        <h1>bXd</h1>
        <div>
          <a href="#home" style={{marginRight:10, color:"white"}}>Home</a>
          <a href="#collection" style={{marginRight:10, color:"white"}}>Collection</a>
          <a href="#about" style={{marginRight:10, color:"white"}}>About</a>
          <a href="#contact" style={{color:"white"}}>Contact</a>
        </div>
      </nav>

      <section id="home" style={{textAlign:"center", padding:"100px 20px"}}>
        <h2>Luxury Redefined</h2>
        <p>Timeless fashion for modern lifestyle.</p>
      </section>

      <section id="collection" style={{textAlign:"center", padding:"60px 20px"}}>
        <h3>Collection</h3>
        <p>Coming soon...</p>
      </section>

      <section id="about" style={{textAlign:"center", padding:"60px 20px"}}>
        <h3>About</h3>
        <p>bXd is a lifestyle clothing brand focused on minimal design.</p>
      </section>

      <section id="contact" style={{textAlign:"center", padding:"60px 20px"}}>
        <h3>Contact</h3>
        <p>info@bxd.com</p>
      </section>
    </div>
  );
}
