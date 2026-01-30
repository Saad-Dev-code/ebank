import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Users, CreditCard, TrendingUp, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const AgentDashboard: React.FC = () => {
  const { user } = useAuth();

  const actions = [
    {
      icon: Users,
      label: 'Créer un Client',
      description: 'Enregistrer un nouveau client dans le système',
      to: '/agent/clients',
      color: 'bg-primary/10 text-primary',
    },
    {
      icon: CreditCard,
      label: 'Créer un Compte',
      description: 'Ouvrir un nouveau compte bancaire',
      to: '/agent/accounts',
      color: 'bg-success/10 text-success',
    },
  ];

  return (
    <DashboardLayout>
      <div className="animate-fade-in space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">
            Bonjour, Agent 👋
          </h1>
          <p className="mt-2 text-muted-foreground">
            Bienvenue sur votre espace de travail E-Bank
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-6 md:grid-cols-2">
          {actions.map((action, index) => (
            <Link
              key={action.label}
              to={action.to}
              className="card-bank group p-6 transition-all duration-300 hover:shadow-lg animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={cn('mb-4 flex h-14 w-14 items-center justify-center rounded-xl transition-transform group-hover:scale-110', action.color)}>
                <action.icon className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground">{action.label}</h3>
              <p className="mt-2 text-muted-foreground">{action.description}</p>
            </Link>
          ))}
        </div>

        {/* Info Card */}
        <div className="card-bank p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/20">
              <ClipboardList className="h-6 w-6 text-secondary-foreground" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Guide des opérations
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>• <strong>Créer un Client :</strong> Enregistrez les informations personnelles du client (nom, prénom, numéro d'identité, date de naissance, email, adresse)</li>
                <li>• <strong>Créer un Compte :</strong> Associez un RIB à un client existant via son numéro d'identité</li>
                <li>• <strong>Statut initial :</strong> Les nouveaux comptes sont créés avec un solde de 0 MAD et statut ACTIF</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AgentDashboard;
