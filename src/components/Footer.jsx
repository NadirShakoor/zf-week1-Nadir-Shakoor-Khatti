import  'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="main-footer">
      <p>&copy; {currentYear}</p>
      <div className="footer-links">
        <a href="mailto:nkhatti17@gmail.com">Email</a>
        <a href="https://github.com/NadirShakoor?tab=repositories" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </footer>
  );
}

export default Footer;