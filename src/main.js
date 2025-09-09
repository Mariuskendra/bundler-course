const product = await fetch('https://fakestoreapi.com/products');
const productdata = await product.json();
console.log(productdata);

const imageElement = document.querySelector('#dog-image');
imageElement.src = prodictdata.image;
meow
