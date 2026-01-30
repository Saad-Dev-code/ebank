import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { createAccount } from '@/lib/services';
import { CreditCard, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { RefreshCw } from 'lucide-react';


const accountSchema = z.object({
  rib: z.string().min(1, 'RIB requis').max(50, 'RIB trop long').trim(),
  numeroIdentite: z.string().min(1, 'Numéro d\'identité requis').max(50, 'Numéro trop long').trim(),
  solde: z.number().min(0, 'Le solde doit être positif'),
});

const CreateAccountPage: React.FC = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  const [rib, setRib] = useState('');
  const [numeroIdentite, setNumeroIdentite] = useState('');
  const [solde, setSolde] = useState<number>(0);

  const generateRandomRib = () => {
  const random = Math.floor(100000000 + Math.random() * 900000000);
  setRib(`RIB${random}`);
};


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const validation = accountSchema.safeParse({ rib: rib.trim(), numeroIdentite: numeroIdentite.trim(), solde });
    if (!validation.success) {
      setError(validation.error.errors[0].message);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await createAccount(rib.trim(), numeroIdentite.trim(), solde);

      toast({
        title: 'Compte créé',
        description: `Le compte ${rib} a été créé avec succès`,
      });

      // Reset form
      setRib('');
      setNumeroIdentite('');
    } catch (err: any) {
      if (err.response?.status === 404) {
        setError('Aucun client trouvé avec ce numéro d\'identité');
      } else if (err.response?.status === 409 || err.response?.data?.message?.includes('existe')) {
        setError('Un compte avec ce RIB existe déjà');
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Erreur lors de la création du compte. Veuillez réessayer.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-in space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">Créer un Compte</h1>
          <p className="mt-2 text-muted-foreground">Ouvrir un nouveau compte bancaire pour un client</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="card-bank p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-success/10">
                <CreditCard className="h-7 w-7 text-success" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-4 text-sm text-destructive animate-scale-in">
                    <AlertCircle className="h-5 w-5 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

              <div className="relative">
                  <Input
                    id="rib"
                    placeholder="Ex: RIB555666777"
                    value={rib}
                    onChange={(e) => setRib(e.target.value)}
                    className="input-bank h-12 pr-12"
                    required
                  />

                  <button
                    type="button"
                    onClick={generateRandomRib}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition"
                    title="Générer un RIB automatiquement"
                  >
                    <RefreshCw className="h-5 w-5" />
                  </button>
                </div>


                <div className="space-y-2">
                  <Label htmlFor="numeroIdentite">Numéro d'identité du client</Label>
                  <Input
                    id="numeroIdentite"
                    placeholder="Ex: ID999888"
                    value={numeroIdentite}
                    onChange={(e) => setNumeroIdentite(e.target.value)}
                    className="input-bank h-12"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Le client doit déjà exister dans le système
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="solde">Solde initial</Label>
                  <Input
                    id="solde"
                    type="number"
                    min={0}
                    value={solde}
                    onChange={(e) => setSolde(Number(e.target.value))}
                    className="input-bank h-12"
                    required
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
                      Création...
                    </div>
                  ) : (
                    'Créer le Compte'
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="card-bank p-6">
              <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
                Paramètres initiaux
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Solde initial</span>
                  <span className="font-medium text-foreground">{solde.toFixed(2)} MAD</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Statut</span>
                  <span className="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium status-active">
                    ACTIF
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Type</span>
                  <span className="font-medium text-foreground">Compte courant</span>
                </div>
              </div>
            </div>

            <div className="card-bank p-6">
              <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
                Instructions
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Le client doit être créé au préalable</li>
                <li>• Le RIB doit être unique</li>
                <li>• Un client peut avoir plusieurs comptes</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CreateAccountPage;
