import { useEffect, useState } from "react";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";

function FeaturedProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
      })
      .catch((error) => {
        console.error("Failed to fetch products:", error);
      });
  }, []);

  return (
    <section className="py-20 bg-stone-50">
      <Container>
        <SectionTitle
          title="Featured Products"
          subtitle="Selected furniture pieces from our collection"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {products.map((product) => (
            <Card key={product._id} className="overflow-hidden">
              <div className="h-56 bg-stone-200 flex items-center justify-center">
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-stone-500">No Image</span>
                )}
              </div>

              <div className="p-5">
                <p className="text-sm text-stone-500">{product.category}</p>
                <h3 className="text-xl font-semibold mt-1">{product.title}</h3>
                <p className="text-stone-600 mt-2 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-lg font-bold">₪{product.price}</span>
                  <span className="text-sm text-stone-500">
                    Stock: {product.stock}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FeaturedProducts;