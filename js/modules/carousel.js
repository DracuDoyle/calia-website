const galleries = document.querySelectorAll( '.demo-gallery' );



function createButton( className, label, symbol ) {

    const button = document.createElement( 'button' );
    button.className = 'carousel-btn ' + className;
    button.setAttribute( 'aria-label', label );
    button.textContent = symbol;

    return button;

}



galleries.forEach( gallery => {

    // Envuelve la galería para poder colocar las flechas encima
    const carousel = document.createElement( 'div' );
    carousel.className = 'demo-carousel';
    gallery.parentNode.insertBefore( carousel, gallery );
    carousel.appendChild( gallery );

    const prevBtn = createButton( 'carousel-prev', 'Previous', '‹' );
    const nextBtn = createButton( 'carousel-next', 'Next', '›' );
    carousel.appendChild( prevBtn );
    carousel.appendChild( nextBtn );


    // Muestra las flechas solo si las capturas no caben,
    // y oculta la que ya no tiene hacia dónde avanzar
    function update() {

        const maxScroll = gallery.scrollWidth - gallery.clientWidth;
        const hasOverflow = maxScroll > 1;

        carousel.classList.toggle( 'has-overflow', hasOverflow );
        prevBtn.disabled = gallery.scrollLeft <= 1;
        nextBtn.disabled = gallery.scrollLeft >= maxScroll - 1;

    }


    prevBtn.addEventListener( 'click', () => {
        gallery.scrollBy( { left: -gallery.clientWidth * 0.8 } );
    } );

    nextBtn.addEventListener( 'click', () => {
        gallery.scrollBy( { left: gallery.clientWidth * 0.8 } );
    } );

    gallery.addEventListener( 'scroll', update );
    window.addEventListener( 'resize', update );


    // El ancho de cada captura se conoce hasta que la imagen carga
    gallery.querySelectorAll( 'img' ).forEach( img => {
        if( !img.complete ) {
            img.addEventListener( 'load', update );
        }
    } );

    update();

} );
