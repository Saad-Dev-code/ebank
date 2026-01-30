import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { getAccounts, getOperations } from '@/lib/services';
import { History, ArrowDownLeft, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface Account {
  rib: string;
  solde: number;
  status: string;
}

interface Operation {
  id: number;
  libelle: string;
  type: 'DEBIT' | 'CREDIT';
  date: string;
  montant: number;
}

interface OperationsResponse {
  content: Operation[];
  totalPages: number;
  totalElements: number;
  number: number;
}

const OperationsPage: React.FC = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [selectedRib, setSelectedRib] = useState<string>('');
  const [operations, setOperations] = useState<Operation[]>([]);
  const [isLoadingAccounts, setIsLoadingAccounts] = useState(true);
  const [isLoadingOperations, setIsLoadingOperations] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const data = await getAccounts();
        setAccounts(data);
        if (data.length > 0) {
          setSelectedRib(data[0].rib);
        }
      } catch (error) {
        console.error('Error fetching accounts:', error);
      } finally {
        setIsLoadingAccounts(false);
      }
    };

    fetchAccounts();
  }, []);

  useEffect(() => {
    const fetchOperations = async () => {
      if (!selectedRib) return;

      setIsLoadingOperations(true);
      try {
        const data: OperationsResponse = await getOperations(selectedRib, currentPage, pageSize);
        setOperations(data.content);
        setTotalPages(data.totalPages);
      } catch (error) {
        console.error('Error fetching operations:', error);
      } finally {
        setIsLoadingOperations(false);
      }
    };

    fetchOperations();
  }, [selectedRib, currentPage]);

  const handleRibChange = (rib: string) => {
    setSelectedRib(rib);
    setCurrentPage(0);
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-in space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-heading text-3xl font-bold text-foreground">Opérations</h1>
            <p className="mt-2 text-muted-foreground">Consultez l'historique de vos opérations</p>
          </div>

          {!isLoadingAccounts && accounts.length > 0 && (
            <Select value={selectedRib} onValueChange={handleRibChange}>
              <SelectTrigger className="w-full sm:w-64">
                <SelectValue placeholder="Sélectionner un compte" />
              </SelectTrigger>
              <SelectContent>
                {accounts.map((account) => (
                  <SelectItem key={account.rib} value={account.rib}>
                    {account.rib}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {/* Operations Table */}
        <div className="card-bank overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Intitulé</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Type</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Montant</th>
                </tr>
              </thead>
              <tbody>
                {isLoadingAccounts || isLoadingOperations ? (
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
                        <History className="h-10 w-10 text-muted-foreground/50" />
                        <p className="text-muted-foreground">Aucun compte disponible</p>
                      </div>
                    </td>
                  </tr>
                ) : operations.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <History className="h-10 w-10 text-muted-foreground/50" />
                        <p className="text-muted-foreground">Aucune opération trouvée</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  operations.map((op, index) => (
                    <tr
                      key={op.id}
                      className="table-row-hover border-b border-border last:border-0 animate-slide-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <td className="px-6 py-4">
                        <span className="font-medium text-foreground">{op.libelle}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {op.type === 'CREDIT' ? (
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success/10">
                              <ArrowDownLeft className="h-4 w-4 text-success" />
                            </div>
                          ) : (
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-destructive/10">
                              <ArrowUpRight className="h-4 w-4 text-destructive" />
                            </div>
                          )}
                          <span className={cn(
                            'text-sm font-medium',
                            op.type === 'CREDIT' ? 'text-success' : 'text-destructive'
                          )}>
                            {op.type === 'CREDIT' ? 'Crédit' : 'Débit'}
                          </span>
                        </div>
                      </td>
                    <td className="px-6 py-4 text-muted-foreground">
                        {op.date ? new Date(op.date).toLocaleDateString('fr-FR') : '-'}
                      </td>

                      <td className="px-6 py-4 text-right">
                        <span className={cn(
                          'font-heading text-lg font-semibold',
                          op.type === 'CREDIT' ? 'text-success' : 'text-destructive'
                        )}>
                          {op.type === 'CREDIT' ? '+' : '-'}{op.montant.toLocaleString('fr-FR')} MAD
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-border px-6 py-4">
              <p className="text-sm text-muted-foreground">
                Page {currentPage + 1} sur {totalPages}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
                  disabled={currentPage === 0}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Précédent
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))}
                  disabled={currentPage === totalPages - 1}
                >
                  Suivant
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default OperationsPage;
