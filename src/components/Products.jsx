
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

import ProductCard from "./ProductCard";

import "./Products.css";

function Products() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    setCarregando(true);

    const produtosRef = collection(db, "produtos");

    const cancelarInscricao = onSnapshot(
      produtosRef,
      (snapshot) => {
        const produtosFirebase = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        const produtosAtivos = produtosFirebase.filter(
          (produto) => produto.ativo !== false
        );

        setProdutos(produtosAtivos);
        setCarregando(false);
      },
      (error) => {
        console.error(
          "Erro ao acompanhar produtos do Firebase:",
          error
        );

        setProdutos([]);
        setCarregando(false);
      }
    );

    return () => cancelarInscricao();
  }, []);

  return (
    <section className="products" id="novidades">
      <div className="products-header">
        <div>
          <span className="section-label">
            SELEÇÃO EXCLUSIVA HYPERC
          </span>

          <h2>Novidades</h2>

          <p>
            Peças selecionadas para quem tem estilo e personalidade.
          </p>
        </div>

        <Link to="/loja" className="view-all">
            Ver coleção completa
            <span>→</span>
          </Link>
      </div>

      {carregando ? (
        <div className="products-message">
          <span className="products-loader"></span>
          Carregando nossa coleção...
        </div>
      ) : produtos.length === 0 ? (
        <div className="products-message">
          <h3>Novidades chegando!</h3>
          <p>
            Estamos preparando uma seleção especial para você.
          </p>
        </div>
      ) : (
        <div className="products-grid">
          {produtos.map((produto) => {
            const preco =
              typeof produto.preco === "number"
                ? produto.preco
                : Number(produto.preco) || 0;

            const precoPromocional =
              produto.precoPromocional !== null &&
              produto.precoPromocional !== undefined &&
              produto.precoPromocional !== ""
                ? Number(produto.precoPromocional)
                : null;

            const temPromocao =
              precoPromocional !== null &&
              Number.isFinite(precoPromocional);

            return (
              <ProductCard
                key={produto.id}
                produto={{
                  ...produto,

                  preco: temPromocao
                    ? `R$ ${precoPromocional
                        .toFixed(2)
                        .replace(".", ",")}`
                    : `R$ ${preco
                        .toFixed(2)
                        .replace(".", ",")}`,

                  precoAntigo: temPromocao
                    ? `R$ ${preco
                        .toFixed(2)
                        .replace(".", ",")}`
                    : null,
                }}
              />
            );
          })}
        </div>
      )}

    </section>
  );
}

export default Products;
