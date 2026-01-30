import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { getAccounts } from '@/lib/services';
import { CreditCard, TrendingUp, ArrowRightLeft, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Account {
  rib: string;
  solde: number;
  status: string;
}

const ClientDashboard: React.FC = () => {
  const { user } = useAuth();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalBalance, setTotalBalance] = useState(0);

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const data = await getAccounts();
        setAccounts(data);
        setTotalBalance(data.reduce((sum: number, acc: Account) => sum + acc.solde, 0));
      } catch (error) {
        console.error('Error fetching accounts:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAccounts();
  }, []);

  const stats = [
    {
      icon: Wallet,
      label: 'Solde Total',
      value: `${totalBalance.toLocaleString('fr-FR')} MAD`,
      color: 'bg-primary/10 text-primary',
    },
    {
      icon: CreditCard,
      label: 'Comptes Actifs',
      value: accounts.filter(a => a.status === 'OUVERT').length.toString(),
      color: 'bg-success/10 text-success',
    },
    {
      icon: TrendingUp,
      label: 'Total Comptes',
      value: accounts.length.toString(),
      color: 'bg-secondary/20 text-secondary-foreground',
    },
  ];

  return (
    <DashboardLayout>
      <div className="animate-fade-in space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">
            Bonjour, {user?.username?.split('@')[0]} 👋
          </h1>
          <p className="mt-2 text-muted-foreground">
            Bienvenue sur votre espace client E-Bank
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="card-bank p-6 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={cn('mb-4 flex h-12 w-12 items-center justify-center rounded-xl', stat.color)}>
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <p className="mt-1 font-heading text-2xl font-bold text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Recent Accounts */}
        <div className="card-bank p-6">
          <h2 className="mb-6 font-heading text-xl font-semibold text-foreground">
            Mes Comptes Bancaires
          </h2>

          {isLoading ? (
            <div className="flex h-48 items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
          ) : accounts.length === 0 ? (
            <div className="flex h-48 flex-col items-center justify-center text-center">
              <CreditCard className="mb-4 h-12 w-12 text-muted-foreground/50" />
              <p className="text-muted-foreground">Aucun compte bancaire trouvé</p>
            </div>
          ) : (
            <div className="space-y-4">
              {accounts.map((account, index) => (
                <div
                  key={account.rib}
                  className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50 animate-slide-up"
                  style={{ animationDelay: `${(index + 3) * 100}ms` }}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <CreditCard className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{account.rib}</p>
                      <p className="text-sm text-muted-foreground">Compte courant</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-heading text-lg font-semibold text-foreground">
                      {account.solde.toLocaleString('fr-FR')} MAD
                    </p>
                    <span
                      className={cn(
                        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                        account.status === 'OUVERT' ? 'status-active' : 'status-blocked'
                      )}
                    >
                      {account.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ClientDashboard;
