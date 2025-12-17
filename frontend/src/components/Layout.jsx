import { Outlet, Link, NavLink } from 'react-router-dom'

function Layout() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      {/* Header / Navbar */}
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="text-2xl font-bold text-indigo-600"
          >
            Meu Blog
          </Link>

          <nav className="space-x-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-indigo-600 font-semibold"
                  : "text-gray-600 hover:text-indigo-600"
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/criar"
              className={({ isActive }) =>
                isActive
                  ? "text-indigo-600 font-semibold"
                  : "text-gray-600 hover:text-indigo-600"
              }
            >
              Novo Post
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t">
        <div className="max-w-5xl mx-auto px-6 py-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Meu Blog
        </div>
      </footer>

    </div>
  )
}

export default Layout
