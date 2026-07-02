function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="rounded-3xl bg-neutral-900 p-6">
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

      <div className="mt-5 flex gap-3">
        <button
          onClick={() => onEdit(product)}
          className="flex-1 rounded-xl bg-[#C9A96E] px-4 py-3 font-bold text-black"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(product._id)}
          className="flex-1 rounded-xl bg-red-600 px-4 py-3 font-bold text-white"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;