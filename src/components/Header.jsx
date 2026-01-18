import "./styles/Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          <img 
            src={"/src/assets/logo.png"}
            className="logo"
            alt="Company Logo"
          />
          <a href="">Linkly</a>
        </div>

        <nav className="header__nav">
          <a href="#home">Home</a> |{" "}
          <a href="#about">About</a> |{" "}
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
