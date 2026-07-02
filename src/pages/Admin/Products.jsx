import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Sofas",
    price: "",
    stock: "",
    color: "",
    material: "",
  });

  const loadProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error(error);
    }
  };

  const addProduct = async (e) => {
    e.preventDefault();

    const newProduct = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      dimensions: { width: 0, height: 0, depth: 0 },
      images: [],
      featured: false,
      active: true,
    };

    const res = await fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    });

    if (!res.ok) {
      alert("Error adding product");
      return;
    }

    setForm({
      title: "",
      description: "",
      category: "Sofas",
      price: "",
      stock: "",
      color: "",
      material: "",
    });

    loadProducts();
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm("Delete this product?");
    if (!confirmDelete) return;

    const res = await fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      alert("Error deleting product");
      return;
    }

    loadProducts();
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 p-10 text-white">
      <h1 className="mb-8 text-4xl font-bold text-[#C9A96E]">
        BETE Admin - Products
      </h1>

      <form
        onSubmit={addProduct}
        className="mb-10 max-w-3xl rounded-3xl bg-neutral-900 p-8"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <input
            className="rounded-xl bg-neutral-800 p-4"
            placeholder="Product Name"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <select
            className="rounded-xl bg-neutral-800 p-4"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option>Sofas</option>
            <option>Chairs</option>
            <option>Beds</option>
            <option>Wardrobes</option>
            <option>Mirrors</option>
            <option>Tables</option>
          </select>

          <input
            className="rounded-xl bg-neutral-800 p-4"
            placeholder="Price"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <input
            className="rounded-xl bg-neutral-800 p-4"
            placeholder="Stock"
            type="number"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />

          <input
            className="rounded-xl bg-neutral-800 p-4"
            placeholder="Color"
            value={form.color}
            onChange={(e) => setForm({ ...form, color: e.target.value })}
          />

          <input
            className="rounded-xl bg-neutral-800 p-4"
            placeholder="Material"
            value={form.material}
            onChange={(e) => setForm({ ...form, material: e.target.value })}
          />
        </div>

        <textarea
          className="mt-4 w-full rounded-xl bg-neutral-800 p-4"
          rows={5}
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <button className="mt-6 rounded-xl bg-[#C9A96E] px-8 py-3 font-bold text-black">
          Add Product
        </button>
      </form>

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product) => (
          <div key={product._id} className="rounded-3xl bg-neutral-900 p-6">
            <h2 className="text-xl font-bold">{product.title}</h2>
            <p className="mt-2 text-[#C9A96E]">{product.category}</p>
            <p className="mt-2 text-2xl font-bold">₪{product.price}</p>
            <p className="text-white/70">Stock: {product.stock}</p>
            <p className="mt-2 text-white/60">{product.description}</p>

            <div className="mt-4 flex gap-2">
              <span className="rounded-full bg-neutral-800 px-3 py-1 text-sm">
                {product.color || "No color"}
              </span>
              <span className="rounded-full bg-neutral-800 px-3 py-1 text-sm">
                {product.material || "No material"}
              </span>
            </div>

            <button
              onClick={() => deleteProduct(product._id)}
              className="mt-5 w-full rounded-xl bg-red-600 px-4 py-3 font-bold text-white hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;