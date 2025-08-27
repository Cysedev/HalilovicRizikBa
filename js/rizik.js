// cart funkcionalnost
let total = 0;
const cart = document.querySelector('#cart');

document.querySelector('#cartModal').addEventListener('click', m => {
    m.preventDefault();
    cart.style.display = 'block';
});

document.querySelector('#closeCart').addEventListener('click', f => {
    f.preventDefault();
    cart.style.display = 'none';
});

function kupi(el) {
    const product = el.parentElement;
    const nameOfProduct = product.querySelector('h3').innerText;
    let priceOfProduct = product.querySelector('p').getAttribute('data-price');
    
    const newEl = document.createElement('div');
    newEl.classList = 'cartSingleItem';
    newEl.innerHTML = `
    <h4>Naziv proizvoda: ${nameOfProduct}</h4>
    <p>Cijena proizvoda: <span>${priceOfProduct}</span></p>
    <button onclick="remSingleItem(this)">X</button>
    <br><hr><br>
    `;
    document.querySelector('#cartItems').appendChild(newEl);
    let allTotal = document.querySelector('#totalOfEv');
    total += parseInt(priceOfProduct);
    allTotal.innerText = total;
    document.querySelector('#buy').addEventListener('click', d => {
        alert('Vaš total je ' + total + 'KM!');
    });
};

document.querySelector('#remEv').addEventListener('click', e => {
    e.preventDefault();
    document.querySelector('#cartItems').innerHTML = '';
    total = 0;
    document.querySelector('#totalOfEv').innerText = 0;
});

function remSingleItem(singleElement) {
    mainEl = singleElement.parentElement;
    let price = mainEl.querySelector('p span').innerText;
    price = parseInt(price);
    total -= price;
    document.querySelector('#totalOfEv').innerText = total;
    mainEl.remove();
}