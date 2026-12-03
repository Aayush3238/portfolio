import './Footer.css';

export default function Footer({ scrollToSection }) {
  return (
    <footer className="footer">
      <div className="container footer-inner mono-sm">
        <span>© {new Date().getFullYear()} AAYUSH KUMAR</span>
        <span className="footer-mid">BUILT WITH REACT · THREE · TOO MUCH COFFEE</span>
        <button onClick={() => scrollToSection('top')}>BACK TO TOP ↑</button>
      </div>
    </footer>
  );
}
