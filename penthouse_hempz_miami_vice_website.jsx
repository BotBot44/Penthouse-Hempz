export default function PenthouseHempz() {
  const flowerStrains = [
    { name: 'Miami Vice', type: 'Hybrid' },
    { name: 'Penthouse OG', type: 'Indica' },
    { name: 'Pink Cookies', type: 'Hybrid' },
    { name: 'Sunset Sherbet', type: 'Sativa' },
    { name: 'Exotic Zkittlez', type: 'Hybrid' },
  ];

  const prerolls = [
    'Miami Vice',
    'Penthouse OG',
    'Pink Cookies',
    'Sunset Sherbet',
    'Exotic Zkittlez',
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-pink-500 bg-black sticky top-0 z-50">
        <div>
          <h1 className="text-5xl font-extrabold tracking-wide text-cyan-400 drop-shadow-[0_0_15px_#00e5ff]">
            PENTHOUSE
          </h1>
          <p className="text-3xl italic text-pink-500 -mt-2 drop-shadow-[0_0_10px_#ff00aa]">
            HempZ
          </p>
        </div>

        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest">
          <a href="#home" className="hover:text-pink-400">Home</a>
          <a href="#flower" className="hover:text-pink-400">Flower</a>
          <a href="#prerolls" className="hover:text-pink-400">Pre Rolls</a>
          <a href="#about" className="hover:text-pink-400">About</a>
          <a href="#contact" className="hover:text-pink-400">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative overflow-hidden px-8 py-24 bg-gradient-to-b from-[#16001f] via-black to-black"
      >
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,rgba(255,0,153,0.6),transparent_40%)]"></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center relative z-10">
          <div>
            <p className="uppercase tracking-[0.3em] text-pink-400 mb-4">
              California Grown Hemp
            </p>

            <h2 className="text-6xl md:text-8xl font-black leading-none">
              <span className="text-white">Premium Hemp.</span>
              <br />
              <span className="text-pink-500 drop-shadow-[0_0_20px_#ff00aa]">
                Penthouse Level.
              </span>
            </h2>

            <p className="mt-8 text-lg text-gray-300 max-w-xl leading-relaxed">
              Top shelf hemp flower and pre rolls cultivated in California.
              Miami Vice inspired branding with elevated flavors and luxury vibes.
            </p>

            <button className="mt-10 px-8 py-4 rounded-2xl bg-pink-600 hover:bg-pink-500 transition text-lg font-bold shadow-[0_0_20px_#ff00aa]">
              Explore Strains
            </button>
          </div>

          <div className="relative flex justify-center">
            <div className="w-[420px] h-[420px] rounded-full bg-pink-500 blur-3xl opacity-20 absolute"></div>
            <img
              src="https://images.unsplash.com/photo-1603909223429-69bb7101f420?q=80&w=1200&auto=format&fit=crop"
              alt="Hemp Product"
              className="relative rounded-3xl border border-cyan-400 shadow-[0_0_30px_#00e5ff] object-cover h-[500px] w-full"
            />
          </div>
        </div>
      </section>

      {/* Flower */}
      <section id="flower" className="px-8 py-20 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="text-pink-400 text-2xl italic">Top Shelf</p>
            <h3 className="text-5xl font-black">Flower</h3>
          </div>

          <button className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition">
            View All
          </button>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {flowerStrains.map((strain, index) => (
            <div
              key={index}
              className="bg-[#0b0b0b] border border-pink-500/30 rounded-3xl overflow-hidden hover:scale-105 transition duration-300 shadow-[0_0_20px_rgba(255,0,170,0.2)]"
            >
              <img
                src="https://images.unsplash.com/photo-1603909223429-69bb7101f420?q=80&w=1200&auto=format&fit=crop"
                alt={strain.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-5 text-center">
                <h4 className="text-2xl font-bold text-pink-400">
                  {strain.name}
                </h4>
                <p className="uppercase text-sm tracking-widest text-cyan-400 mt-2">
                  {strain.type}
                </p>

                <button className="mt-6 w-full py-3 rounded-xl bg-cyan-500 text-black font-bold hover:bg-cyan-400">
                  View Strain
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pre Rolls */}
      <section id="prerolls" className="px-8 py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-pink-400 text-2xl italic">Hand Rolled</p>
            <h3 className="text-5xl font-black">Pre Rolls</h3>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {prerolls.map((item, index) => (
              <div
                key={index}
                className="border border-cyan-500/30 rounded-3xl p-6 bg-black text-center hover:shadow-[0_0_20px_#00e5ff] transition"
              >
                <div className="h-44 rounded-2xl bg-gradient-to-br from-pink-600 to-cyan-500 mb-6"></div>
                <h4 className="text-2xl font-bold text-white">{item}</h4>
                <p className="text-gray-400 mt-2">5 Pack Premium Hemp</p>

                <button className="mt-6 w-full py-3 rounded-xl border border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white transition">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 py-24 max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-pink-400 italic text-2xl">About Us</p>
          <h3 className="text-5xl font-black mt-2">Elevated in California</h3>

          <p className="mt-8 text-gray-300 leading-relaxed text-lg">
            Penthouse HempZ is a California-based hemp brand focused on
            premium flower, smooth pre rolls, and luxury presentation.
            Everything is display-only and built to showcase elevated hemp culture.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-4 text-lg">
            <li>✔ California Grown</li>
            <li>✔ Lab Tested</li>
            <li>✔ Small Batch</li>
            <li>✔ Premium Genetics</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-pink-500 p-4 shadow-[0_0_30px_rgba(255,0,170,0.4)]">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop"
            alt="California"
            className="rounded-2xl"
          />
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-pink-500/30 px-8 py-12 bg-black"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10">
          <div>
            <h4 className="text-4xl font-black text-cyan-400">PENTHOUSE</h4>
            <p className="text-2xl italic text-pink-500">HempZ</p>
            <p className="mt-4 text-gray-400 max-w-sm">
              California luxury hemp culture inspired by Miami nightlife.
            </p>
          </div>

          <div>
            <h5 className="uppercase tracking-widest text-pink-400 mb-4">
              Contact
            </h5>
            <p className="text-gray-300">info@penthousehempz.com</p>
            <p className="text-gray-300">California, USA</p>
          </div>
        </div>

        <div className="mt-12 text-center text-gray-500 text-sm">
          © 2026 Penthouse HempZ. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
