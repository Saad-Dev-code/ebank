import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  ArrowRightLeft, 
  History, 
  KeyRound, 
  LogOut,
  Building2
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const clientLinks = [
    { to: '/client', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/client/accounts', icon: CreditCard, label: 'Mes Comptes' },
    { to: '/client/operations', icon: History, label: 'Opérations' },
    { to: '/client/virements', icon: ArrowRightLeft, label: 'Virements' },
    { to: '/client/password', icon: KeyRound, label: 'Mot de passe' },
  ];

  const agentLinks = [
    { to: '/agent', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/agent/clients', icon: Users, label: 'Créer Client' },
    { to: '/agent/accounts', icon: CreditCard, label: 'Créer Compte' },
    { to: '/agent/password', icon: KeyRound, label: 'Mot de passe' },
  ];

  const links = user?.role === 'CLIENT' ? clientLinks : agentLinks;

  return (
    <aside className={cn('sidebar-gradient flex h-screen w-64 flex-col', className)}>
      {/* Logo */}
      <div className="flex items-center gap-3 border-b border-sidebar-border px-6 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
          <Building2 className="h-6 w-6 text-secondary-foreground" />
        </div>
        <div>
          <h1 className="font-heading text-xl font-bold text-sidebar-foreground">E-Bank</h1>
          <p className="text-xs text-sidebar-foreground/70">
            {user?.role === 'CLIENT' ? 'Espace Client' : 'Espace Agent'}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/client' || link.to === '/agent'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-primary'
                  : 'text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
              )
            }
          >
            <link.icon className="h-5 w-5" />
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="border-t border-sidebar-border p-4">
        <div className="mb-3 rounded-lg bg-sidebar-accent/50 px-3 py-2">
          <p className="text-xs text-sidebar-foreground/70">Connecté en tant que</p>
          <p className="truncate text-sm font-medium text-sidebar-foreground">{user?.username}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 transition-all duration-200 hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="h-5 w-5" />
          Déconnexion
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
