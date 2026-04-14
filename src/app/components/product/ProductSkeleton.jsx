const ProductSkeleton = () => {
  return <div className="animate-pulse">
      <div className="bg-gray-200 rounded-2xl aspect-[3/4]" />
      <div className="mt-3 space-y-2 px-1">
        <div className="h-3 bg-gray-200 rounded w-1/3" />
        <div className="h-4 bg-gray-200 rounded w-4/5" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="h-4 bg-gray-200 rounded w-2/5" />
        <div className="flex gap-1 mt-1">
          {[1, 2, 3].map((i) => <div key={i} className="w-3.5 h-3.5 rounded-full bg-gray-200" />)}
        </div>
      </div>
    </div>;
};
const ProductGridSkeleton = ({
  count = 8
}) => {
  return <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
      {Array.from({ length: count }).map((_, i) => <ProductSkeleton key={i} />)}
    </div>;
};
export {
  ProductGridSkeleton,
  ProductSkeleton
};
