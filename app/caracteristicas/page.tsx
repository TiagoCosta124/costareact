"use client";

export default function Page() {
  const caracteristicas = [
    "JSX, Sintaxe que mistura HTML e JS.",
    "Componentes, funções que retornam JSX.",
    "Componentes Reutilizáveis e Modulares.",
    "Roteamento Automático e APIs.",
    "Hooks: useState, useEffect e useSWR.",
    "Renderização Rápida e SEO Friendly.",
    "TypeScript Seguro e Escalável.",
    "Comunidade Ativa e Popularidade.",
  ];

  function mostrarMensagem() {
    alert("React e Next.js!");
  }

  return (
    <>
      <h2>Características do React e Next.js</h2>

      <ul>
        {caracteristicas.map((caracteristica, i) => {
          return <li key={i}>{caracteristica}</li>;
        })}
      </ul>

      <button
        className="bg-blue-300 p-2 rounded-xl"
        onClick={mostrarMensagem}
      >
        Mostrar mensagem
      </button>
    </>
  );
}