'use client';

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 print-page">
      <div className="max-w-[1400px] mx-auto bg-white shadow-2xl rounded-lg overflow-hidden">
        {/* Header */}
        <header className="bg-gradient-to-r from-burger-red to-red-700 text-white p-6 md:p-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold mb-2 flex items-center gap-3">
                <span className="text-5xl md:text-6xl">🍔</span>
                Smashed Burgers & Co
              </h1>
              <p className="text-lg md:text-xl text-red-100">Kerala's Authentic American Smashed Burger Experience</p>
            </div>
            <div className="text-right">
              <div className="text-sm md:text-base font-semibold bg-white/20 px-4 py-2 rounded-lg backdrop-blur">
                BUSINESS MODEL CANVAS
              </div>
            </div>
          </div>
        </header>

        {/* Business Model Canvas Grid */}
        <div className="p-4 md:p-6">
          {/* Top Row: 5 sections */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
            {/* Key Partners */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border-2 border-purple-300 shadow-md">
              <h2 className="text-lg font-bold text-purple-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">🤝</span>
                Key Partners
              </h2>
              <ul className="text-sm space-y-2 text-purple-900">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-0.5">✓</span>
                  <span><strong>Local Meat Suppliers</strong> - Fresh beef from Kerala farms</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-0.5">✓</span>
                  <span><strong>Vegetable Vendors</strong> - Daily fresh produce</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-0.5">✓</span>
                  <span><strong>Bakery Partners</strong> - Custom burger buns</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-0.5">✓</span>
                  <span><strong>Delivery Services</strong> - Swiggy, Zomato partnerships</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-0.5">✓</span>
                  <span><strong>Social Media Influencers</strong> - Food bloggers in Kerala</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-0.5">✓</span>
                  <span><strong>Equipment Suppliers</strong> - Commercial kitchen gear</span>
                </li>
              </ul>
            </div>

            {/* Key Activities */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border-2 border-blue-300 shadow-md">
              <h2 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                Key Activities
              </h2>
              <ul className="text-sm space-y-2 text-blue-900">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-0.5">★</span>
                  <span><strong>Premium Sourcing</strong> - Daily quality ingredient procurement</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-0.5">★</span>
                  <span><strong>Smash Technique</strong> - Authentic American smashing method</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-0.5">★</span>
                  <span><strong>Recipe Development</strong> - Signature sauce creation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-0.5">★</span>
                  <span><strong>Brand Marketing</strong> - Social media campaigns & events</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-0.5">★</span>
                  <span><strong>Quality Control</strong> - Consistent taste standards</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold mt-0.5">★</span>
                  <span><strong>Community Building</strong> - Customer engagement programs</span>
                </li>
              </ul>
            </div>

            {/* Value Propositions */}
            <div className="bg-gradient-to-br from-burger-red to-red-100 p-4 rounded-lg border-4 border-burger-red shadow-lg">
              <h2 className="text-lg font-bold text-red-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">💎</span>
                Value Propositions
              </h2>
              <div className="space-y-3">
                <div className="bg-white/80 p-3 rounded-lg">
                  <h3 className="font-bold text-red-900 mb-1 text-base">🎯 Authentic Smashed Burgers</h3>
                  <p className="text-sm text-gray-800">True American smash technique with caramelized edges & juicy patties</p>
                </div>
                <div className="bg-white/80 p-3 rounded-lg">
                  <h3 className="font-bold text-red-900 mb-1 text-base">🌟 Premium Quality</h3>
                  <p className="text-sm text-gray-800">Fresh, locally-sourced ingredients prepared daily</p>
                </div>
                <div className="bg-white/80 p-3 rounded-lg">
                  <h3 className="font-bold text-red-900 mb-1 text-base">🤝 Community Hub</h3>
                  <p className="text-sm text-gray-800">Building a burger-loving community in Kerala</p>
                </div>
                <div className="bg-white/80 p-3 rounded-lg">
                  <h3 className="font-bold text-red-900 mb-1 text-base">⚡ Fast Service</h3>
                  <p className="text-sm text-gray-800">Quick preparation without compromising quality</p>
                </div>
              </div>
            </div>

            {/* Customer Relationships */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border-2 border-green-300 shadow-md">
              <h2 className="text-lg font-bold text-green-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">❤️</span>
                Customer Relationships
              </h2>
              <ul className="text-sm space-y-2 text-green-900">
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold mt-0.5">♥</span>
                  <span><strong>Loyalty Program</strong> - Points & rewards for repeat customers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold mt-0.5">♥</span>
                  <span><strong>Social Media Engagement</strong> - Active Instagram & Facebook presence</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold mt-0.5">♥</span>
                  <span><strong>Community Events</strong> - Burger tasting sessions & contests</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold mt-0.5">♥</span>
                  <span><strong>Customer Feedback</strong> - Direct review response & improvements</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold mt-0.5">♥</span>
                  <span><strong>Email Marketing</strong> - Weekly specials & new menu items</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold mt-0.5">♥</span>
                  <span><strong>Personalization</strong> - Custom orders & dietary options</span>
                </li>
              </ul>
            </div>

            {/* Customer Segments */}
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-lg border-2 border-yellow-400 shadow-md">
              <h2 className="text-lg font-bold text-yellow-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">👥</span>
                Customer Segments
              </h2>
              <ul className="text-sm space-y-2 text-yellow-900">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-0.5">●</span>
                  <span><strong>Young Professionals</strong> (25-40) - Tech workers, urban millennials</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-0.5">●</span>
                  <span><strong>Food Enthusiasts</strong> - Adventurous eaters seeking authentic flavors</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-0.5">●</span>
                  <span><strong>College Students</strong> - Looking for trendy, affordable dining</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-0.5">●</span>
                  <span><strong>Families</strong> - Weekend dining experiences</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-0.5">●</span>
                  <span><strong>American Expats</strong> - Craving authentic American food</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-0.5">●</span>
                  <span><strong>Social Media Users</strong> - Instagram-worthy food seekers</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Middle Row: 2 sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Key Resources */}
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 rounded-lg border-2 border-indigo-300 shadow-md">
              <h2 className="text-lg font-bold text-indigo-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">🔧</span>
                Key Resources
              </h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white/60 p-3 rounded-lg">
                  <h3 className="font-bold text-indigo-900 mb-2">🏪 Physical</h3>
                  <ul className="space-y-1 text-indigo-900">
                    <li>• Commercial kitchen</li>
                    <li>• Flat-top griddles</li>
                    <li>• Storage facilities</li>
                    <li>• Dining space (future)</li>
                  </ul>
                </div>
                <div className="bg-white/60 p-3 rounded-lg">
                  <h3 className="font-bold text-indigo-900 mb-2">👨‍🍳 Human</h3>
                  <ul className="space-y-1 text-indigo-900">
                    <li>• Master burger chef</li>
                    <li>• Kitchen staff</li>
                    <li>• Marketing team</li>
                    <li>• Delivery personnel</li>
                  </ul>
                </div>
                <div className="bg-white/60 p-3 rounded-lg">
                  <h3 className="font-bold text-indigo-900 mb-2">💡 Intellectual</h3>
                  <ul className="space-y-1 text-indigo-900">
                    <li>• Proprietary recipes</li>
                    <li>• Brand identity</li>
                    <li>• Smash technique</li>
                    <li>• Customer database</li>
                  </ul>
                </div>
                <div className="bg-white/60 p-3 rounded-lg">
                  <h3 className="font-bold text-indigo-900 mb-2">💰 Financial</h3>
                  <ul className="space-y-1 text-indigo-900">
                    <li>• Initial capital</li>
                    <li>• Working capital</li>
                    <li>• Investor funding</li>
                    <li>• Revenue reserves</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Channels */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg border-2 border-orange-300 shadow-md">
              <h2 className="text-lg font-bold text-orange-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">📱</span>
                Channels
              </h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white/60 p-3 rounded-lg">
                  <h3 className="font-bold text-orange-900 mb-2">🛵 Delivery</h3>
                  <ul className="space-y-1 text-orange-900">
                    <li>• Swiggy</li>
                    <li>• Zomato</li>
                    <li>• Own delivery fleet</li>
                    <li>• Dunzo (future)</li>
                  </ul>
                </div>
                <div className="bg-white/60 p-3 rounded-lg">
                  <h3 className="font-bold text-orange-900 mb-2">📲 Digital</h3>
                  <ul className="space-y-1 text-orange-900">
                    <li>• Instagram</li>
                    <li>• Facebook</li>
                    <li>• Google Business</li>
                    <li>• WhatsApp ordering</li>
                  </ul>
                </div>
                <div className="bg-white/60 p-3 rounded-lg">
                  <h3 className="font-bold text-orange-900 mb-2">🏬 Physical</h3>
                  <ul className="space-y-1 text-orange-900">
                    <li>• Cloud kitchen</li>
                    <li>• Pop-up stalls</li>
                    <li>• Food festivals</li>
                    <li>• Dine-in (Phase 2)</li>
                  </ul>
                </div>
                <div className="bg-white/60 p-3 rounded-lg">
                  <h3 className="font-bold text-orange-900 mb-2">🎯 Marketing</h3>
                  <ul className="space-y-1 text-orange-900">
                    <li>• Influencer collabs</li>
                    <li>• Food blogger reviews</li>
                    <li>• Local ads</li>
                    <li>• Word of mouth</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: 2 sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Cost Structure */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg border-2 border-gray-400 shadow-md">
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">💸</span>
                Cost Structure
              </h2>
              <div className="space-y-2">
                <div className="bg-white p-3 rounded-lg border-l-4 border-red-500">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-900">🏠 Fixed Costs</span>
                    <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">Monthly</span>
                  </div>
                  <ul className="text-sm text-gray-800 space-y-1">
                    <li>• Kitchen rent & utilities: ₹40,000-60,000</li>
                    <li>• Staff salaries: ₹1,50,000-2,00,000</li>
                    <li>• Equipment maintenance: ₹10,000-15,000</li>
                    <li>• Insurance & licenses: ₹5,000-10,000</li>
                  </ul>
                </div>
                <div className="bg-white p-3 rounded-lg border-l-4 border-orange-500">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-gray-900">📊 Variable Costs</span>
                    <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">Per Unit</span>
                  </div>
                  <ul className="text-sm text-gray-800 space-y-1">
                    <li>• Ingredients (COGS): 30-35% of sales</li>
                    <li>• Packaging materials: ₹15-25 per order</li>
                    <li>• Delivery platform fees: 20-25% commission</li>
                    <li>• Marketing & promotions: ₹30,000-50,000/month</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Revenue Streams */}
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 rounded-lg border-2 border-emerald-400 shadow-md">
              <h2 className="text-lg font-bold text-emerald-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">💰</span>
                Revenue Streams
              </h2>
              <div className="space-y-2">
                <div className="bg-white p-3 rounded-lg border-l-4 border-green-600">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-emerald-900">🍔 Primary Revenue</span>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">70-75%</span>
                  </div>
                  <ul className="text-sm text-gray-800 space-y-1">
                    <li>• Classic Smashed Burgers: ₹199-299</li>
                    <li>• Premium/Special Burgers: ₹329-449</li>
                    <li>• Combo meals: ₹349-549</li>
                  </ul>
                </div>
                <div className="bg-white p-3 rounded-lg border-l-4 border-blue-500">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-emerald-900">🍟 Secondary Revenue</span>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">20-25%</span>
                  </div>
                  <ul className="text-sm text-gray-800 space-y-1">
                    <li>• Sides (fries, onion rings): ₹99-149</li>
                    <li>• Beverages & shakes: ₹79-199</li>
                    <li>• Add-ons (extra patty, cheese): ₹49-99</li>
                  </ul>
                </div>
                <div className="bg-white p-3 rounded-lg border-l-4 border-purple-500">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-emerald-900">🎁 Future Revenue</span>
                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">5-10%</span>
                  </div>
                  <ul className="text-sm text-gray-800 space-y-1">
                    <li>• Branded merchandise (t-shirts, caps)</li>
                    <li>• Catering services for events</li>
                    <li>• DIY burger kits</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-800 text-white p-4 text-center">
          <div className="flex justify-between items-center flex-wrap gap-4 max-w-6xl mx-auto text-sm">
            <div>
              <p className="font-semibold">📍 Location: Kerala, India</p>
              <p className="text-gray-400 text-xs mt-1">Bringing authentic American smashed burgers to God's Own Country</p>
            </div>
            <div>
              <p className="font-semibold">🎯 Mission</p>
              <p className="text-gray-400 text-xs mt-1">Create a vibrant burger-loving community while serving premium quality</p>
            </div>
            <div>
              <p className="font-semibold">📅 Document Version 1.0</p>
              <p className="text-gray-400 text-xs mt-1">For investor & stakeholder presentations</p>
            </div>
          </div>
        </footer>
      </div>

      {/* Print Button */}
      <div className="text-center mt-6 print:hidden">
        <button
          onClick={() => window.print()}
          className="bg-burger-red hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all hover:scale-105 text-lg"
        >
          🖨️ Print Business Model Canvas
        </button>
        <p className="text-gray-600 mt-2 text-sm">Perfect for presentations and investor meetings</p>
      </div>
    </main>
  );
}
