function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-stone-900">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 text-stone-600 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;