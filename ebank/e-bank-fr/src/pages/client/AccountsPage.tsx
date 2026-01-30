import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { getAccounts } from '@/lib/services';
import { CreditCard, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Account {
  rib: string;
  solde: number;
  status: string;
}

const AccountsPage: React.FC = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchAccounts = async () => {
    try {
      const data = await getAccounts();
      setAccounts(data);
    } catch (error) {
      console.error('Error fetching accounts:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchAccounts();
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-in space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-3xl font-bold text-foreground">Mes Comptes</h1>
            <p className="mt-2 text-muted-foreground">Consultez vos comptes bancaires</p>
          </div>
          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="gap-2"
          >
            <RefreshCw className={cn('h-4 w-4', isRefreshing && 'animate-spin')} />
            Actualiser
          </Button>
        </div>

        {/* Accounts Table */}
        <div className="card-bank overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">RIB</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Type</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Solde</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Statut</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                        <span className="text-muted-foreground">Chargement...</span>
                      </div>
                    </td>
                  </tr>
                ) : accounts.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <CreditCard className="h-10 w-10 text-muted-foreground/50" />
                        <p className="text-muted-foreground">Aucun compte trouvé</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  accounts.map((account, index) => (
                    <tr
                      key={account.rib}
                      className="table-row-hover border-b border-border last:border-0 animate-slide-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <CreditCard className="h-5 w-5 text-primary" />
                          </div>
                          <span className="font-medium text-foreground">{account.rib}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">Compte courant</td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-heading text-lg font-semibold text-foreground">
                          {account.solde.toLocaleString('fr-FR')} MAD
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span
                          className={cn(
                            'inline-flex rounded-full px-3 py-1 text-xs font-medium',
                            account.status === 'OUVERT' ? 'status-active' : 'status-blocked'
                          )}
                        >
                          {account.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AccountsPage;
