import { useNavigate } from "react-router-dom";
import ProductCard from "./product-card";

const API_URL = "https://badeelproject-production.up.railway.app";

export default function ProductsPreview({ products = [], excludeId }) {
  const navigate = useNavigate();

  const previewProducts = products
    .filter(
      (product) =>
        product.isAvailable === true &&
        product.id !== Number(excludeId)
    )
    .slice(0, 4);

  if (previewProducts.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {previewProducts.map((product) => (
        <ProductCard
          key={product.id}
          title={product.partName}
          material={product.recommendedMaterial?.name}
          price={product.basePrice}
          image={
            product.previewImage ?
              `${API_URL}${product.previewImage}`
              : ""
          }
          isAvailable={product.isAvailable}
          onDetails={() => navigate(`/products/${product.id}`)}
        />
      ))}
    </div>
  );
}