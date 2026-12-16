
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  lerFavoritos,
  alternarFavorito,
  observarFavoritos,
} from "../utils/favoritos";

import "./ProductCard.css";

function ProductCard({ produto }) {
  const navigate = useNavigate();

  const [favoritos, setFavoritos] = useState(
    () => lerFavoritos()
  );

  useEffect(() => {
    return observarFavoritos(setFavoritos);
  }, []);

  const favorito = favoritos.includes(String(produto.id));

  const imagem =
    produto.imagens?.[0] || produto.imagem || "";

  const tag =
    Array.isArray(produto.tags) && produto.tags.length > 0
      ? produto.tags[produto.tags.length - 1]
      : produto.tag;

  const abrirProduto = () => {
    navigate(`/loja/produto/${produto.id}`);
  };

  const clicarFavorito = (e) => {
    e.stopPropagation();

    setFavoritos(alternarFavorito(produto.id));
  };

  const tratarTeclado = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      abrirProduto();
    }
  };

  return (
    <article className="product-card">

      <div
        className="product-image-container"
        onClick={abrirProduto}
        role="link"
        tabIndex={0}
        aria-label={`Ver detalhes de ${produto.nome}`}
        onKeyDown={tratarTeclado}
      >

        {tag && (
          <span className="product-tag">
            {tag}
          </span>
        )}

        <button
          type="button"
          className={`favorite-button ${favorito ? "favoritado" : ""}`}
          aria-label={
            favorito
              ? `Remover ${produto.nome} dos favoritos`
              : `Adicionar ${produto.nome} aos favoritos`
          }
          aria-pressed={favorito}
          title={
            favorito
              ? "Remover dos favoritos"
              : "Adicionar aos favoritos"
          }
          onClick={clicarFavorito}
        >
          {favorito ? "♥" : "♡"}
        </button>

        {imagem ? (
          <img
            src={imagem}
            alt={produto.nome || "Produto HYPERC"}
            className="product-image"
            loading="lazy"
          />
        ) : (
          <div className="product-image-placeholder">
            HYPERC
          </div>
        )}

        <button
          type="button"
          className="quick-add"
          onClick={(e) => {
            e.stopPropagation();
            abrirProduto();
          }}
        >
          Ver produto
        </button>

      </div>

      <div
        className="product-info"
        onClick={abrirProduto}
        role="link"
        tabIndex={0}
        aria-label={`Ver detalhes de ${produto.nome}`}
        onKeyDown={tratarTeclado}
      >

        <span className="product-category">
          {produto.categoria || "HYPERC"}
        </span>

        <h3>{produto.nome}</h3>

        <div className="product-price">

          {produto.precoAntigo && (
            <span className="old-price">
              {produto.precoAntigo}
            </span>
          )}

          <span className="current-price">
            {produto.preco}
          </span>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;
