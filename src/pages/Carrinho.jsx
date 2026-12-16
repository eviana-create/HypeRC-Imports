
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

import { useCarrinho } from "../context/CarrinhoContext";

import "./Carrinho.css";

const formatarPreco = (valor) => {
  const numero = Number(valor);

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number.isFinite(numero) ? numero : 0);
};

function Carrinho() {
  const navigate = useNavigate();

  const {
    itens,
    removerItem,
    aumentarQuantidade,
    diminuirQuantidade,
    subtotal,
    limparCarrinho,
    adicionarItem,
  } = useCarrinho();

  const [coresAbertas, setCoresAbertas] = useState({});
  const [produtosFirebase, setProdutosFirebase] = useState({});

  // Identifica os produtos únicos presentes no carrinho.
  const idsDosProdutos = [
    ...new Set(itens.map((item) => item.produtoId).filter(Boolean)),
  ].join("|");

  // Busca somente os documentos dos produtos do carrinho.
  useEffect(() => {
    let ativo = true;

    async function carregarProdutos() {
      if (!idsDosProdutos) {
        setProdutosFirebase({});
        return;
      }

      try {
        const ids = idsDosProdutos.split("|");

        const documentos = await Promise.all(
          ids.map((id) => getDoc(doc(db, "produtos", id)))
        );

        if (!ativo) return;

        const produtos = {};

        documentos.forEach((documento) => {
          if (documento.exists()) {
            produtos[documento.id] = {
              id: documento.id,
              ...documento.data(),
            };
          }
        });

        setProdutosFirebase(produtos);
      } catch (error) {
        console.error(
          "Erro ao carregar produtos do carrinho:",
          error
        );

        if (ativo) {
          setProdutosFirebase({});
        }
      }
    }

    carregarProdutos();

    return () => {
      ativo = false;
    };
  }, [idsDosProdutos]);

  const alternarCores = (itemId) => {
    setCoresAbertas((estadoAtual) => ({
      ...estadoAtual,
      [itemId]: !estadoAtual[itemId],
    }));
  };

  const adicionarOutraCor = (item, cor) => {
    const produto = produtosFirebase[item.produtoId];

    if (!produto) {
      alert("Não foi possível carregar os dados deste produto.");
      return;
    }

    if (cor === item.cor) return;

    const adicionado = adicionarItem({
      produto,
      tamanho: item.tamanho,
      cor,
      quantidade: 1,
    });

    if (adicionado) {
      setCoresAbertas((estadoAtual) => ({
        ...estadoAtual,
        [item.id]: false,
      }));
    }
  };

  const continuarComprando = () => {
    navigate("/loja");
  };

  if (itens.length === 0) {
    return (
      <main className="carrinho-page">
        <section className="carrinho-vazio">
          <span className="carrinho-label">
            SEU CARRINHO
          </span>

          <h1>Seu carrinho está vazio.</h1>

          <p>
            Encontre suas peças favoritas
            e adicione ao carrinho.
          </p>

          <button
            type="button"
            onClick={continuarComprando}
          >
            CONTINUAR COMPRANDO
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="carrinho-page">
      <div className="carrinho-header">
        <div>
          <span className="carrinho-label">
            SEU CARRINHO
          </span>

          <h1>Suas escolhas.</h1>
        </div>

        <button
          type="button"
          className="limpar-carrinho"
          onClick={limparCarrinho}
        >
          Limpar carrinho
        </button>
      </div>

      <section className="carrinho-container">
        <div className="carrinho-itens">
          {itens.map((item) => {
            const totalItem =
              Number(item.preco || 0) *
              Number(item.quantidade || 0);

            const produto =
              produtosFirebase[item.produtoId];

            const coresDisponiveis =
              Array.isArray(produto?.cores)
                ? produto.cores
                : [];

            const outrasCores = coresDisponiveis.filter(
              (cor) => cor.nome !== item.cor
            );

            const seletorAberto = coresAbertas[item.id];

            return (
              <article
                className="carrinho-item"
                key={item.id}
              >
                <div className="carrinho-item-imagem">
                  {item.imagem ? (
                    <img
                      src={item.imagem}
                      alt={item.nome}
                      loading="lazy"
                      onError={(evento) => {
                        evento.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <span>HYPERC</span>
                  )}
                </div>

                <div className="carrinho-item-info">
                  <span className="carrinho-item-categoria">
                    Produto
                  </span>

                  <h2>{item.nome}</h2>

                  <div className="carrinho-item-detalhes">
                    <span>
                      Cor:{" "}
                      <strong>{item.cor || "Não informada"}</strong>
                    </span>

                    <span>
                      Tamanho:{" "}
                      <strong>{item.tamanho || "Único"}</strong>
                    </span>
                  </div>

                  {outrasCores.length > 0 && (
                    <div className="carrinho-outra-cor">
                      <button
                        type="button"
                        className="outra-cor-toggle"
                        onClick={() => alternarCores(item.id)}
                      >
                        <span>
                          {seletorAberto
                            ? "Fechar opções"
                            : "Adicionar outra cor"}
                        </span>

                        <span
                          className={
                            seletorAberto
                              ? "outra-cor-seta aberta"
                              : "outra-cor-seta"
                          }
                        >
                          ↓
                        </span>
                      </button>

                      {seletorAberto && (
                        <div className="outras-cores">
                          <span className="outras-cores-label">
                            Escolha outra cor
                          </span>

                          <div className="outras-cores-lista">
                            {outrasCores.map((cor) => (
                              <button
                                type="button"
                                key={cor.nome}
                                className="outra-cor-opcao"
                                onClick={() =>
                                  adicionarOutraCor(item, cor.nome)
                                }
                              >
                                <span
                                  className="outra-cor-circulo"
                                  style={{
                                    backgroundColor: cor.codigo,
                                  }}
                                />

                                <span>{cor.nome}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <span className="carrinho-item-preco">
                    {formatarPreco(item.preco)}
                  </span>

                  <div className="carrinho-item-acoes">
                    <div className="carrinho-quantidade">
                      <button
                        type="button"
                        onClick={() => diminuirQuantidade(item.id)}
                        aria-label="Diminuir quantidade"
                      >
                        −
                      </button>

                      <span>{item.quantidade}</span>

                      <button
                        type="button"
                        onClick={() => aumentarQuantidade(item.id)}
                        aria-label="Aumentar quantidade"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remover-item"
                      onClick={() => removerItem(item.id)}
                    >
                      Remover
                    </button>
                  </div>
                </div>

                <div className="carrinho-item-total">
                  {formatarPreco(totalItem)}
                </div>
              </article>
            );
          })}
        </div>

        <aside className="carrinho-resumo">
          <span className="resumo-label">
            RESUMO DA COMPRA
          </span>

          <div className="resumo-linha">
            <span>Subtotal</span>

            <strong>{formatarPreco(subtotal)}</strong>
          </div>

          <div className="resumo-linha">
            <span>Entrega</span>

            <span>Calculada no checkout</span>
          </div>

          <div className="resumo-total">
            <span>Total</span>

            <strong>{formatarPreco(subtotal)}</strong>
          </div>

          <button
            type="button"
            className="finalizar-compra"
            onClick={() => navigate("/checkout")}
          >
            FINALIZAR COMPRA
          </button>

          <button
            type="button"
            className="continuar-comprando"
            onClick={continuarComprando}
          >
            ← Continuar comprando
          </button>
        </aside>
      </section>
    </main>
  );
}

export default Carrinho;
