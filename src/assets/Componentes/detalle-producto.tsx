import { useState } from "react";

export function DetalleProducto() {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    console.log(`Agregó ${quantity} unidades de Crema Nivea al carrito`);
  };

  return (
    <div className="min-h-screen bg-pink-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Contenido del Producto */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Sección de Imágenes */}
          <div className="flex flex-col gap-4">
            {/* Imagen Principal */}
            <div className="bg-pink-100 flex items-center justify-center p-8 rounded-lg shadow-lg">
              <div className="relative w-full aspect-square flex items-center justify-center">
                <img
                  src="\public\crema-nivea.jpeg"
                  alt="Crema Nivea 20ml"
                  className="object-contain w-72 h-72"
                />
              </div>
            </div>

            {/* Miniaturas */}
            <div className="flex gap-2">
              <div className="border-2 border-pink-500 rounded-lg p-2 bg-white">
                <img src="/images/crema-nivea.jpg" alt="Vista 1" className="w-16 h-16 object-contain" />
              </div>
              <div className="border border-pink-200 rounded-lg p-2 bg-white">
                <img src="/images/crema-nivea.jpg" alt="Vista 2" className="w-16 h-16 object-contain" />
              </div>
              <div className="border border-pink-200 rounded-lg p-2 bg-white">
                <img src="/images/crema-nivea.jpg" alt="Vista 3" className="w-16 h-16 object-contain" />
              </div>
            </div>

            {/* Código QR */}
            <div className="bg-white border border-pink-200 p-4 rounded-lg flex items-center justify-center">
              <img src="/images/qr-code.png" alt="Código QR" className="w-60 h-60 object-contain" />
            </div>
          </div>

          {/* Sección de Información */}
          <div className="flex flex-col gap-6">
            {/* Título y Marca */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="/images/logo-panamericana.png"
                  alt="Panamericana Estética"
                  className="w-14 h-14 object-contain"
                />
                <div>
                  <p className="text-xs font-semibold text-pink-500 uppercase tracking-wide">Panamericana Estética</p>
                  <h1 className="text-4xl font-bold text-gray-900">Crema Nivea</h1>
                </div>
              </div>
              <p className="text-lg text-gray-600 font-medium">Hidratación profunda y cuidado intensivo</p>
            </div>

            {/* Precio y Stock */}
            <div className="border-t border-b border-pink-200 py-4">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-gray-900">$15.99</span>
                <span className="text-sm text-gray-600">
                  20 ml · Stock: <span className="font-semibold text-green-600">Disponible</span>
                </span>
              </div>
            </div>

            {/* Presentación */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">PRESENTACIÓN</label>
              <div className="flex gap-3">
                <button className="px-4 py-2 border-2 border-pink-500 bg-pink-500 text-white rounded-md font-semibold transition hover:bg-pink-400">
                  20 ml
                </button>
              </div>
            </div>

            {/* Cantidad */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">CANTIDAD</label>
              <div className="flex items-center gap-4 border border-pink-200 rounded-md w-fit p-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center text-gray-900 hover:bg-pink-100 rounded transition"
                >
                  −
                </button>
                <span className="text-lg font-semibold text-gray-900 min-w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center text-gray-900 hover:bg-pink-100 rounded transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Botones de Acción */}
            <div className="flex gap-3 pt-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-pink-500 hover:bg-pink-400 text-white font-semibold py-3 rounded-md transition text-base"
              >
                Agregar al carrito
              </button>
              <button className="flex-1 border-2 border-pink-500 text-pink-500 hover:bg-pink-50 font-semibold py-3 rounded-md transition text-base bg-transparent">
                Comprar ahora
              </button>
            </div>

            {/* Descripción */}
            <div className="border-t border-pink-200 pt-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Descripción</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                La Crema Nivea es una fórmula clásica de hidratación profunda que cuida y suaviza la piel. Con
                ingredientes naturales y altamente concentrados, proporciona hidratación intensiva durante todo el día,
                dejando tu piel suave y radiante.
              </p>

              <h3 className="text-lg font-bold text-gray-900 mb-3 mt-6">Ingredientes clave</h3>
              <ul className="text-sm text-gray-600 space-y-2 mb-4">
                <li className="flex items-start gap-2">
                  <span className="text-pink-500 font-bold mt-0.5">•</span>
                  <span>Glicerina pura: Hidrata en profundidad</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-500 font-bold mt-0.5">•</span>
                  <span>Vaselina: Crea una barrera protectora</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-500 font-bold mt-0.5">•</span>
                  <span>Aloe Vera: Calma e hidrata la piel</span>
                </li>
              </ul>

              <h3 className="text-lg font-bold text-gray-900 mb-3 mt-6">Modo de uso</h3>
              <ol className="text-sm text-gray-600 space-y-2">
                <li className="flex gap-2">
                  <span className="text-pink-500 font-bold">1.</span>
                  <span>Aplica una pequeña cantidad sobre la piel limpia</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-pink-500 font-bold">2.</span>
                  <span>Masajea suavemente hasta que se absorba completamente</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-pink-500 font-bold">3.</span>
                  <span>Usa mañana y noche para mejores resultados</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetalleProducto;