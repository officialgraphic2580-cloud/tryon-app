// EDIT THIS FILE to add your own products.
// model: your model photo (put it in this folder as model.jpg, standing, facing the camera, plain background)
// img: product photo of the garment (put files in the "items" folder). colors[].img is the garment photo for that colour.
// fashn: 'tops' | 'bottoms' | 'one-pieces'  (what the AI should replace on the model)
window.TRYON = {
  model: 'model.jpg',
  categories: [
    { name: 'Outerwear', fashn: 'tops', items: [
      { name: 'Puffer Jacket', sub: 'Light quilted warmth', img: 'items/puffer-purple.jpg',
        colors: [ { name: 'Violet', hex: '#6a3fd1', img: 'items/puffer-purple.jpg' },
                  { name: 'Black',  hex: '#1f2326', img: 'items/puffer-black.jpg' } ] },
      { name: 'Denim Jacket', sub: 'Classic washed denim', img: 'items/denim-jacket.jpg' },
      { name: 'Trench Coat', sub: 'Water-resistant cotton', img: 'items/trench.jpg' }
    ] },
    { name: 'Bottoms', fashn: 'bottoms', items: [
      { name: 'Wide Trousers', sub: 'Soft, easy drape', img: 'items/wide-trousers.jpg' },
      { name: 'Slim Jeans', sub: 'Stretch denim', img: 'items/slim-jeans.jpg' },
      { name: 'Cargo Pants', sub: 'Relaxed utility fit', img: 'items/cargo.jpg' }
    ] },
    { name: 'Tops', fashn: 'tops', items: [
      { name: 'Classic Tee', sub: 'Heavy cotton', img: 'items/tee.jpg' },
      { name: 'Knit Sweater', sub: 'Chunky wool blend', img: 'items/sweater.jpg' }
    ] }
  ]
};
