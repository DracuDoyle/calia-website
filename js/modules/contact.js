const user = 'bayronfregoso2003';
const server = 'gmail';
const domain = '.com';
const email  = user + '@' + server + domain;

const emailLink = document.getElementById( 'email-link' );
const emailText = document.getElementById( 'email-text' );

emailLink.href = 'mailto:' + email;
emailText.textContent = email;



const copyBtn = document.getElementById( 'copy-btn' );

copyBtn.addEventListener( 'click', () => {

    navigator.clipboard.writeText( email ).then( () => {

        copyBtn.textContent = '✓';
        copyBtn.classList.add( 'copied' );

        setTimeout( () => {
            copyBtn.textContent = '⧉';
            copyBtn.classList.remove( 'copied' );
        }, 2000 );

    } );

} );
