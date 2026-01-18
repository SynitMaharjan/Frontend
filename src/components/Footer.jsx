import "./styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        
        <p className="footer__copy">
          © {new Date().getFullYear()} Linkly. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;

