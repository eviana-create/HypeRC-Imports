
import { createContext, useContext, useEffect, useState } from "react";

const CarrinhoContext = createContext();

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState(() => {
    try {
      const carrinhoSalvo = localStorage.getItem("carrinho");
      return carrinhoSalvo ? JSON.parse(carrinhoSalvo) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("carrinho", JSON.stringify(itens));
    } catch (erro) {
      console.error("Não foi possível salvar o carrinho:", erro);
    }
  }, [itens]);

  // Obtém o estoque conforme o tamanho ou o estoque geral do produto.
  const obterEstoque = (produto, tamanho) => {
    const estoque = produto.estoque;

    let quantidadeEstoque;

    if (tamanho) {
      quantidadeEstoque = estoque?.[tamanho];
    } else if (typeof estoque === "number") {
      quantidadeEstoque = estoque;
    } else if (estoque && typeof estoque === "object") {
      quantidadeEstoque =
        estoque.geral ?? estoque.quantidade ?? estoque.unico;
    }

    const numero = Number(quantidadeEstoque);

    return Number.isFinite(numero) && numero > 0 ? numero : 0;
  };

  const adicionarItem = ({ produto, tamanho, cor, quantidade }) => {
    if (!produto?.id) {
      alert("Não foi possível identificar este produto.");
      return false;
    }

    if (produto.tamanhos?.length > 0 && !tamanho) {
      alert("Selecione um tamanho.");
      return false;
    }

    if (produto.cores?.length > 0 && !cor) {
      alert("Selecione uma cor.");
      return false;
    }

    const quantidadeSolicitada = Number(quantidade);

    if (
      !Number.isInteger(quantidadeSolicitada) ||
      quantidadeSolicitada < 1
    ) {
      alert("Informe uma quantidade válida.");
      return false;
    }

    const estoqueDisponivel = obterEstoque(produto, tamanho);

    if (estoqueDisponivel <= 0) {
      alert("Este produto ou tamanho está esgotado.");
      return false;
    }

    const itemExistente = itens.find(
      (item) =>
        item.produtoId === produto.id &&
        item.tamanho === tamanho &&
        item.cor === cor
    );

    if (itemExistente) {
      const novaQuantidade =
        itemExistente.quantidade + quantidadeSolicitada;

      if (novaQuantidade > estoqueDisponivel) {
        alert(
          `Você já possui ${itemExistente.quantidade} unidade(s) no carrinho. O estoque disponível é de ${estoqueDisponivel}.`
        );
        return false;
      }

      const novosItens = itens.map((item) =>
        item.id === itemExistente.id
          ? { ...item, quantidade: novaQuantidade, estoqueDisponivel }
          : item
      );

      setItens(novosItens);
      return true;
    }

    if (quantidadeSolicitada > estoqueDisponivel) {
      alert(
        `Temos apenas ${estoqueDisponivel} unidade(s) disponível(is) deste produto.`
      );
      return false;
    }

    const precoFinal =
      produto.precoPromocional ?? produto.preco;

    const novoItem = {
      id: `${produto.id}-${tamanho || "unico"}-${cor || "sem-cor"}`,
      produtoId: produto.id,
      nome: produto.nome,
      imagem: produto.imagens?.[0] || produto.imagem || "",
      preco: Number(precoFinal),
      tamanho: tamanho || null,
      cor: cor || null,
      quantidade: quantidadeSolicitada,
      estoqueDisponivel,
    };

    setItens([...itens, novoItem]);
    return true;
  };

  const removerItem = (id) => {
    setItens((itensAtuais) =>
      itensAtuais.filter((item) => item.id !== id)
    );
  };

  const aumentarQuantidade = (id) => {
    setItens((itensAtuais) =>
      itensAtuais.map((item) => {
        if (item.id !== id) return item;

        if (item.quantidade >= item.estoqueDisponivel) {
          return item;
        }

        return {
          ...item,
          quantidade: item.quantidade + 1,
        };
      })
    );
  };

  const diminuirQuantidade = (id) => {
    setItens((itensAtuais) =>
      itensAtuais
        .map((item) =>
          item.id === id
            ? { ...item, quantidade: item.quantidade - 1 }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  };

  const limparCarrinho = () => setItens([]);

  const quantidadeTotal = itens.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  const subtotal = itens.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
  );

  return (
    <CarrinhoContext.Provider
      value={{
        itens,
        adicionarItem,
        removerItem,
        aumentarQuantidade,
        diminuirQuantidade,
        limparCarrinho,
        quantidadeTotal,
        subtotal,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}

export function useCarrinho() {
  return useContext(CarrinhoContext);
}
