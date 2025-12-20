import { useEffect, useState } from "react";
import { Star, Heart, Share2 } from "lucide-react";

export default function ProductDetailCard(props) {
  const { products, loading } = props
  const [mainImage, setMainImage] = useState(products?.image);
  const [selectedColor, setSelectedColor] = useState(products.colors?.[0]);
  const [selectedModel, setSelectedModel] = useState(products.models?.[0]);
  const [selectedSize, setSelectedSize] = useState(products.sizes?.[0]);
  useEffect(() => {
    if (products) {
      setMainImage(products.images?.[0]);
      setSelectedColor(products.colors?.[0]);
      setSelectedModel(products.models?.[0]);
      setSelectedSize(products.sizes?.[0]);
    }
  }, [products])

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-lg p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* LEFT */}
        <div>
          <img
            src={mainImage}
            alt="products"
            className="w-full h-[420px] object-contain rounded-lg border bg-white"
          />
          <hr className="my-3 border-gray-200" />
          <div className="flex gap-3 mt-4">
            {products?.images?.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setMainImage(img)}
                className={`w-20 h-20 object-cover border rounded cursor-pointer ${mainImage === img ? "border-black" : ""
                  }`}
              />
            ))}
          </div>
          <hr className="my-3 border-gray-200" />
          <div className="mt-6">
            <h3 className="font-semibold mb-2">What’s in the Box?</h3>
            <ul className="list-disc pl-5 text-sm text-gray-600">
              {products?.boxContents?.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* SPECIFICATIONS */}
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Product Specification</h4>
            <div className="grid grid-cols-1 gap-4 text-sm text-gray-600">
              {Object.entries(products?.specifications || [])?.map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <span>{k}</span>
                  <span>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <hr className="my-3 border-gray-200" />
          <div className="mt-6 flex justify-between items-center">
            <h4 className="font-semibold mb-2">Additional Information</h4>
            <h4 className="font-semibold mb-2 text-2xl">+</h4>
          </div>
          <hr className="my-3 border-gray-200" />
          <div className="mt-6 flex justify-between items-center">
            <h4 className="font-semibold mb-2">Delivery And Returns</h4>
            <h4 className="font-semibold mb-2 text-2xl">+</h4>
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <div className="flex justify-between">
            <span className="text-gray-500 text-sm">{products?.brand}</span>
            <div className="flex gap-3">
              <Share2 size={18} />
              <Heart size={18} />
            </div>
          </div>

          <h1 className="text-xl font-semibold mt-2">{products?.name}</h1>

          <div className="flex items-center gap-2 mt-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                fill={i < Math.floor(products?.rating) ? "#FFA500" : "none"}
                stroke="#FFA500"
              />
            ))}
            <span className="text-sm text-gray-600">
              {products?.rating} ({products?.reviews})
            </span>
          </div>

          <div className="mt-4">
            <span className="text-2xl font-bold">₹{products?.price}</span>
            <span className="line-through text-gray-400 ml-2">₹{products?.mrp}</span>
            <span className="text-green-600 ml-2">{products?.discount}% off</span>
          </div>

          {/* COLORS */}
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Colour</h4>
            <div className="flex gap-2 flex-wrap">
              {products?.colors?.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedColor(c)}
                  className={`px-3 py-1 border rounded ${selectedColor === c ? "border-black" : ""
                    }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* MODELS */}
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Model</h4>
            <div className="flex gap-2 flex-wrap">
              {products?.models?.map((m) => (
                <button
                  key={m}
                  onClick={() => setSelectedModel(m)}
                  className={`px-3 py-1 border rounded ${selectedModel === m ? "border-black" : ""
                    }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <hr className="my-3 border-gray-200" />
          {/* SIZES */}
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Size</h4>
            <div className="flex gap-2 flex-wrap">
              {products?.sizes?.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-3 py-1 border rounded ${selectedSize === s ? "border-black" : ""
                    }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <hr className="my-3 border-gray-200" />
          {/* BUTTONS */}
          <div className="mt-6 flex gap-4">
            <button className="flex-1 border border-black py-3 font-semibold">
              Add to Cart
            </button>
            <button className="flex-1 bg-black text-white py-3 font-semibold">
              Buy Now
            </button>
          </div>
          <hr className="my-3 border-gray-200" />

          <div className="max-w-sm">
            {/* TEXT ABOVE */}
            <p className="mb-2 text-sm text-gray-600">
              Please enter PIN code to check delivery time
            </p>

            {/* INPUT + BUTTON */}
            <div className="flex w-full border border-gray-300 rounded overflow-hidden">
              <input
                type="text"
                placeholder="Enter PIN code"
                className="flex-1 px-3 py-2 text-sm outline-none"
              />
              <button className="px-5 bg-black text-white text-sm font-medium">
                Check
              </button>
            </div>
          </div>

          <hr className="my-3 border-gray-200" />
          {/* DELIVERY */}
          <div className="mt-6 text-sm text-gray-600">
            {products?.delivery?.freeDelivery && (
              <p className="text-green-600">✔ Free delivery by {products?.delivery?.deliveryBy}</p>
            )}
            <p>{products?.delivery?.returnPolicy}</p>
          </div>
          <hr className="my-3 border-gray-200" />
          {/* OFFERS */}
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Offers</h4>
            <ul className="list-disc pl-5 text-sm text-gray-600">
              {products?.offers?.map((offer) => (
                <li key={offer}>{offer}</li>
              ))}
            </ul>
          </div>



        </div>
      </div>
    </div>
  );
}
