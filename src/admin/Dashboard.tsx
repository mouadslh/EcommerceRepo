import React from 'react';
import { useProducts } from '../context/ProductContext';
import { Package, ShoppingCart, Users, TrendingUp } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { state } = useProducts();

  const totalProducts = state.products.length;
  const totalOrders = state.orders.length;
  const pendingOrders = state.orders.filter(order => order.status === 'pending').length;
  const deliveryOrders = state.orders.filter(order => order.status === 'delivery').length;
  const completedOrders = state.orders.filter(order => order.status === 'completed').length;
  
  const totalRevenue = state.orders
    .filter(order => order.status === 'completed')
    .reduce((sum, order) => sum + order.total, 0);

  const stats = [
    { name: 'Total Produits', value: totalProducts, icon: Package, color: 'bg-blue-500' },
    { name: 'Total Commandes', value: totalOrders, icon: ShoppingCart, color: 'bg-green-500' },
    { name: 'Commandes en attente', value: pendingOrders, icon: Users, color: 'bg-yellow-500' },
    { name: 'En livraison', value: deliveryOrders, icon: TrendingUp, color: 'bg-purple-500' },
  ];

  const recentOrders = state.orders.slice(-5).reverse();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Tableau de bord</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className={`${stat.color} rounded-full p-3 mr-4`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Revenus totaux</h2>
          <div className="text-3xl font-bold text-green-600">
            {totalRevenue.toFixed(2)} €
          </div>
          <p className="text-gray-600 mt-2">
            Basé sur {completedOrders} commande{completedOrders > 1 ? 's' : ''} complétée{completedOrders > 1 ? 's' : ''}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Commandes récentes</h2>
          {recentOrders.length === 0 ? (
            <p className="text-gray-500">Aucune commande récente</p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-gray-600">{order.customerInfo.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{order.total.toFixed(2)} €</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'delivery' ? 'bg-purple-100 text-purple-800' :
                      order.status === 'completed' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {order.status === 'pending' ? 'En attente' :
                       order.status === 'confirmed' ? 'Confirmée' :
                       order.status === 'delivery' ? 'En livraison' :
                       order.status === 'completed' ? 'Terminée' :
                       'Annulée'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
