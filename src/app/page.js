export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-green-600 text-white p-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">ShopUp</h1>
          <p className="text-sm">Sell on your terms</p>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to ShopUp
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            The easiest way to sell online in Ghana and across Africa
          </p>
          <button className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700">
            Start Selling Now
          </button>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Easy Setup</h3>
            <p className="text-gray-600">
              Create your online store in minutes. No technical skills needed.
            </p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Mobile Money</h3>
            <p className="text-gray-600">
              Accept payments via MTN, Vodafone Cash, and all major mobile money platforms.
            </p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Your Brand</h3>
            <p className="text-gray-600">
              Keep control of your business. Your customers, your terms.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}