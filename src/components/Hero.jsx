import 'react';
import profile from "../assets/profile.jpg"

function Hero(props) {
  const setPage = props.setPage;

  return (
    <section className="hero-section">
      <div className="hero-container">
        
        {/* Left Column: Text Content */}
        <div className="hero-content">
          <span className="hero-greeting">Hi, my name is</span>
          <h1 className="hero-title">
            Nadir Shakoor <span className="highlight-text">Khatti</span>
          </h1>
          <h2 className="hero-subtitle">Frontend Developer & Designer</h2>
          <p className="hero-desc">
            I am a frontend developer with hands-on experience in HTML, CSS, Bootstrap, TailwindCSS, JavaScript, and React.js. I focus on building clean, 
            responsive,and user-friendly interfaces, with a strong eye for detail and functionality. I enjoy turning ideas into smooth digital 
            experiences and continuously improving my skills to deliver better results in my work.
          </p>
          
          <div className="hero-btns">
            <button 
              className="btn btn-primary" 
              onClick={function() { if (setPage) setPage('projects'); }}
            >
              View Work
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={function() { if (setPage) setPage('contact'); }}
            >
              Contact Me
            </button>
          </div>
        </div>

        
        <div className="hero-visual">
          <div className="profile-wrapper">
            <div className="profile-gradient-ring"></div>
            <div className="profile-image-container">
              
              <img 
                src={profile}
                alt="Nadir Shakoor Khatti" 
                className="profile-img"
              />
            </div>

            <div className="floating-badge badge-1">💻 React</div>
            <div className="floating-badge badge-2">⚡ Vite</div>
            <div className="floating-badge badge-3">🎨 CSS</div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;