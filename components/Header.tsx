const Header = () => {
    return (
      <header className="flex items-center justify-between bg-white shadow px-6 py-4">
        <input
          type="text"
          placeholder="Search..."
          className="border rounded px-3 py-2 w-64"
        />
        <div className="flex items-center space-x-4">
          <span className="font-semibold">Admin</span>
          <img
            src="https://via.placeholder.com/40"
            alt="Avatar"
            className="w-10 h-10 rounded-full"
          />
        </div>
      </header>
    );
  };
  
  export default Header;
  