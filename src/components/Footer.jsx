
import "./Footer.css";
import {
  useConfiguracoes,
} from "../context/ConfiguracoesContext";

function Footer() {
  const { configuracoes } = useConfiguracoes();

  const numeroWhatsapp = (
    configuracoes.whatsapp || ""
  ).replace(/\D/g, "");

  const whatsapp = numeroWhatsapp
    ? `https://wa.me/${numeroWhatsapp}`
    : "#";

  const instagram = configuracoes.instagram || "#";

  return (
    <footer className="footer">

      <div className="footer-main">

        {/* MARCA */}

        <div className="footer-brand">

          <a href="/" className="footer-logo">
            <img
              src={`${import.meta.env.BASE_URL}image/logo-hyperc.png`}
              alt={configuracoes.nomeLoja}
              className="footer-logo-image"
            />
          </a>

          <p>
            {configuracoes.descricao}
          </p>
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

          <a href="/">Início</a>
          <a href="/loja">Todos os produtos</a>
          <a href="/#categorias">Categorias</a>
          <a href="/#novidades">Novidades</a>
          <a href="/#ofertas">Ofertas</a>

        </div>

        {/* ATENDIMENTO */}

        <div className="footer-column">

          <h3>ATENDIMENTO</h3>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Fale conosco
          </a>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Dúvidas e informações
          </a>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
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
            <strong>
                {configuracoes.whatsapp} ↗
              </strong>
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

          <a href="/#privacidade">
            Privacidade
          </a>

          <a href="/#termos">
            Termos de uso
          </a>

        </div>

        <span className="footer-signature">
          URBAN • SPORT • LIFESTYLE
        </span>

      </div>

    </footer>
  );
}

export default Footer;