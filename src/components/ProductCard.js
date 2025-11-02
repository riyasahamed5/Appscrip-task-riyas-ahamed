import './index.css';

const ProductCard = ({ product }) => {
  const { name, image, description, price } = product;

  return (
    <li className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h2 className="product-name">{name}</h2>
      <p className="product-description">{description}</p>
      <p className="product-price">₹{price}</p>
      <button type="button" className="add-to-cart-btn">
        Add to Cart
      </button>
    </li>
  );
};

export default ProductCard;
