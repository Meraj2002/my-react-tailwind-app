import { Link, useNavigate } from "react-router-dom";
import logo from "./assets/logo.png";

function Dashboard() {
  const navigate = useNavigate();

  // Simple logout handler (clear localStorage/session and redirect to login)
  const handleLogout = () => {
    // Clear any auth tokens or user data here if needed
    localStorage.clear();
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <div className="bg-gradient-to-br from-[#232946] via-[#3a7abf] to-[#5a3a8a] min-h-screen font-sans animate-gradient-x">
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-[#1b3a2d] to-[#2a4a33] flex items-center px-6 py-4 shadow-lg border-b-4 border-[#6b7bd6] backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#1b3a2d] flex items-center justify-center">
            <img
              alt="E-S-Genius Logo"
              className="w-6 h-6"
              src={logo}
            />
          </div>
          <h1 className="text-[#3a7a44] text-xl sm:text-2xl font-bold">
            E-S-Genius Tech Solutions
          </h1>
        </div>
        <ul className="ml-auto flex gap-6 text-white text-sm sm:text-base items-center">
          <li>
            <Link
              to="/"
              className="bg-[#4f6a56] px-3 py-1.5 rounded hover:bg-[#5f7a66] transition-transform duration-200 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/data-entry"
              className="hover:underline transition-transform duration-200 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              Data Entry
            </Link>
          </li>
          <li>
            <Link
              to="/reports"
              className="hover:underline transition-transform duration-200 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              Reports
            </Link>
          </li>
          <li>
            <Link
              to="/analytics"
              className="hover:underline transition-transform duration-200 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              Analytics
            </Link>
          </li>
          <li>
            <Link
              to="/compliance"
              className="hover:underline transition-transform duration-200 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              Compliance
            </Link>
          </li>
          <li>
            <button
              onClick={handleLogout}
              className="ml-4 bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded text-white font-semibold transition-all duration-200 shadow hover:scale-105"
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>

      {/* Dashboard Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-7xl mx-auto px-6 mt-8">
        {[{ value: '78', label: 'Overall ESG Score' }, { value: '94%', label: 'Compliance Rate' }, { value: '15%', label: 'CO2 Reduction' }, { value: 'B+', label: 'Sustainability Index' }].map((card, i) => (
          <div
            key={i}
            className="bg-gradient-to-br from-[#6b7bd6]/80 to-[#5a3a8a]/80 rounded-xl text-white shadow-xl p-6 text-center transition-transform duration-200 hover:scale-105 hover:shadow-2xl cursor-pointer backdrop-blur-md border border-white/20"
          >
            <h2 className="text-4xl font-extrabold mb-2 drop-shadow">{card.value}</h2>
            <p className="text-base tracking-wide opacity-90">{card.label}</p>
          </div>
        ))}
      </section>

      {/* Main Sections */}
      <main className="flex flex-col md:flex-row gap-6 max-w-7xl mx-auto px-6 mt-8">
        {/* Quick Actions */}
        <aside className="bg-white/70 backdrop-blur-md w-full md:w-1/3 p-6 rounded-xl shadow-xl border border-white/20">
          <h2 className="text-lg font-bold text-[#1b3a2d] mb-4">Quick Actions</h2>
          <div className="flex flex-col gap-2 mb-6">
            <Link
              to="/data-entry"
              className="bg-gradient-to-r from-[#1b3a2d] to-[#3a7a44] text-white px-4 py-2 rounded-xl text-center transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_#3a7a44] hover:bg-gradient-to-r hover:from-[#3a7a44] hover:to-[#1b3a2d] cursor-pointer"
            >
              Add New Data
            </Link>
            <Link
              to="/reports"
              className="bg-[#3a7abf] hover:bg-[#2a4a8f] text-white px-4 py-2 rounded text-center transition-transform duration-200 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              Generate Report
            </Link>
            <Link
              to="/compliance"
              className="bg-[#1b3a2d] hover:bg-[#2a4a33] text-white px-4 py-2 rounded text-center transition-transform duration-200 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              Check Compliance
            </Link>
          </div>
          <h3 className="font-semibold text-[#1b3a2d] mb-2">Recent Alerts</h3>
          <ul className="list-disc list-inside text-sm text-gray-800 space-y-1">
            <li>Carbon emissions target review due</li>
            <li>Quarterly sustainability report pending</li>
            <li>New ESG regulation update available</li>
          </ul>
        </aside>

        {/* ESG Performance */}
        <section className="bg-white/70 backdrop-blur-md w-full md:w-2/3 p-6 rounded-xl shadow-xl border border-white/20">
          <h2 className="text-lg font-bold text-[#1b3a2d] border-b-2 border-[#3a7a44] pb-1 mb-6">ESG Performance Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: '🌍',
                title: 'Environmental',
                score: 15,
                description: [
                  'Energy consumption: 15% reduction',
                  'Waste management: 82% recycling rate',
                ],
                tag: 'GOOD',
                tagColor: 'bg-[#a8cbb0] text-[#1b3a2d]'
              },
              {
                icon: '👥',
                title: 'Social',
                score: 85,
                description: [
                  'Employee satisfaction: 4.2/5',
                  'Diversity index: 68%'
                ],
                tag: 'EXCELLENT',
                tagColor: 'bg-[#a8cbb0] text-[#1b3a2d]'
              },
              {
                icon: '🏛️',
                title: 'Governance',
                score: 45,
                description: [
                  'Board diversity: 45%',
                  'Transparency score: 78/100'
                ],
                tag: 'IMPROVING',
                tagColor: 'bg-[#f7e7b0] text-[#7a6a1b]'
              }
            ].map((item, i) => (
              <article
                key={i}
                className="border-l-4 border-[#6b7bd6] p-5 rounded-xl shadow-xl transition-transform duration-200 hover:scale-105 hover:shadow-[0_0_30px_#6b7bd6] cursor-pointer bg-white/70 backdrop-blur-md border border-white/20"
              >
                <h3 className="text-[#1b3a2d] font-bold text-xl mb-2 flex items-center gap-2 animate-pulse">
                  <span>{item.icon}</span> {item.title}
                </h3>
                <div className="w-full bg-gray-300 rounded-full h-2 mb-3">
                  <div
                    className="bg-[#3a7a44] h-2 rounded-full"
                    style={{ width: `${item.score}%` }}
                    role="progressbar"
                    aria-valuenow={item.score}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  ></div>
                </div>
                {item.description.map((text, j) => (
                  <p key={j} className="text-sm mb-1">{text}</p>
                ))}
                <span className={`inline-block ${item.tagColor} text-xs font-semibold px-3 py-1 rounded-full mt-2`}>
                  {item.tag}
                </span>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
