'use client';
import { useState } from 'react';

type PrintSize = '5x7' | '6x8' | '8x10' | '8x12';

export default function Home(): JSX.Element {
  const [photos, setPhotos] = useState<File[]>([]);
  const [size, setSize] = useState<PrintSize>('5x7');

  const priceMap: Record<PrintSize, number> = {
    '5x7': 0.5,
    '6x8': 0.75,
    '8x10': 1,
    '8x12': 1.25,
  };

  const totalPrice = photos.length * priceMap[size];

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, 5);
    setPhotos(files);
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">📸 Photo Print Order</h1>

        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleUpload}
          className="block w-full mb-4 border border-gray-300 rounded px-3 py-2"
        />

        {photos.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mb-4">
            {photos.map((file, idx) => (
              <img
                key={idx}
                src={URL.createObjectURL(file)}
                alt={`photo-${idx}`}
                className="w-full h-24 object-cover rounded border"
              />
            ))}
          </div>
        )}

        <label className="block mb-4">
          <span className="text-sm font-medium">Choose Print Size:</span>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value as PrintSize)}
            className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
          >
            <option value="5x7">5×7 (AED 0.5)</option>
            <option value="6x8">6×8 (AED 0.75)</option>
            <option value="8x10">8×10 (AED 1)</option>
            <option value="8x12">8×12 (AED 1.25)</option>
          </select>
        </label>

        <p className="text-center text-lg font-semibold mb-4">
          Total Price: AED {totalPrice.toFixed(2)}
        </p>

        <button
          onClick={() => alert('Order placed! (Test only)')}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
        >
          Pay Now
        </button>
      </div>
    </main>
  );
}
