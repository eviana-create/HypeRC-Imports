
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

import { useCarrinho } from "../context/CarrinhoContext";
import "./Produto.css";

import {
  lerFavoritos,
  alternarFavorito as alternarFavoritoSalvo,
  observarFavoritos,
} from "../utils/favoritos";

function obterEstoque(produto, tamanho) {
  const estoque = produto?.estoque;

  let quantidadeEstoque;

  if (tamanho) {
    quantidadeEstoque = estoque?.[tamanho];
  } else if (typeof estoque === "number") {
    quantidadeEstoque = estoque;
  } else if (estoque && typeof estoque === "object") {
    quantidadeEstoque =
      estoque.geral ??
      estoque.quantidade ??
      estoque.unico;
  }

  const numero = Number(quantidadeEstoque);

  return Number.isFinite(numero) && numero > 0
    ? numero
    : 0;
}

function formatarPreco(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function Produto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { adicionarItem } = useCarrinho();

  const [guiaAberto, setGuiaAberto] = useState(false);
  const [favoritos, setFavoritos] = useState(() => lerFavoritos());

  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const [imagemSelecionada, setImagemSelecionada] = useState(0);
  const [tamanhoSelecionado, setTamanhoSelecionado] = useState(null);
  const [corSelecionada, setCorSelecionada] = useState(null);
  const [quantidade, setQuantidade] = useState(1);

  useEffect(() => {
    return observarFavoritos(setFavoritos);
  }, []);

  useEffect(() => {
    let ativo = true;

    async function carregarProduto() {
      try {
        setCarregando(true);
        setProduto(null);

        const referenciaProduto = doc(db, "produtos", id);
        const documento = await getDoc(referenciaProduto);

        if (!ativo) return;

        if (!documento.exists()) {
          setProduto(null);
          return;
        }

        const dados = documento.data();

        const preco = Number(dados.preco);
        const precoPromocional =
          dados.precoPromocional !== null &&
          dados.precoPromocional !== undefined &&
          dados.precoPromocional !== ""
            ? Number(dados.precoPromocional)
            : null;

        const produtoFirebase = {
          id: documento.id,
          nome: dados.nome || "Produto sem nome",
          descricao: dados.descricao || "",
          categoria: dados.categoria || "Outros",

          preco: Number.isFinite(preco) ? preco : 0,

          precoPromocional:
            Number.isFinite(precoPromocional) &&
            precoPromocional > 0
              ? precoPromocional
              : null,

          imagens: Array.isArray(dados.imagens)
            ? dados.imagens.filter(
                (imagem) => typeof imagem === "string" && imagem.trim()
              )
            : [],

          tamanhos: Array.isArray(dados.tamanhos)
            ? dados.tamanhos
            : [],

          cores: Array.isArray(dados.cores)
            ? dados.cores
            : [],

          estoque: dados.estoque || {},

          tags: Array.isArray(dados.tags)
            ? dados.tags
            : [],

          destaque: dados.destaque === true,
          oferta: dados.oferta === true,
          ativo: dados.ativo !== false,
        };

        setProduto(produtoFirebase);
        setImagemSelecionada(0);
        setTamanhoSelecionado(null);
        setCorSelecionada(
          produtoFirebase.cores?.[0]?.nome || null
        );
        setQuantidade(1);
        setGuiaAberto(false);
      } catch (error) {
        console.error("Erro ao carregar produto:", error);

        if (ativo) {
          setProduto(null);
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    if (id) {
      carregarProduto();
    }

    return () => {
      ativo = false;
    };
  }, [id]);

  const alternarFavorito = () => {
    setFavoritos(alternarFavoritoSalvo(id));
  };

  const favorito = favoritos.includes(String(id));

  if (carregando) {
    return (
      <main className="produto-nao-encontrado">
        <div>
          <span>HYPERC</span>
          <h1>Carregando produto...</h1>
          <p>Aguarde enquanto carregamos os detalhes da peça.</p>
        </div>
      </main>
    );
  }

  if (!produto || produto.ativo === false) {
    return (
      <main className="produto-nao-encontrado">
        <div>
          <span>HYPERC</span>
          <h1>Produto não encontrado</h1>
          <p>O produto que você está procurando não está disponível.</p>

          <button onClick={() => navigate("/loja")}>
            Voltar para a loja
          </button>
        </div>
      </main>
    );
  }

  const precoAtual =
    produto.precoPromocional ?? produto.preco;

  const temPromocao =
    produto.precoPromocional !== null &&
    produto.precoPromocional < produto.preco;

  const estoqueDisponivel = obterEstoque(
    produto,
    tamanhoSelecionado
  );

  const precisaSelecionarTamanho =
    produto.tamanhos.length > 0 && !tamanhoSelecionado;

  const semEstoque =
    !precisaSelecionarTamanho && estoqueDisponivel <= 0;

  const aumentarQuantidade = () => {
    if (quantidade < estoqueDisponivel) {
      setQuantidade((valor) => valor + 1);
    }
  };

  const diminuirQuantidade = () => {
    if (quantidade > 1) {
      setQuantidade((valor) => valor - 1);
    }
  };

  const selecionarTamanho = (tamanho) => {
    setTamanhoSelecionado(tamanho);
    setQuantidade(1);
  };

  const adicionarAoCarrinho = () => {
    if (produto.tamanhos.length > 0 && !tamanhoSelecionado) {
      alert("Selecione um tamanho.");
      return;
    }

    if (produto.cores.length > 0 && !corSelecionada) {
      alert("Selecione uma cor.");
      return;
    }

    if (estoqueDisponivel <= 0) {
      alert("Este produto ou tamanho está esgotado.");
      return;
    }

    if (quantidade > estoqueDisponivel) {
      alert(`Temos apenas ${estoqueDisponivel} unidade(s) disponível(is).`);
      setQuantidade(estoqueDisponivel);
      return;
    }

    const adicionado = adicionarItem({
      produto,
      tamanho: tamanhoSelecionado,
      cor: corSelecionada,
      quantidade,
    });

    if (adicionado) {
      navigate("/carrinho");
    }
  };

  const imagemPrincipal =
    produto.imagens?.[imagemSelecionada] ||
    produto.imagens?.[0] ||
    produto.imagem ||
    "";

  return (
    <main className="produto-page">
      {/* BREADCRUMB */}
      <div className="produto-breadcrumb">
        <button onClick={() => navigate("/loja")}>
          Loja
        </button>

        <span>/</span>
        <span>{produto.categoria}</span>
        <span>/</span>

        <strong>{produto.nome}</strong>
      </div>

      <section className="produto-container">
        {/* GALERIA */}
        <div className="produto-galeria">
          <div className="produto-miniaturas">
            {produto.imagens.map((imagem, index) => (
              <button
                key={`${imagem}-${index}`}
                type="button"
                className={
                  imagemSelecionada === index
                    ? "miniatura ativa"
                    : "miniatura"
                }
                onClick={() => setImagemSelecionada(index)}
                aria-label={`Ver imagem ${index + 1}`}
                aria-pressed={imagemSelecionada === index}
              >
                <img
                  src={imagem}
                  alt={`${produto.nome} ${index + 1}`}
                  loading="lazy"
                />
              </button>
            ))}
          </div>

          <div className="produto-imagem-principal">
            {produto.tags?.[0] && (
              <span className="produto-tag">
                {produto.tags[0]}
              </span>
            )}

            <button
              className={`produto-favorito ${
                favorito ? "favoritado" : ""
              }`}
              type="button"
              aria-label={
                favorito
                  ? "Remover dos favoritos"
                  : "Adicionar aos favoritos"
              }
              aria-pressed={favorito}
              onClick={alternarFavorito}
            >
              {favorito ? "♥" : "♡"}
            </button>

            {imagemPrincipal ? (
              <img
                src={imagemPrincipal}
                alt={produto.nome}
                onError={(evento) => {
                  evento.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <div className="produto-imagem-placeholder">
                <span>HYPERC</span>
                <p>Imagem indisponível</p>
              </div>
            )}
          </div>
        </div>

        {/* DETALHES */}
        <div className="produto-detalhes">
          <span className="produto-categoria">
            {produto.categoria}
          </span>

          <h1>{produto.nome}</h1>

          {/* PREÇOS */}
          <div className="produto-precos">
            {temPromocao && (
              <span className="produto-preco-antigo">
                {formatarPreco(produto.preco)}
              </span>
            )}

            <span className="produto-preco-atual">
              {formatarPreco(precoAtual)}
            </span>

            {temPromocao && (
              <span className="produto-oferta">
                OFERTA
              </span>
            )}
          </div>

          <div className="produto-divisor" />

          {/* DESCRIÇÃO */}
          <div className="produto-descricao">
            <h2>Descrição</h2>
            <p>
              {produto.descricao || "Confira os detalhes desta peça HYPERC."}
            </p>
          </div>

          {/* CORES */}
          {produto.cores.length > 0 && (
            <div className="produto-opcao">
              <div className="opcao-titulo">
                <span>Cor</span>
                <strong>{corSelecionada}</strong>
              </div>

              <div className="cores">
                {produto.cores.map((cor) => (
                  <button
                    key={cor.nome}
                    type="button"
                    className={
                      corSelecionada === cor.nome
                        ? "cor-bolinha selecionada"
                        : "cor-bolinha"
                    }
                    style={{
                      backgroundColor: cor.codigo || "#777",
                    }}
                    onClick={() => setCorSelecionada(cor.nome)}
                    aria-label={cor.nome}
                    aria-pressed={corSelecionada === cor.nome}
                    title={cor.nome}
                  />
                ))}
              </div>
            </div>
          )}

          {/* TAMANHOS */}
          {produto.tamanhos.length > 0 && (
            <div className="produto-opcao">
              <div className="opcao-titulo">
                <span>Tamanho</span>

                <button
                  className="guia-tamanho"
                  type="button"
                  onClick={() => setGuiaAberto(true)}
                >
                  Guia de tamanhos
                </button>
              </div>

              <div className="tamanhos">
                {produto.tamanhos.map((tamanho) => {
                  const estoque = obterEstoque(produto, tamanho);
                  const indisponivel = estoque <= 0;

                  return (
                    <button
                      key={tamanho}
                      type="button"
                      disabled={indisponivel}
                      className={
                        tamanhoSelecionado === tamanho
                          ? "tamanho selecionado"
                          : "tamanho"
                      }
                      onClick={() => selecionarTamanho(tamanho)}
                      aria-pressed={tamanhoSelecionado === tamanho}
                    >
                      {tamanho}

                      {indisponivel && (
                        <small>Esgotado</small>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ESTOQUE */}
          {!precisaSelecionarTamanho && (
            <p
              className={`produto-estoque ${
                semEstoque ? "esgotado" : ""
              }`}
              aria-live="polite"
            >
              {semEstoque
                ? "Produto esgotado"
                : `${estoqueDisponivel} unidade(s) disponível(is)`}
            </p>
          )}

          {precisaSelecionarTamanho && (
            <p className="produto-estoque">
              Selecione um tamanho para consultar a disponibilidade.
            </p>
          )}

          {/* QUANTIDADE */}
          <div className="produto-opcao">
            <div className="opcao-titulo">
              <span>Quantidade</span>
            </div>

            <div className="quantidade">
              <button
                type="button"
                onClick={diminuirQuantidade}
                disabled={quantidade <= 1}
                aria-label="Diminuir quantidade"
              >
                −
              </button>

              <span>{quantidade}</span>

              <button
                type="button"
                onClick={aumentarQuantidade}
                disabled={
                  precisaSelecionarTamanho ||
                  semEstoque ||
                  quantidade >= estoqueDisponivel
                }
                aria-label="Aumentar quantidade"
              >
                +
              </button>
            </div>
          </div>

          {/* ADICIONAR */}
          <button
            className="produto-adicionar"
            type="button"
            onClick={adicionarAoCarrinho}
            disabled={semEstoque}
          >
            {semEstoque
              ? "Produto esgotado"
              : "Adicionar ao carrinho"}

            <span>→</span>
          </button>

          {/* BENEFÍCIOS */}
          <div className="produto-beneficios">
            <div>
              <span>✓</span>
              <p>Compra segura</p>
            </div>

            <div>
              <span>✓</span>
              <p>Produtos selecionados</p>
            </div>

            <div>
              <span>✓</span>
              <p>Envio para todo o Brasil</p>
            </div>
          </div>
        </div>
      </section>

      {/* GUIA DE TAMANHOS */}
      {guiaAberto && (
        <div
          className="guia-modal-overlay"
          onClick={() => setGuiaAberto(false)}
        >
          <div
            className="guia-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="guia-titulo"
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              className="guia-fechar"
              type="button"
              onClick={() => setGuiaAberto(false)}
              aria-label="Fechar guia"
            >
              ×
            </button>

            <span className="guia-etiqueta">
              HYPERC • SIZE GUIDE
            </span>

            <h2 id="guia-titulo">
              Encontre seu tamanho.
            </h2>

            <p>
              Para escolher o tamanho ideal, confira as
              informações e medidas específicas de cada peça.
              Se tiver dúvidas, nossa equipe pode ajudar.
            </p>

            <div className="guia-aviso">
              <strong>Uma dica:</strong>
              <span>
                Compare as medidas de uma peça que você já
                usa com as informações do produto.
              </span>
            </div>

            <a
              className="guia-whatsapp"
              href="https://wa.me/5511933565305?text=Ol%C3%A1!%20Gostaria%20de%20ajuda%20para%20escolher%20o%20tamanho%20de%20uma%20pe%C3%A7a%20HYPERC."
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar tamanho pelo WhatsApp ↗
            </a>
          </div>
        </div>
      )}
    </main>
  );
}

export default Produto;
