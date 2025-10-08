import BackButton from "../components/common/BackButton";

interface SidebarLayoutProps {
  children: React.ReactNode;
  activeItem: string;
}

const SidebarLayout = ({ children, activeItem }: SidebarLayoutProps) => {
  const menuItems = [
    {
      title: 'Manage My Account',
      items: [
        { name: 'My Profile', active: activeItem === 'profile' },
        { name: 'Address Book', active: activeItem === 'address' },
        { name: 'My Payment Options', active: activeItem === 'payment' }
      ]
    },
    {
      title: 'My Orders',
      items: [
        { name: 'My Returns', active: activeItem === 'returns' },
        { name: 'My Cancellations', active: activeItem === 'cancellations' }
      ]
    },
    {
      title: 'My Wishlist',
      items: []
    }
  ];

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb and Welcome */}
        <div className="flex justify-between items-center mb-12">
            <BackButton/>
          <div className="text-sm">
            Welcome! <span className="text-red-500">Md Rimel</span>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-12">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <nav className="space-y-4">
              {menuItems.map((section, idx) => (
                <div key={idx}>
                  <h3 className="font-medium mb-3 text-sm">{section.title}</h3>
                  {section.items.length > 0 && (
                    <ul className="space-y-2 ml-6">
                      {section.items.map((item, itemIdx) => (
                        <li key={itemIdx}>
                          <button
                            className={`text-sm ${
                              item.active
                                ? 'text-red-500'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                          >
                            {item.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarLayout;
