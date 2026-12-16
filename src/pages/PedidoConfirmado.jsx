
import { useLocation, useNavigate } from "react-router-dom";

import "./PedidoConfirmado.css";

function formatarPreco(valor) {
  const numero = Number(valor || 0);

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number.isFinite(numero) ? numero : 0);
}

function PedidoConfirmado() {
  const navigate = useNavigate();
  const location = useLocation();

  const pedido = location.state;

  // Não inventamos um número de pedido se a página
  // for acessada diretamente ou após perder o estado.
  if (!pedido?.numeroPedido) {
    return (
      <main className="pedido-confirmado-page">
        <section className="pedido-confirmado">
          <div className="pedido-sucesso-icon">!</div>

          <span className="pedido-label">
            INFORMAÇÕES NÃO ENCONTRADAS
          </span>

          <h1>Não encontramos seu pedido.</h1>

          <p className="pedido-mensagem">
            Para consultar os detalhes, utilize o número
            do pedido recebido após a finalização da compra.
          </p>

          <div className="pedido-acoes">
            <button
              type="button"
              className="pedido-continuar"
              onClick={() => navigate("/loja")}
            >
              VOLTAR PARA A LOJA
            </button>

            <button
              type="button"
              className="pedido-inicio"
              onClick={() => navigate("/")}
            >
              VOLTAR PARA O INÍCIO
            </button>
          </div>
        </section>
      </main>
    );
  }

  const numeroPedido = pedido.numeroPedido;
  const itens = Array.isArray(pedido.itens) ? pedido.itens : [];
  const subtotal = Number(pedido.subtotal || 0);

  const formaEntrega = pedido.formaEntrega || "entrega";
  const pagamento = pedido.pagamento || "pix";
  const dados = pedido.dados || {};

  const nomesPagamento = {
    pix: "Pix",
    cartao: "Cartão",
    dinheiro: "Dinheiro",
  };

  return (
    <main className="pedido-confirmado-page">
      <section className="pedido-confirmado">
        <div className="pedido-sucesso-icon">
          ✓
        </div>

        <span className="pedido-label">
          PEDIDO RECEBIDO
        </span>

        <h1>
          Obrigado pela sua compra.
        </h1>

        <p className="pedido-mensagem">
          Seu pedido foi registrado com sucesso.
          Em breve entraremos em contato pelo WhatsApp
          informado para confirmar os próximos passos.
        </p>

        <div className="pedido-numero">
          <span>NÚMERO DO PEDIDO</span>

          <strong>
            #{numeroPedido}
          </strong>
        </div>

        <div className="pedido-conteudo">
          <section className="pedido-detalhes">
            <div className="pedido-detalhes-header">
              <span>RESUMO</span>
              <h2>Sua compra</h2>
            </div>

            {itens.length > 0 ? (
              <div className="pedido-itens">
                {itens.map((item, indice) => (
                  <div
                    className="pedido-item"
                    key={item.id || indice}
                  >
                    <div className="pedido-item-imagem">
                      {item.imagem ? (
                        <img
                          src={item.imagem}
                          alt={item.nome}
                          onError={(evento) => {
                            evento.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <span>HYPERC</span>
                      )}
                    </div>

                    <div className="pedido-item-info">
                      <strong>{item.nome}</strong>

                      <span>
                        {item.cor || "Cor não informada"} ·{" "}
                        {item.tamanho || "Tamanho único"}
                      </span>

                      <span>
                        Quantidade: {item.quantidade}
                      </span>
                    </div>

                    <strong className="pedido-item-preco">
                      {formatarPreco(
                        Number(item.preco || 0) *
                        Number(item.quantidade || 0)
                      )}
                    </strong>
                  </div>
                ))}
              </div>
            ) : (
              <p className="pedido-sem-itens">
                Consulte os detalhes do pedido pelo atendimento.
              </p>
            )}

            <div className="pedido-total">
              <span>Total</span>

              <strong>
                {formatarPreco(subtotal)}
              </strong>
            </div>
          </section>

          <section className="pedido-dados">
            <div className="pedido-detalhes-header">
              <span>INFORMAÇÕES</span>
              <h2>Dados do pedido</h2>
            </div>

            {dados.nome && (
              <div className="pedido-dado">
                <span>Cliente</span>
                <strong>{dados.nome}</strong>
              </div>
            )}

            {dados.whatsapp && (
              <div className="pedido-dado">
                <span>WhatsApp</span>
                <strong>{dados.whatsapp}</strong>
              </div>
            )}

            <div className="pedido-dado">
              <span>Pagamento</span>
              <strong>
                {nomesPagamento[pagamento] || pagamento}
              </strong>
            </div>

            <div className="pedido-dado">
              <span>Recebimento</span>
              <strong>
                {formaEntrega === "retirada"
                  ? "Retirada presencial"
                  : "Entrega"}
              </strong>
            </div>

            {pagamento === "pix" && (
              <div className="pedido-endereco">
                <span>PRÓXIMO PASSO</span>
                <p>
                  Aguarde nosso contato pelo WhatsApp
                  para receber as instruções de pagamento Pix.
                  Seu pedido ainda está aguardando pagamento.
                </p>
              </div>
            )}

            {pagamento === "dinheiro" && (
              <div className="pedido-endereco">
                <span>PAGAMENTO</span>
                <p>
                  O pagamento será realizado em dinheiro
                  no momento da retirada presencial.
                </p>
              </div>
            )}

            {formaEntrega === "entrega" && dados.rua && (
              <div className="pedido-endereco">
                <span>ENDEREÇO DE ENTREGA</span>

                <p>
                  {dados.rua}, {dados.numero}
                  {dados.complemento &&
                    ` - ${dados.complemento}`}
                  <br />
                  {dados.bairro}
                  <br />
                  {dados.cidade} - {dados.estado}
                  <br />
                  CEP: {dados.cep}
                </p>
              </div>
            )}
          </section>
        </div>

        <div className="pedido-acoes">
          <button
            type="button"
            className="pedido-continuar"
            onClick={() => navigate("/loja")}
          >
            CONTINUAR COMPRANDO
          </button>

          <button
            type="button"
            className="pedido-inicio"
            onClick={() => navigate("/")}
          >
            VOLTAR PARA O INÍCIO
          </button>
        </div>

        <p className="pedido-observacao">
          Guarde o número do seu pedido para facilitar
          nosso atendimento.
        </p>
      </section>
    </main>
  );
}

export default PedidoConfirmado;
