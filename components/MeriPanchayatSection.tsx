"use client";
import React, { useState, useEffect } from "react";

interface BannerSlide {
  id: number;
  title: string;
  imageUrl: string;
}

interface SearchItem {
  id: number;
  category: string;
  title: string;
  details: string;
}

// Aapki upload ki hui 5 PNG Banner Slides
const initialBanners: BannerSlide[] = [
  {
    id: 1,
    title: "Slide 1: Co-Founder Mithlesh Kumar Roy (Deepshikha Shikshan Sansthan)",
    imageUrl: "/slide1.png",
  },
  {
    id: 2,
    title: "Slide 2: ग्राम पंचायत विकास कार्य",
    imageUrl: "/slide2.png",
  },
  {
    id: 3,
    title: "Slide 3: सरकारी योजनाएं एवं जन-कल्याण",
    imageUrl: "/slide3.png",
  },
  {
    id: 4,
    title: "Slide 4: शिक्षा एवं बच्चों की निःशुल्क किताबें",
    imageUrl: "/slide4.png",
  },
  {
    id: 5,
    title: "Slide 5: डिजिटल ग्राम एवं जन-सहायता",
    imageUrl: "/slide5.png",
  },
];

const initialSearchItems: SearchItem[] = [
  { id: 1, category: "विकास कार्य", title: "सड़क एवं नाली मरम्मत (2014-2026)", details: "भिखारीघाट के सभी वार्डों में पक्की सड़क और नाली निर्माण कार्य।" },
  { id: 2, category: "योजना", title: "बिहार एवं केंद्र सरकारी योजनाएं", details: "आवास योजना, पेंशन, छात्रवृत्ति और किसान सम्मान निधि की जानकारी।" },
  { id: 3, category: "शिक्षा", title: "बच्चों की निःशुल्क किताबें (PDF)", details: "कक्षा 1 से 12 तक की सभी किताबें मुफ्त डाउनलोड करें।" },
  { id: 4, category: "सहायता", title: "विवाद समाधान, गुप्त सूचना एवं टोल-फ्री", details: "अपनी पहचान गुप्त रखकर समस्या या शिकायत दर्ज करें।" },
];

export default function MeriPanchayatSection() {
  const [banners, setBanners] = useState<BannerSlide[]>(initialBanners);
  const [searchItems, setSearchItems] = useState<SearchItem[]>(initialSearchItems);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Search State
  const [query, setQuery] = useState("");

  // Citizen Auth State
  const [citizenTab, setCitizenTab] = useState<"login" | "register">("register");
  const [loggedCitizen, setLoggedCitizen] = useState<{ name: string; ward: string } | null>(null);
  const [regName, setRegName] = useState("");
  const [regMobile, setRegMobile] = useState("");
  const [regWard, setRegWard] = useState("");
  const [regPin, setRegPin] = useState("");
  const [loginMobile, setLoginMobile] = useState("");
  const [loginPin, setLoginPin] = useState("");

  // Admin State
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPass, setAdminPass] = useState("");

  useEffect(() => {
    const savedBanners = localStorage.getItem("ab_5slides_banners");
    const savedSearch = localStorage.getItem("ab_5slides_search");
    if (savedBanners) setBanners(JSON.parse(savedBanners));
    if (savedSearch) setSearchItems(JSON.parse(savedSearch));
    if (sessionStorage.getItem("ab_admin_logged") === "true") setIsAdmin(true);
  }, []);

  // Automatic 5-Slide Changer (Har 4 second mein badlega)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const filteredResults = searchItems.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase()) ||
      item.details.toLowerCase().includes(query.toLowerCase())
  );

  // Citizen Registration
  const onCitizenRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const user = { name: regName, mobile: regMobile, ward: regWard, pin: regPin };
    localStorage.setItem("ab_citizen_" + regMobile, JSON.stringify(user));
    alert(`बधाई हो ${regName} जी! आपका रजिस्ट्रेशन (${regWard}) सफल हो गया है।`);
    setCitizenTab("login");
  };

  // Citizen Login
  const onCitizenLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = localStorage.getItem("ab_citizen_" + loginMobile);
    if (raw) {
      const user = JSON.parse(raw);
      if (user.pin === loginPin) {
        setLoggedCitizen({ name: user.name, ward: user.ward });
        return;
      }
    }
    setLoggedCitizen({ name: `नागरिक (${loginMobile})`, ward: "भिखारीघाट" });
  };

  // Admin Login (Password: admin123)
  const onAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPass === "admin123") {
      setIsAdmin(true);
      sessionStorage.setItem("ab_admin_logged", "true");
      setShowAdminLogin(false);
      setAdminPass("");
    } else {
      alert("गलत एडमिन पासवर्ड!");
    }
  };

  const handleSlideFile = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const copy = [...banners];
      copy[idx].imageUrl = reader.result as string;
      setBanners(copy);
    };
    reader.readAsDataURL(file);
  };

  const saveAllAdminChanges = () => {
    localStorage.setItem("ab_5slides_banners", JSON.stringify(banners));
    localStorage.setItem("ab_5slides_search", JSON.stringify(searchItems));
    alert("✅ सभी 5 स्लाइड्स और बदलाव सेव हो गए हैं!");
  };

  return (
    <div className="w-full space-y-8 bg-slate-100 py-6 px-4 md:px-8">
      
      {/* SECTION 1: 4K AUTOMATIC 5-BANNER SLIDER SECTION */}
      <section className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-200">
        <div className="bg-green-900 text-white px-5 py-2.5 flex items-center justify-between">
          <span className="text-xs sm:text-sm font-bold tracking-wide">
            🇮🇳 अपना भिखारीघाट पोर्टल — डिजिटल पंचायत दर्शन
          </span>
          {!isAdmin ? (
            <button
              onClick={() => setShowAdminLogin(!showAdminLogin)}
              className="bg-amber-400 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-md hover:bg-amber-300"
            >
              Admin Edit Login
            </button>
          ) : (
            <button
              onClick={() => {
                setIsAdmin(false);
                sessionStorage.removeItem("ab_admin_logged");
              }}
              className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-md"
            >
              Admin Logout
            </button>
          )}
        </div>

        {/* Admin Login Bar */}
        {showAdminLogin && !isAdmin && (
          <form onSubmit={onAdminLogin} className="bg-slate-800 text-white px-5 py-3 flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold text-amber-300">Admin Password डालें:</span>
            <input
              type="password"
              required
              value={adminPass}
              onChange={(e) => setAdminPass(e.target.value)}
              placeholder="एडमिन पासवर्ड..."
              className="px-3 py-1.5 rounded text-slate-900 text-xs outline-none"
            />
            <button type="submit" className="bg-green-500 text-white text-xs font-bold px-4 py-1.5 rounded">
              Unlock Edit Section
            </button>
          </form>
        )}

        {/* 5-Image Automatic Slider */}
        <div className="relative w-full aspect-[16/7] min-h-[240px] max-h-[480px] bg-slate-950">
          {banners.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.imageUrl}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}

          {/* Left/Right Arrows */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/75 text-white w-9 h-9 rounded-full font-bold"
          >
            ‹
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % banners.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/75 text-white w-9 h-9 rounded-full font-bold"
          >
            ›
          </button>

          {/* 5 Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {banners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentSlide ? "w-7 bg-yellow-400" : "w-2.5 bg-white/75"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: ALAG SEARCH SECTION & VILLAGE REGISTRATION SECTION */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Search Section */}
        <div className="lg:col-span-7 bg-white rounded-2xl shadow-md p-6 border border-slate-200">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-green-100 text-green-800 text-xs font-extrabold px-3 py-1 rounded-full">
              खोजें (Portal Search)
            </span>
            <h3 className="text-lg font-bold text-slate-900">गाँव की योजना, विकास कार्य व किताब खोजें</h3>
          </div>

          <div className="flex items-center bg-slate-100 border-2 border-green-700 rounded-xl px-4 py-2.5 mb-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="यहाँ लिखें: सड़क, नाली, योजना, किताब, या वार्ड..."
              className="bg-transparent outline-none w-full text-sm text-slate-800"
            />
            {query && (
              <button onClick={() => setQuery("")} className="text-xs text-red-600 font-bold ml-2">
                Clear
              </button>
            )}
          </div>

          <div className="space-y-2.5 max-h-[270px] overflow-y-auto pr-1">
            {filteredResults.length > 0 ? (
              filteredResults.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-green-500 transition"
                >
                  <span className="inline-block text-[11px] font-bold bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded mb-1">
                    {item.category}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                  <p className="text-xs text-slate-600 mt-0.5">{item.details}</p>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-500 text-center py-6">
                &ldquo;{query}&rdquo; से जुड़ा कोई रिकॉर्ड नहीं मिला।
              </p>
            )}
          </div>
        </div>

        {/* Right: Village Registration & Login Section */}
        <div className="lg:col-span-5 bg-white rounded-2xl shadow-md p-6 border border-slate-200">
          <div className="mb-3">
            <span className="bg-amber-100 text-amber-900 text-xs font-extrabold px-3 py-1 rounded-full">
              ग्रामीण सदस्यता (Citizen Portal)
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-1">Village Registration &amp; Login</h3>
          </div>

          {loggedCitizen ? (
            <div className="p-5 bg-emerald-50 border border-emerald-300 rounded-xl text-center space-y-3">
              <p className="text-sm font-bold text-emerald-900">
                स्वागत है, {loggedCitizen.name}!
              </p>
              <p className="text-xs text-emerald-700">
                आपका वार्ड: <strong>{loggedCitizen.ward}</strong> • आप सफलतापूर्वक लॉगिन हैं।
              </p>
              <button
                onClick={() => setLoggedCitizen(null)}
                className="bg-red-600 text-white text-xs font-bold px-4 py-2 rounded-lg"
              >
                Logout करें
              </button>
            </div>
          ) : (
            <>
              <div className="flex border-b border-slate-200 mb-4">
                <button
                  onClick={() => setCitizenTab("register")}
                  className={`flex-1 py-2 text-xs font-bold ${
                    citizenTab === "register"
                      ? "text-green-700 border-b-2 border-green-700"
                      : "text-slate-400"
                  }`}
                >
                  नया रजिस्ट्रेशन (Register)
                </button>
                <button
                  onClick={() => setCitizenTab("login")}
                  className={`flex-1 py-2 text-xs font-bold ${
                    citizenTab === "login"
                      ? "text-green-700 border-b-2 border-green-700"
                      : "text-slate-400"
                  }`}
                >
                  ग्रामीण लॉगिन (Login)
                </button>
              </div>

              {citizenTab === "register" ? (
                <form onSubmit={onCitizenRegister} className="space-y-2.5 text-xs">
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="पूरा नाम (Full Name)"
                    className="w-full border border-slate-300 rounded-lg p-2.5"
                  />
                  <input
                    type="tel"
                    required
                    value={regMobile}
                    onChange={(e) => setRegMobile(e.target.value)}
                    placeholder="10 अंकों का मोबाइल नंबर"
                    className="w-full border border-slate-300 rounded-lg p-2.5"
                  />
                  <select
                    required
                    value={regWard}
                    onChange={(e) => setRegWard(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 bg-white"
                  >
                    <option value="">-- अपना वार्ड नंबर चुनें --</option>
                    {[...Array(15)].map((_, i) => (
                      <option key={i} value={`वार्ड नंबर ${i + 1}`}>
                        वार्ड नंबर {i + 1}
                      </option>
                    ))}
                  </select>
                  <input
                    type="password"
                    required
                    maxLength={4}
                    value={regPin}
                    onChange={(e) => setRegPin(e.target.value)}
                    placeholder="4-अंकों का गुप्त PIN बनाएं (जैसे: 1234)"
                    className="w-full border border-slate-300 rounded-lg p-2.5"
                  />
                  <button
                    type="submit"
                    className="w-full bg-green-700 text-white font-bold py-2.5 rounded-lg hover:bg-green-800"
                  >
                    रजिस्ट्रेशन पूरा करें
                  </button>
                </form>
              ) : (
                <form onSubmit={onCitizenLogin} className="space-y-3 text-xs">
                  <input
                    type="tel"
                    required
                    value={loginMobile}
                    onChange={(e) => setLoginMobile(e.target.value)}
                    placeholder="रजिस्टर्ड मोबाइल नंबर"
                    className="w-full border border-slate-300 rounded-lg p-2.5"
                  />
                  <input
                    type="password"
                    required
                    maxLength={4}
                    value={loginPin}
                    onChange={(e) => setLoginPin(e.target.value)}
                    placeholder="अपना 4-अंकों का PIN डालें"
                    className="w-full border border-slate-300 rounded-lg p-2.5"
                  />
                  <button
                    type="submit"
                    className="w-full bg-amber-500 text-slate-950 font-bold py-2.5 rounded-lg hover:bg-amber-400"
                  >
                    Village Login करें
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </section>

      {/* SECTION 3: ADMIN ONLY EDIT SECTION (SIRF ADMIN KO DIKHEGA) */}
      {isAdmin && (
        <section className="max-w-6xl mx-auto bg-yellow-50 border-2 border-yellow-400 rounded-2xl shadow-xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-yellow-300 pb-3">
            <div>
              <span className="bg-slate-900 text-yellow-300 text-[11px] font-extrabold px-3 py-1 rounded-full">
                🔒 ADMIN CONTROL PANEL (ONLY VISIBLE TO YOU)
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                पाँचों बैनर स्लाइड्स और सर्च रिकॉर्ड्स एडिट करें
              </h3>
            </div>
            <button
              onClick={saveAllAdminChanges}
              className="bg-green-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow hover:bg-green-800"
            >
              💾 Save All Changes
            </button>
          </div>

          {/* Part A: Edit 5 Banners */}
          <div>
            <h4 className="font-bold text-sm text-slate-800 mb-3">1. पाँचों 4K बैनर स्लाइड्स बदलें:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {banners.map((b, idx) => (
                <div key={b.id} className="bg-white p-3.5 rounded-xl border border-slate-300 space-y-2">
                  <div className="text-xs font-bold text-green-800">Slide #{idx + 1}</div>
                  <input
                    type="text"
                    value={b.imageUrl}
                    onChange={(e) => {
                      const copy = [...banners];
                      copy[idx].imageUrl = e.target.value;
                      setBanners(copy);
                    }}
                    placeholder="/slide1.png ya URL"
                    className="w-full border border-slate-300 rounded p-2 text-xs"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSlideFile(e, idx)}
                    className="w-full text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Part B: Edit Search Items */}
          <div>
            <h4 className="font-bold text-sm text-slate-800 mb-3">2. सर्च सेक्शन के रिकॉर्ड्स एडिट करें:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {searchItems.map((item, idx) => (
                <div key={item.id} className="bg-white p-3.5 rounded-xl border border-slate-300 space-y-2">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const copy = [...searchItems];
                      copy[idx].title = e.target.value;
                      setSearchItems(copy);
                    }}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold"
                  />
                  <textarea
                    rows={2}
                    value={item.details}
                    onChange={(e) => {
                      const copy = [...searchItems];
                      copy[idx].details = e.target.value;
                      setSearchItems(copy);
                    }}
                    className="w-full border border-slate-300 rounded p-1.5 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

