function Dashboard() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="flex">

        <aside className="w-72 bg-black p-6">
          <h1 className="mb-10 text-3xl font-bold text-[#C9A96E]">
            BETE
          </h1>

          <nav className="space-y-3">

            <button className="w-full rounded-xl bg-neutral-900 p-4 text-left hover:bg-[#C9A96E] hover:text-black transition">
              📊 Dashboard
            </button>

            <button className="w-full rounded-xl bg-neutral-900 p-4 text-left hover:bg-[#C9A96E] hover:text-black transition">
              🛋️ Products
            </button>

            <button className="w-full rounded-xl bg-neutral-900 p-4 text-left hover:bg-[#C9A96E] hover:text-black transition">
              🖼️ Gallery
            </button>

            <button className="w-full rounded-xl bg-neutral-900 p-4 text-left hover:bg-[#C9A96E] hover:text-black transition">
              🗂️ Categories
            </button>

            <button className="w-full rounded-xl bg-neutral-900 p-4 text-left hover:bg-[#C9A96E] hover:text-black transition">
              📞 Messages
            </button>

          </nav>
        </aside>

        <main className="flex-1 p-10">

          <h2 className="mb-8 text-5xl font-bold">
            Dashboard
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-3xl bg-neutral-900 p-8">
              <h3 className="text-4xl font-bold text-[#C9A96E]">0</h3>
              <p className="mt-2 text-white/60">
                Products
              </p>
            </div>

            <div className="rounded-3xl bg-neutral-900 p-8">
              <h3 className="text-4xl font-bold text-[#C9A96E]">0</h3>
              <p className="mt-2 text-white/60">
                Gallery Images
              </p>
            </div>

            <div className="rounded-3xl bg-neutral-900 p-8">
              <h3 className="text-4xl font-bold text-[#C9A96E]">0</h3>
              <p className="mt-2 text-white/60">
                Categories
              </p>
            </div>

            <div className="rounded-3xl bg-neutral-900 p-8">
              <h3 className="text-4xl font-bold text-[#C9A96E]">0</h3>
              <p className="mt-2 text-white/60">
                Messages
              </p>
            </div>

          </div>

        </main>

      </div>
    </div>
  );
}

export default Dashboard;