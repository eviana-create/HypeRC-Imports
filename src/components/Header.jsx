
import { useState } from "react";
import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useCarrinho } from "../context/CarrinhoContext";
import { useConfiguracoes } from "../context/ConfiguracoesContext";

import "./Header.css";

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const { configuracoes } = useConfiguracoes();
  const { quantidadeTotal } = useCarrinho();

  const navigate = useNavigate();
  const location = useLocation();

  const fecharMenu = () => {
    setMenuAberto(false);
  };

  const voltarAoTopo = () => {
    fecharMenu();

    if (location.pathname === "/") {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
      return;
    }

    navigate("/");
  };

  const irParaSecao = (secao) => {
    fecharMenu();

    navigate("/", {
      state: {
        scrollTo: secao,
      },
    });
  };

  const irParaLoja = () => {
  fecharMenu();
  navigate("/loja?buscar=true");
};

  const irParaCarrinho = () => {
    fecharMenu();
    navigate("/carrinho");
  };

  return (
    <header className="header">
      <div className="header-container">

        {/* MENU MOBILE */}
        <button
          type="button"
          className="menu-button"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* LOGO HYPERC */}
        <button
          type="button"
          className="logo"
          onClick={voltarAoTopo}
          aria-label={`${configuracoes.nomeLoja} - Página inicial`}
        >
          <img
            src={`${import.meta.env.BASE_URL}image/logo-hyperc.png`}
            alt="HYPERC"
            className="logo-image"
          />
        </button>

        {/* MENU DESKTOP */}
        <nav className="desktop-nav">
          <button type="button" onClick={voltarAoTopo}>
            Início
          </button>

          <button
            type="button"
            onClick={() => irParaSecao("categorias")}
          >
            Categorias
          </button>

          <button
            type="button"
            onClick={() => irParaSecao("novidades")}
          >
            Novidades
          </button>

          <button
            type="button"
            onClick={() => irParaSecao("ofertas")}
          >
            Ofertas
          </button>

          <button type="button" onClick={irParaLoja}>
            Todos os produtos
          </button>
        </nav>

        {/* AÇÕES */}
        <div className="header-actions">

          {/* PESQUISA */}
          <button
            type="button"
            className="icon-button"
            aria-label="Pesquisar produtos"
            onClick={irParaLoja}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
          </button>

          {/* CARRINHO */}
          <button
            type="button"
            className="icon-button cart-button"
            aria-label={`Carrinho${quantidadeTotal > 0 ? `, ${quantidadeTotal} itens` : ""}`}
            onClick={irParaCarrinho}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 8H6" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>

            {quantidadeTotal > 0 && (
              <span className="cart-count">
                {quantidadeTotal}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* MENU MOBILE */}
      <div
        className={`mobile-menu ${menuAberto ? "open" : ""}`}
      >
        <button type="button" onClick={voltarAoTopo}>
          Início
        </button>

        <button
          type="button"
          onClick={() => irParaSecao("categorias")}
        >
          Categorias
        </button>

        <button
          type="button"
          onClick={() => irParaSecao("novidades")}
        >
          Novidades
        </button>

        <button
          type="button"
          onClick={() => irParaSecao("ofertas")}
        >
          Ofertas
        </button>

        <button type="button" onClick={irParaLoja}>
          Todos os produtos
        </button>

        <button type="button" onClick={irParaCarrinho}>
          Carrinho
          {quantidadeTotal > 0 && ` (${quantidadeTotal})`}
        </button>
      </div>
    </header>
  );
}

export default Header;
