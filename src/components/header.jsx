export const Header = (props) => {
  return (
    <header id='header'>
      <div className='intro'>
        {/* Fondo estático con una imagen representativa de energía renovable */}
        <div
          style={{
            backgroundImage: 'url(img/header/energy-bg2.jpg)', // Ruta de la imagen de fondo
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 0,
          }}
        ></div>
        <div className='overlay'>
          <div className='container'>
            <div className='row'>
              <div className='col-md-8 col-md-offset-2 intro-text'>
                <h1>
                  {props.data ? props.data.title : 'Loading'}
                  <span></span>
                </h1>
                <p>{props.data ? props.data.paragraph : 'Loading'}</p>
                <a
                  href='#features'
                  className='btn btn-custom btn-lg page-scroll'
                >
                  Saber más
                </a>{' '}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};