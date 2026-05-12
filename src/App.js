import './App.css';

function App() {
  return (
    <div>

      <nav className="navbar">
        <h1>Dharshini Portfolio</h1>
      </nav>

      <section className="section">
        <h2>About Me</h2>
        <p>I am learning Full Stack Development.</p>
      </section>

      <section className="section">
        <h2>Skills</h2>
        <p>HTML, CSS, JavaScript, React, Node.js</p>
      </section>

      <section className="section">

  <h2>Projects</h2>

  <div className="project-card">
    <h3>Personal Portfolio Website</h3>
    <p>Built using React.js and CSS.</p>
  </div>

  <div className="project-card">
    <h3>Student Management System</h3>
    <p>Created using HTML, CSS and JavaScript.</p>
  </div>

</section>

      <section className="section">
  <h2>Contact</h2>

  <p>Email: dharshini@gmail.com</p>

  <a href="https://instagram.com" target="_blank" rel="noreferrer">
  Instagram
</a>

<br /><br />

<a href="https://github.com" target="_blank" rel="noreferrer">
  GitHub
</a>

<br /><br />

<a href="https://linkedin.com" target="_blank" rel="noreferrer">
  LinkedIn
</a>

</section>

    </div>
  );
}

export default App;
