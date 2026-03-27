export const Services = (props) => {
  return (
    <div id='services' className='text-center'>
      <div className='container'>
        <div className='section-title'>
          <h2>Nuestros Servicios</h2>
          <p>
          Ofrecemos soluciones integrales en el sector energético, desde el montaje de transformadores y módulos fotovoltaicos, 
          hasta la construcción de subestaciones de potencia y obras electromecánicas. Nos especializamos en proyectos de energía renovable, 
          brindando innovación, eficiencia y compromiso ambiental.
          </p>
        </div>
        <div className='row'>
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.name}-${i}`} className='col-md-4'>
                  {' '}
                  <i className={d.icon}></i>
                  <div className='service-desc'>
                    <h3>{d.name}</h3>
                    <p>{d.text}</p>
                  </div>
                </div>
              ))
            : 'loading'}
        </div>
      </div>
    </div>
  )
}
