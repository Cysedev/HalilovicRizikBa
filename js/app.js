// login Forma
document.querySelector('#loginBtn').addEventListener('click', e => {
    e.preventDefault();

    const nameInput = document.querySelector('#ime_prezime');
    const passwordInput = document.querySelector('#lozinka');
    let nameOfCurrentAdmin;

    let adminOne = {
        ime_prezime: 'Eldar Halilović',
        lozinka: 'halilovicrizik2025!'
    };

    let adminTwo = {
        ime_prezime: 'Irma Halilović',
        lozinka: 'halilovicrizik'
    };

    if(nameInput.value == adminOne.ime_prezime || nameInput.value == adminTwo.ime_prezime) {
        if(nameInput.value == adminOne.ime_prezime) {
            nameOfCurrentAdmin = "Eldar";
        }

        if(nameInput.value == adminTwo.ime_prezime) {
            nameOfCurrentAdmin = "Irma";
        }

        switch(nameOfCurrentAdmin) {
            case '':
                alert("Unesi ime...");
                break;
            case 'Eldar':
                if(passwordInput.value === adminOne.lozinka) {
                    window.location.href = 'rizik.html';
                } else {    
                    alert("Pogresna lozinka!");
                }
                break;
            case 'Irma': 
                if(passwordInput.value === adminTwo.lozinka) {
                    window.location.href = 'rizik.html';
                } else {    
                    alert("Pogresna lozinka!");
                }
                break;
        }
    } else {
        console.log('User ne postoji');
    }
});