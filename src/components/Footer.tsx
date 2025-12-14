import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">À propos</h3>
            <p className="text-gray-300">
              E-Shop est votre boutique en ligne de confiance pour des produits de qualité.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Service client</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Contactez-nous</li>
              <li>Livraison</li>
              <li>Retours</li>
              <li>FAQ</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Informations</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Mentions légales</li>
              <li>Confidentialité</li>
              <li>Conditions générales</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 E-Shop. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
