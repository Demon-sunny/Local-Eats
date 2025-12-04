export default function StoreCard({ data }) {
  // `data` is a product with `store` attached by aggregation
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex gap-3">
        <img src={data.image || data.store.image} alt={data.name} className="w-20 h-20 object-cover rounded" />
        <div>
          <h3 className="font-semibold">{data.name}</h3>
          <p className="text-sm text-gray-600">{data.store.name} • {data.store.location}</p>
          <div className="flex gap-2 mt-2 items-center text-sm">
            <span className="text-yellow-500">⭐ {data.rating}</span>
            <span className="text-gray-500">{data.price}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
