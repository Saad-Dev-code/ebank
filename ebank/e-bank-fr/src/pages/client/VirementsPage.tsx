import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { getAccounts, createVirement } from '@/lib/services';
import { ArrowRightLeft, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

interface Account {
  rib: string;
  solde: number;
  status: string;
}

const virementSchema = z.object({
  ribSource: z.string().min(1, 'RIB source requis'),
  ribDestination: z.string().min(1, 'RIB destinataire requis').max(50, 'RIB trop long'),
  montant: z.number().positive('Le montant doit être positif'),
  motif: z.string().max(200, 'Motif trop long').optional(),
});

const VirementsPage: React.FC = () => {
  const { toast } = useToast();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoadingAccounts, setIsLoadingAccounts] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [ribSource, setRibSource] = useState('');
  const [ribDestination, setRibDestination] = useState('');
  const [montant, setMontant] = useState('');
  const [motif, setMotif] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const data = await getAccounts();
        
        setAccounts(data.filter((a: Account) => a.status === 'OUVERT'));
        if (data.length > 0) {
          setRibSource(data[0].rib);
        }
      } catch (error) {
        console.error('Error fetching accounts:', error);
      } finally {
        setIsLoadingAccounts(false);
      }
    };

    fetchAccounts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const montantNum = parseFloat(montant);
    const validation = virementSchema.safeParse({
      ribSource,
      ribDestination: ribDestination.trim(),
      montant: montantNum,
      motif: motif.trim() || undefined,
    });

    if (!validation.success) {
      setError(validation.error.errors[0].message);
      return;
    }

    if (ribSource === ribDestination.trim()) {
      setError('Le RIB source et destination doivent être différents');
      return;
    }

    const sourceAccount = accounts.find(a => a.rib === ribSource);
    if (sourceAccount && sourceAccount.solde < montantNum) {
      setError('Solde insuffisant pour effectuer ce virement');
      return;
    }

    setIsSubmitting(true);

    try {
      await createVirement({
        ribSource,
        ribDestination: ribDestination.trim(),
        montant: montantNum,
        motif: motif.trim(),
      });

      toast({
        title: 'Virement effectué',
        description: `Virement de ${montantNum.toLocaleString('fr-FR')} MAD effectué avec succès`,
      });

      // Reset form
      setRibDestination('');
      setMontant('');
      setMotif('');

      // Refresh accounts
      const data = await getAccounts();
      setAccounts(data.filter((a: Account) => a.status === 'OUVERT'));
    } catch (err: any) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.status === 400) {
        setError('Virement impossible. Vérifiez les informations saisies.');
      } else {
        setError('Erreur lors du virement. Veuillez réessayer.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedAccount = accounts.find(a => a.rib === ribSource);

  return (
    <DashboardLayout>
      <div className="animate-fade-in space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">Effectuer un Virement</h1>
          <p className="mt-2 text-muted-foreground">Transférez de l'argent vers un autre compte</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="card-bank p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <ArrowRightLeft className="h-7 w-7 text-primary" />
              </div>

              {isLoadingAccounts ? (
                <div className="flex h-48 items-center justify-center">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                </div>
              ) : accounts.length === 0 ? (
                <div className="flex h-48 flex-col items-center justify-center text-center">
                  <AlertCircle className="mb-4 h-12 w-12 text-muted-foreground/50" />
                  <p className="text-muted-foreground">Aucun compte actif disponible pour les virements</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-4 text-sm text-destructive animate-scale-in">
                      <AlertCircle className="h-5 w-5 flex-shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="ribSource">Compte source</Label>
                      <Select value={ribSource} onValueChange={setRibSource}>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Sélectionner un compte" />
                        </SelectTrigger>
                        <SelectContent>
                          {accounts.map((account) => (
                            <SelectItem key={account.rib} value={account.rib}>
                              {account.rib} ({account.solde.toLocaleString('fr-FR')} MAD)
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="ribDestination">RIB destinataire</Label>
                      <Input
                        id="ribDestination"
                        placeholder="Ex: RIB000333444"
                        value={ribDestination}
                        onChange={(e) => setRibDestination(e.target.value)}
                        className="input-bank h-12"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="montant">Montant (MAD)</Label>
                    <Input
                      id="montant"
                      type="number"
                      placeholder="0.00"
                      min="0.01"
                      step="0.01"
                      value={montant}
                      onChange={(e) => setMontant(e.target.value)}
                      className="input-bank h-12"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="motif">Motif (optionnel)</Label>
                    <Textarea
                      id="motif"
                      placeholder="Ex: Loyer, Remboursement, etc."
                      value={motif}
                      onChange={(e) => setMotif(e.target.value)}
                      className="input-bank min-h-24"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="btn-gradient w-full h-12 text-base font-semibold"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                        Traitement...
                      </div>
                    ) : (
                      'Valider le virement'
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Account Info */}
          {selectedAccount && (
            <div className="space-y-6">
              <div className="card-bank p-6">
                <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
                  Compte source
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">RIB</p>
                    <p className="font-medium text-foreground">{selectedAccount.rib}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Solde disponible</p>
                    <p className="font-heading text-2xl font-bold text-foreground">
                      {selectedAccount.solde.toLocaleString('fr-FR')} MAD
                    </p>
                  </div>
                </div>
              </div>

              <div className="card-bank p-6">
                <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
                  Informations
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Les virements sont traités instantanément</li>
                  <li>• Le solde doit être suffisant</li>
                  <li>• Les comptes bloqués ne peuvent pas recevoir de virements</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default VirementsPage;
