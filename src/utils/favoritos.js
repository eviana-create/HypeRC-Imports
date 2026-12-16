
const CHAVE_FAVORITOS = "hyperc-favoritos";
const EVENTO_FAVORITOS = "hyperc-favoritos-atualizados";

export function lerFavoritos() {
  try {
    const salvos = JSON.parse(
      localStorage.getItem(CHAVE_FAVORITOS) || "[]"
    );

    return Array.isArray(salvos)
      ? salvos.map(String)
      : [];
  } catch {
    return [];
  }
}

export function alternarFavorito(id) {
  const produtoId = String(id);
  const favoritos = lerFavoritos();

  const atualizados = favoritos.includes(produtoId)
    ? favoritos.filter((item) => item !== produtoId)
    : [...favoritos, produtoId];

  localStorage.setItem(
    CHAVE_FAVORITOS,
    JSON.stringify(atualizados)
  );

  window.dispatchEvent(
    new Event(EVENTO_FAVORITOS)
  );

  return atualizados;
}

export function observarFavoritos(callback) {
  const atualizar = () => {
    callback(lerFavoritos());
  };

  window.addEventListener(EVENTO_FAVORITOS, atualizar);
  window.addEventListener("storage", atualizar);

  return () => {
    window.removeEventListener(EVENTO_FAVORITOS, atualizar);
    window.removeEventListener("storage", atualizar);
  };
}
