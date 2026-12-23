import "./Footer.css";
import { Link } from "react-router-dom";
import { useConfiguracoes } from "../context/ConfiguracoesContext";

function Footer() {
  const { configuracoes } = useConfiguracoes();

  const numeroWhatsapp = (configuracoes.whatsapp || "").replace(/\D/g, "");

  const whatsapp = numeroWhatsapp
    ? `https://wa.me/${numeroWhatsapp}`
    : "#";

  const instagram = configuracoes.instagram || "#";

  return (
    <footer className="footer">
      <div className="footer-main">

        {/* MARCA */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img
              src={`${import.meta.env.BASE_URL}image/logo-hyperc.png`}
              alt={configuracoes.nomeLoja}
              className="footer-logo-image"
            />
          </Link>

          <p>{configuracoes.descricao}</p>

          <a
            href={instagram}
            className="footer-instagram"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram <span>↗</span>
          </a>
        </div>

        {/* NAVEGAÇÃO */}
       <div className="footer-column">
          <h3>NAVEGAÇÃO</h3>

          <Link to="/">Início</Link>
          <Link to="/loja">Todos os produtos</Link>

          <Link to="/" state={{ scrollTo: "categorias" }}>
            Categorias
          </Link>

          <Link to="/" state={{ scrollTo: "novidades" }}>
            Novidades
          </Link>

          <Link to="/" state={{ scrollTo: "ofertas" }}>
            Ofertas
          </Link>
        </div>

        {/* ATENDIMENTO */}
        <div className="footer-column">
          <h3>ATENDIMENTO</h3>

          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            Fale conosco
          </a>

          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>

          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            Dúvidas e informações
          </a>

          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            Trocas e devoluções
          </a>
        </div>

        {/* CONTATO */}
        <div className="footer-column footer-contact">
          <h3>FALE COM A HYPERC</h3>

          <p>
            Precisa de ajuda?
            <br />
            Estamos à disposição para atender você.
          </p>

          <a
            className="footer-whatsapp"
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>WhatsApp</span>
            <strong>{configuracoes.whatsapp} ↗</strong>
          </a>

          <span className="footer-contact-label">
            ATENDIMENTO DIRETO
          </span>
        </div>
      </div>

      {/* ASSINATURA INFERIOR */}
      <div className="footer-bottom">
        <span>
          © 2026 HYPERC. Todos os direitos reservados.
        </span>

        <div className="footer-legal">
          <div className="footer-legal">
            <span>Privacidade</span>
            <span>Termos de uso</span>
          </div>
        </div>

        <span className="footer-signature">
          URBAN • SPORT • LIFESTYLE
        </span>
      </div>
    </footer>
  );
}

export default Footer;
