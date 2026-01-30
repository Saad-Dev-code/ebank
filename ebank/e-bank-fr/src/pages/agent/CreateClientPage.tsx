import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { createClient } from '@/lib/services';
import { Users, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

const clientSchema = z.object({
  nom: z.string().min(1, 'Nom requis').max(100, 'Nom trop long').trim(),
  prenom: z.string().min(1, 'Prénom requis').max(100, 'Prénom trop long').trim(),
  numeroIdentite: z.string().min(1, 'Numéro d\'identité requis').max(50, 'Numéro trop long').trim(),
  dateNaissance: z.string().min(1, 'Date de naissance requise'),
  email: z.string().email('Email invalide').max(255, 'Email trop long').trim(),
  adressePostale: z.string().min(1, 'Adresse requise').max(300, 'Adresse trop longue').trim(),
});

const CreateClientPage: React.FC = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    numeroIdentite: '',
    dateNaissance: '',
    email: '',
    adressePostale: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const validation = clientSchema.safeParse(formData);
    if (!validation.success) {
      setError(validation.error.errors[0].message);
      return;
    }

    setIsSubmitting(true);

    try {
      await createClient(formData);

      toast({
        title: 'Client créé',
        description: `Le client ${formData.prenom} ${formData.nom} a été créé avec succès`,
      });

      // Reset form
      setFormData({
        nom: '',
        prenom: '',
        numeroIdentite: '',
        dateNaissance: '',
        email: '',
        adressePostale: '',
      });
    } catch (err: any) {
      if (err.response?.status === 409 || err.response?.data?.message?.includes('existe')) {
        setError('Un client avec cet email ou numéro d\'identité existe déjà');
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Erreur lors de la création du client. Veuillez réessayer.');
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
          <h1 className="font-heading text-3xl font-bold text-foreground">Créer un Client</h1>
          <p className="mt-2 text-muted-foreground">Enregistrer un nouveau client dans le système</p>
        </div>

        <div className="card-bank max-w-2xl p-8">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
            <Users className="h-7 w-7 text-primary" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-4 text-sm text-destructive animate-scale-in">
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="nom">Nom</Label>
                <Input
                  id="nom"
                  name="nom"
                  placeholder="Smith"
                  value={formData.nom}
                  onChange={handleChange}
                  className="input-bank h-12"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="prenom">Prénom</Label>
                <Input
                  id="prenom"
                  name="prenom"
                  placeholder="Alice"
                  value={formData.prenom}
                  onChange={handleChange}
                  className="input-bank h-12"
                  required
                />
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="numeroIdentite">Numéro d'identité</Label>
                <Input
                  id="numeroIdentite"
                  name="numeroIdentite"
                  placeholder="ID999888"
                  value={formData.numeroIdentite}
                  onChange={handleChange}
                  className="input-bank h-12"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateNaissance">Date de naissance</Label>
                <Input
                  id="dateNaissance"
                  name="dateNaissance"
                  type="date"
                  value={formData.dateNaissance}
                  onChange={handleChange}
                  className="input-bank h-12"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="alice@ebank.com"
                value={formData.email}
                onChange={handleChange}
                className="input-bank h-12"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="adressePostale">Adresse postale</Label>
              <Input
                id="adressePostale"
                name="adressePostale"
                placeholder="Rabat, Maroc"
                value={formData.adressePostale}
                onChange={handleChange}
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
                'Créer le Client'
              )}
            </Button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CreateClientPage;
