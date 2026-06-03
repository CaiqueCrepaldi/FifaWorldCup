import logo2026 from '../assets/logo-2026.svg'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={logo2026} alt="FIFA World Cup 2026" className="footer-logo-img" />
            <p>Projeto portfólio demonstrando domínio de React, TypeScript e CSS profissional.</p>
          </div>
          <div className="footer-col">
            <h4>Fontes</h4>
            <ul>
              <li>FIFA.com</li>
              <li>Wikipedia</li>
              <li>Transfermarkt</li>
              <li>FlagCDN</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Tecnologias</h4>
            <ul>
              <li>React 18 + TypeScript</li>
              <li>Vite · CSS3</li>
              <li>Wikipedia REST API</li>
              <li>IntersectionObserver</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Desenvolvido como projeto portfólio — Copa do Mundo FIFA 2026</p>
          <p>Feito com ❤️ por <strong>Caique Crepaldi</strong></p>
        </div>
      </div>
    </footer>
  )
}
