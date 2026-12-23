
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  doc,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

const ConfiguracoesContext = createContext(null);

const configuracoesPadrao = {
  nomeLoja: "HYPERC IMPORTS",
  descricao: "URBAN. SPORT. LIFESTYLE.",
  whatsapp: "5511933565305",
  instagram: "https://www.instagram.com/hyperc_imports/",
  endereco: "",
};

export function ConfiguracoesProvider({ children }) {
  const [configuracoes, setConfiguracoes] = useState(
    configuracoesPadrao
  );

  const [carregandoConfiguracoes, setCarregandoConfiguracoes] =
    useState(true);

  useEffect(() => {
    const referencia = doc(
      db,
      "configuracoesPublicas",
      "loja"
    );

    const cancelar = onSnapshot(
      referencia,
      (documento) => {
        if (documento.exists()) {
          setConfiguracoes({
            ...configuracoesPadrao,
            ...documento.data(),
          });
        }

        setCarregandoConfiguracoes(false);
      },
      (error) => {
        console.error(
          "Erro ao carregar configurações públicas:",
          error
        );

        setCarregandoConfiguracoes(false);
      }
    );

    return cancelar;
  }, []);

  return (
    <ConfiguracoesContext.Provider
      value={{
        configuracoes,
        carregandoConfiguracoes,
      }}
    >
      {children}
    </ConfiguracoesContext.Provider>
  );
}

export function useConfiguracoes() {
  const contexto = useContext(ConfiguracoesContext);

  if (!contexto) {
    throw new Error(
      "useConfiguracoes deve ser usado dentro de ConfiguracoesProvider"
    );
  }

  return contexto;
}
