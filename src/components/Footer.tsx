export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-gray-800 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="text-center space-y-12">
          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
              <img
                src="/achraf.png"
                alt="Ashreeef"
                className="relative h-24 w-24 rounded-full object-cover border-4 border-cyan-400/50 shadow-2xl group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400">
              Ashreeef
            </h3>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Your trusted destination for premium smartphones. Experience excellence in every device.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-8 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-2xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Premium Quality</h4>
              <p className="text-gray-400 text-sm">Authentic products with warranty</p>
            </div>

            <div className="p-8 bg-gradient-to-br from-blue-500/5 to-transparent rounded-2xl border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Fast Delivery</h4>
              <p className="text-gray-400 text-sm">Quick shipping across Algeria</p>
            </div>

            <div className="p-8 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-2xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">Secure Payment</h4>
              <p className="text-gray-400 text-sm">Multiple payment options</p>
            </div>
          </div>

          <div className="pt-12 border-t border-gray-800">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Ashreeef. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
    </footer>
  );
}
