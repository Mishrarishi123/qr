import { menuData } from "./data/MenuData";
import type { MenuItem } from "./data/MenuData";

const Menu: React.FC = () => {
  const categories = [...new Set(menuData.map((item) => item.category))];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-sm shadow-xl rounded-2xl p-6 md:p-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-900 font-serif tracking-tight">
            ☕ Every Day Café
          </h1>
          <p className="mt-3 text-amber-700/80 font-medium">
            10:00 AM – 9:00 PM
          </p>
        </div>

        {/* Menu Categories */}
        {categories.map((category) => (
          <div key={category} className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-amber-800 mb-6 pb-2 border-b-2 border-amber-200 inline-block">
              {category}
            </h2>

            <div className="space-y-4">
              {menuData
                .filter((item: MenuItem) => item.category === category)
                .map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-baseline py-3 border-b border-dashed border-gray-300 hover:bg-amber-50/60 transition-colors duration-150"
                  >
                    <span className="text-lg text-gray-800 font-medium">
                      {item.name}
                    </span>
                    <span className="text-lg font-bold text-amber-700 whitespace-nowrap">
                      ₹{item.price}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        ))}

        {/* Footer / Contact */}
        <div className="text-center mt-12 pt-8 border-t border-amber-100">
          <p className="text-amber-800 font-medium tracking-wide">
            📞 7587656900 • 9343309480
          </p>
        </div>
      </div>
    </div>
  );
};

export default Menu;