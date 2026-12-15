// Celular decorativo con la vista previa de un modelo (captura o maqueta en CSS).
function Celular({ planId, planNombre, festejado, evento, imagen }) {
  return (
    <div className={`celular celular--${planId}`}>
      <span className="celular__isla" aria-hidden="true" />
      <div className="celular__pantalla">
        {imagen ? (
          <img
            src={imagen}
            alt={`Invitación de ${evento}, modelo ${planNombre}`}
            loading="lazy"
          />
        ) : (
          <div className="celular__vista" aria-hidden="true">
            <div className="celular__arco">
              <span className="celular__mini">Te invitamos a</span>
              <span className="celular__nombre">{festejado}</span>
              <span className="celular__linea" />
              <span className="celular__linea celular__linea--corta" />
              <span className="celular__linea" />
              <span className="celular__boton" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Celular
