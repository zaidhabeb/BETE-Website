import { useState, useEffect } from "react";

function ProductForm({ onSave, editingProduct }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Sofas",
    price: "",
    stock: "",
    color: "",
    material: "",
  });

  useEffect(() => {
    if (editingProduct) {
      setForm({
        title: editingProduct.title || "",
        description: editingProduct.description || "",
        category: editingProduct.category || "Sofas",
        price: editingProduct.price || "",
        stock: editingProduct.stock || "",
        color: editingProduct.color || "",
        material: editingProduct.material || "",
      });
    }
  }, [editingProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      dimensions: {
        width: 0,
        height: 0,
        depth: 0,
      },
      images: [],
      featured: false,
      active: true,
    });

    if (!editingProduct) {
      setForm({
        title: "",
        description: "",
        category: "Sofas",
        price: "",
        stock: "",
        color: "",
        material: "",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-10 rounded-3xl bg-neutral-900 p-8"
    >
      <div className="grid gap-4 md:grid-cols-2">

        <input
          className="rounded-xl bg-neutral-800 p-4"
          placeholder="Product Name"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <select
          className="rounded-xl bg-neutral-800 p-4"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        >
          <option>Sofas</option>
          <option>Chairs</option>
          <option>Beds</option>
          <option>Wardrobes</option>
          <option>Mirrors</option>
          <option>Tables</option>
        </select>

        <input
          type="number"
          className="rounded-xl bg-neutral-800 p-4"
          placeholder="Price"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <input
          type="number"
          className="rounded-xl bg-neutral-800 p-4"
          placeholder="Stock"
          value={form.stock}
          onChange={(e) =>
            setForm({ ...form, stock: e.target.value })
          }
        />

        <input
          className="rounded-xl bg-neutral-800 p-4"
          placeholder="Color"
          value={form.color}
          onChange={(e) =>
            setForm({ ...form, color: e.target.value })
          }
        />

        <input
          className="rounded-xl bg-neutral-800 p-4"
          placeholder="Material"
          value={form.material}
          onChange={(e) =>
            setForm({ ...form, material: e.target.value })
          }
        />

      </div>

      <textarea
        rows={5}
        className="mt-4 w-full rounded-xl bg-neutral-800 p-4"
        placeholder="Description"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <button className="mt-6 rounded-xl bg-[#C9A96E] px-8 py-3 font-bold text-black">
        {editingProduct ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}

export default ProductForm;