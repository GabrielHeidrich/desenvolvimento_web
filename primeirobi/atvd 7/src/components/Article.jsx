export default function Article({ titulo, autor, data, conteudo, imagem, legenda }) {
  return (
    <article>
      <h2>{titulo}</h2>
      <p><em>Por {autor}</em></p>
      <time dateTime={data}>
        {new Date(data).toLocaleDateString("pt-BR", {
          day: "2-digit",
          month: "long",
          year: "numeric"
        })}
      </time>

      {conteudo.map((paragrafo, index) => (
        <p key={index}>{paragrafo}</p>
      ))}

      <figure>
        <img src={imagem} alt={legenda} width="100%" />
        <figcaption>{legenda}</figcaption>
      </figure>
    </article>
  )
}
