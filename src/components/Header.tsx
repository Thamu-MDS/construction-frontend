import { Bell, Search, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b shadow-sm h-16 px-6 flex items-center justify-between">
      {/* Search */}
      <div className="flex items-center space-x-4">
        <div className="relative w-80">
          <Search className="h-5 w-5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search projects, users, materials..."
            className="pl-10 pr-4 py-2 w-full border border-input rounded-lg text-sm focus:ring-1 focus:ring-primary focus:border-transparent outline-none"
          />
        </div>
      </div>

      {/* Notifications + User */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <button className="relative p-2 text-muted hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-destructive text-white text-[10px] font-bold flex items-center justify-center">
            3
          </span>
        </button>

        {/* User Info */}
        <div className="flex items-center space-x-3 p-2 hover:bg-muted/50 rounded-lg cursor-pointer transition-colors">
          <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center shadow-md">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <p className="font-medium text-foreground">Admin User</p>
            <p className="text-xs text-muted-foreground">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}