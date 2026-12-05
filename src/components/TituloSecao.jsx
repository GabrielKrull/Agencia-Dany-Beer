import estilos from './TituloSecao.module.css'

// Cabeçalho padrão das seções. `claro` é usado sobre fundo escuro.
function TituloSecao({ id, etiqueta, texto, claro = false, children }) {
  return (
    <div
      className={`${estilos.bloco} ${claro ? estilos.claro : ''}`}
      data-revelar
    >
      <p className={estilos.etiqueta}>{etiqueta}</p>
      <h2 id={id} className={estilos.titulo}>
        {children}
      </h2>
      {texto && <p className={estilos.texto}>{texto}</p>}
    </div>
  )
}

export default TituloSecao
