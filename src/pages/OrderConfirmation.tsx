import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Package, Clock } from 'lucide-react';
import { Order } from '../types';

const OrderConfirmation: React.FC = () => {
  const location = useLocation();
  const order = location.state?.order as Order;

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Commande non trouvée</h2>
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'confirmed':
        return <CheckCircle className="h-5 w-5 text-blue-500" />;
      case 'delivery':
        return <Package className="h-5 w-5 text-purple-500" />;
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'En attente de confirmation';
      case 'confirmed':
        return 'Commande confirmée';
      case 'delivery':
        return 'En cours de livraison';
      case 'completed':
        return 'Livré';
      case 'cancelled':
        return 'Annulé';
      default:
        return status;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
        <div className="flex items-center space-x-3">
          <CheckCircle className="h-12 w-12 text-green-600" />
          <div>
            <h1 className="text-2xl font-bold text-green-900">Commande confirmée!</h1>
            <p className="text-green-700">Votre commande a été enregistrée avec succès</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Détails de la commande</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-600">Numéro de commande</p>
                <p className="font-semibold">{order.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-semibold">{new Date(order.createdAt).toLocaleDateString('fr-FR')}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Statut</p>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(order.status)}
                  <span className="font-semibold">{getStatusText(order.status)}</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total</p>
                <p className="font-semibold text-blue-600">{order.total.toFixed(2)} €</p>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-4">Articles commandés</h3>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.product.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-md">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{item.product.name}</h4>
                    <p className="text-sm text-gray-600">Quantité: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{(item.product.price * item.quantity).toFixed(2)} €</p>
                    <p className="text-sm text-gray-600">{item.product.price.toFixed(2)} € / unité</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Informations de livraison</h2>
            <div className="space-y-2">
              <p><span className="font-medium">Nom:</span> {order.customerInfo.name}</p>
              <p><span className="font-medium">Email:</span> {order.customerInfo.email}</p>
              <p><span className="font-medium">Téléphone:</span> {order.customerInfo.phone}</p>
              <p><span className="font-medium">Adresse:</span> {order.customerInfo.address}</p>
              <p><span className="font-medium">Ville:</span> {order.customerInfo.city}</p>
              <p><span className="font-medium">Code postal:</span> {order.customerInfo.postalCode}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Prochaines étapes</h2>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 rounded-full p-2 mt-1">
                  <Clock className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium">Confirmation</h3>
                  <p className="text-sm text-gray-600">Nous allons traiter votre commande rapidement</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-purple-100 rounded-full p-2 mt-1">
                  <Package className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-medium">Préparation</h3>
                  <p className="text-sm text-gray-600">Vos articles sont préparés pour l'expédition</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 rounded-full p-2 mt-1">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium">Livraison</h3>
                  <p className="text-sm text-gray-600">Livraison sous 24-48h, paiement à la réception</p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
              <h3 className="font-medium text-yellow-900 mb-2">Important</h3>
              <p className="text-sm text-yellow-800">
                Le paiement s'effectuera à la livraison. Préparez le montant exact ou prévoyez un moyen de paiement électronique.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <Link
                to="/"
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 block text-center"
              >
                Continuer vos achats
              </Link>
              
              <Link
                to="/products"
                className="w-full bg-gray-200 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-300 transition-colors duration-200 block text-center"
              >
                Voir d'autres produits
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
