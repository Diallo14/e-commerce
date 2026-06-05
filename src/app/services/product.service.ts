import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly productsList = signal<Product[]>([
    {
      id: 1,
      name: 'Aura Solar Home',
      description: 'Kit d\'énergie solaire complet avec panneau 50W, batterie lithium et 4 ampoules LED haute luminosité.',
      details: [
        'Panneau solaire monocristallin 50W à haut rendement',
        'Batterie LiFePO4 de 12.8V 18Ah intégrée avec ports USB',
        '4 ampoules LED de 3W avec câbles de 5m et interrupteurs individuels',
        'Câble de recharge universel multi-embouts pour téléphones inclus',
        'Garantie 2 ans AURA Guinée'
      ],
      price: 2500000,
      category: 'Énergie',
      rating: 4.9,
      reviewsCount: 142,
      stock: 12,
      featured: true,
      image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="gSolar" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23f59e0b"/><stop offset="100%" stop-color="%2310b981"/></linearGradient><filter id="glow"><feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="%23f59e0b" flood-opacity="0.35"/></filter></defs><rect width="400" height="300" fill="transparent"/><path d="M120 180 L280 180 L250 80 L150 80 Z" fill="url(%23gSolar)" filter="url(%23glow)"/><line x1="200" y1="80" x2="200" y2="180" stroke="hsl(222,20%,15%)" stroke-width="3"/><line x1="135" y1="130" x2="265" y2="130" stroke="hsl(222,20%,15%)" stroke-width="3"/><circle cx="200" cy="50" r="15" fill="none" stroke="%23f59e0b" stroke-width="3" stroke-dasharray="6 4" filter="url(%23glow)"/></svg>`
    },
    {
      id: 2,
      name: 'Syli Power Pro',
      description: 'Powerbank ultra-robuste de 30000mAh étanche et antichoc avec panneau solaire de secours.',
      details: [
        'Capacité de 30 000 mAh pour recharger 6 à 8 fois votre smartphone',
        'Panneau solaire d\'appoint intégré pour recharge d\'urgence',
        'Lanterne LED intégrée de 300 lumens avec mode SOS pour les coupures',
        'Double sortie USB charge rapide 2.1A et entrée universelle USB-C',
        'Revêtement siliconé antichoc renforcé contre l\'humidité'
      ],
      price: 450000,
      category: 'Énergie',
      rating: 4.8,
      reviewsCount: 210,
      stock: 35,
      featured: true,
      image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="gPower" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="%23ef4444"/><stop offset="100%" stop-color="%23f59e0b"/></linearGradient><filter id="sh"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="%23ef4444" flood-opacity="0.25"/></filter></defs><rect width="400" height="300" fill="transparent"/><rect x="140" y="60" width="120" height="180" rx="15" fill="url(%23gPower)" filter="url(%23sh)"/><rect x="150" y="80" width="100" height="110" rx="4" fill="hsl(222,20%,15%)"/><circle cx="200" cy="215" r="10" fill="white" opacity="0.3"/><circle cx="200" cy="215" r="4" fill="white"/></svg>`
    },
    {
      id: 3,
      name: 'Lumina Ventilo',
      description: 'Ventilateur rechargeable intelligent avec lanterne LED intégrée et télécommande.',
      details: [
        'Batterie rechargeable intégrée de 12V 4.5Ah offrant 12h d\'autonomie',
        'Lanterne LED intégrée de 24 LED avec intensité réglable',
        'Fonctionnement silencieux idéal pour le sommeil durant les délestages',
        'Télécommande infrarouge et panneau tactile rétroéclairé',
        'Port USB de secours pour charger un téléphone sur le ventilateur'
      ],
      price: 650000,
      category: 'Climatisation',
      rating: 4.7,
      reviewsCount: 95,
      stock: 8,
      featured: true,
      image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="gFan" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%233b82f6"/><stop offset="100%" stop-color="%2310b981"/></linearGradient><filter id="glowF"><feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="%233b82f6" flood-opacity="0.3"/></filter></defs><rect width="400" height="300" fill="transparent"/><path d="M200 130 L200 240 M160 240 L240 240" stroke="hsl(222,20%,30%)" stroke-width="8" stroke-linecap="round"/><circle cx="200" cy="90" r="50" fill="none" stroke="url(%23gFan)" stroke-width="4" filter="url(%23glowF)"/><circle cx="200" cy="90" r="12" fill="url(%23gFan)"/><path d="M200 90 L200 50 M200 90 L165 110 M200 90 L235 110" stroke="url(%23gFan)" stroke-width="8" stroke-linecap="round"/></svg>`
    },
    {
      id: 4,
      name: 'Horizon Wifi Pocket',
      description: 'Routeur Wifi 4G LTE de poche avec batterie rechargeable compatible Orange et MTN.',
      details: [
        'Vitesse de téléchargement ultra-rapide jusqu\'à 150 Mbps',
        'Batterie amovible de 3000mAh offrant jusqu\'à 8h de connexion active',
        'Emplacement carte SIM débloqué d\'origine pour tous les opérateurs',
        'Partage de connexion sécurisé pour 10 appareils en simultané',
        'Affichage intelligent de l\'état de la batterie et de la couverture réseau'
      ],
      price: 350000,
      category: 'Réseaux',
      rating: 4.6,
      reviewsCount: 180,
      stock: 0,
      featured: false,
      image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="gWifi" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ef4444"/><stop offset="50%" stop-color="%23f59e0b"/><stop offset="100%" stop-color="%2310b981"/></linearGradient></defs><rect width="400" height="300" fill="transparent"/><rect x="140" y="90" width="120" height="80" rx="16" fill="url(%23gWifi)"/><rect x="145" y="95" width="110" height="70" rx="12" fill="hsl(222,47%,12%)"/><circle cx="200" cy="130" r="10" fill="none" stroke="url(%23gWifi)" stroke-width="2"/><path d="M190 120 A20 20 0 0 1 210 120" fill="none" stroke="url(%23gWifi)" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      id: 5,
      name: 'Vortex Sound Djembé',
      description: 'Enceinte sans fil Bluetooth portable avec radio FM, antenne rétractable et lecteur USB/SD.',
      details: [
        'Puissance de sortie de 30W avec double radiateur passif pour de superbes basses',
        'Radio FM intégrée avec antenne externe pour capter toutes les radios de Conakry',
        'Multi-entrées : Bluetooth 5.0, Port clé USB, Lecteur Carte Micro SD et Jack 3.5mm',
        'Batterie de 4000mAh offrant 15h de musique non-stop',
        'Bandoulière de transport solide et revêtement extérieur tressé antichoc'
      ],
      price: 500000,
      category: 'Audio',
      rating: 4.8,
      reviewsCount: 114,
      stock: 22,
      featured: false,
      image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="gSnd" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="%23f59e0b"/><stop offset="100%" stop-color="%2310b981"/></linearGradient></defs><rect width="400" height="300" fill="transparent"/><path d="M160 80 C160 80,150 150,160 220 C165 240,235 240,240 220 C250 150,240 80,240 80 Z" fill="url(%23gSnd)"/><circle cx="200" cy="120" r="25" fill="none" stroke="white" stroke-width="3" opacity="0.6"/><circle cx="200" cy="180" r="18" fill="none" stroke="white" stroke-width="3" opacity="0.6"/></svg>`
    },
    {
      id: 6,
      name: 'Syli Connect Fit',
      description: 'Montre connectée étanche édition Syli Nationale avec suivi de santé et bracelet tricolore.',
      details: [
        'Écran tactile AMOLED ultra-lumineux et cadrans personnalisés Guinée',
        'Capteurs santé intégrés : fréquence cardiaque, sommeil, tension artérielle',
        'Autonomie longue durée de 14 jours de fonctionnement continu',
        'Bracelet premium résistant aux couleurs Vert-Jaune-Rouge',
        'Notifications intelligentes et appels mains libres en Bluetooth'
      ],
      price: 800000,
      category: 'Wearables',
      rating: 4.9,
      reviewsCount: 74,
      stock: 6,
      featured: true,
      image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="gWatch" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ef4444"/><stop offset="50%" stop-color="%23f59e0b"/><stop offset="100%" stop-color="%2310b981"/></linearGradient></defs><rect width="400" height="300" fill="transparent"/><rect x="180" y="50" width="40" height="200" rx="6" fill="url(%23gWatch)"/><circle cx="200" cy="150" r="50" fill="url(%23gWatch)"/><circle cx="200" cy="150" r="44" fill="hsl(222,47%,12%)"/><text x="200" y="156" font-family="sans-serif" font-weight="800" font-size="16" fill="white" text-anchor="middle">SYLI</text></svg>`
    },
    {
      id: 7,
      name: 'Marmite Smart Express',
      description: 'Autocuiseur électrique multi-cuisson basse consommation (800W) idéal pour le riz et les sauces guinéennes.',
      details: [
        'Capacité de 6 Litres idéale pour toute la famille',
        'Basse consommation (800W) parfaitement adaptée aux générateurs et panneaux solaires',
        'Cuisson ultra-rapide sous pression réduisant le temps de cuisson de 70%',
        'Cuve intérieure anti-adhésive en aluminium double couche résistante',
        'Maintien au chaud automatique jusqu\'à 12h'
      ],
      price: 900000,
      category: 'Cuisine',
      rating: 4.5,
      reviewsCount: 52,
      stock: 14,
      featured: false,
      image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="gPot" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%239ca3af"/><stop offset="100%" stop-color="%234b5563"/></linearGradient></defs><rect width="400" height="300" fill="transparent"/><rect x="130" y="90" width="140" height="130" rx="20" fill="url(%23gPot)"/><rect x="120" y="80" width="160" height="15" rx="7.5" fill="hsl(222,20%,30%)"/><rect x="180" y="65" width="40" height="15" rx="3" fill="hsl(222,20%,20%)"/><circle cx="170" cy="145" r="8" fill="%23ef4444"/><circle cx="200" cy="145" r="8" fill="%23f59e0b"/><circle cx="230" cy="145" r="8" fill="%2310b981"/></svg>`
    },
    {
      id: 8,
      name: 'Moto Charge Pro',
      description: 'Support de téléphone pour guidon de moto avec housse étanche et chargeur USB intégré.',
      details: [
        'Housse de protection 100% étanche contre les pluies d\'hivernage à Conakry',
        'Port de charge USB 5V 2.1A intégré pour garder son téléphone chargé en course',
        'Fixation métallique robuste pour guidons de moto et tricycles',
        'Plastique tactile transparent permettant d\'utiliser son GPS à travers la housse',
        'Rotation universelle 360° pour un angle de vision optimal'
      ],
      price: 150000,
      category: 'Accessoires',
      rating: 4.4,
      reviewsCount: 89,
      stock: 45,
      featured: false,
      image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="gM" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23f59e0b"/><stop offset="100%" stop-color="%23ef4444"/></linearGradient></defs><rect width="400" height="300" fill="transparent"/><rect x="150" y="80" width="100" height="140" rx="12" fill="url(%23gM)"/><rect x="158" y="88" width="84" height="124" rx="8" fill="hsl(222,47%,12%)"/></svg>`
    },
    {
      id: 9,
      name: 'Rizière Premium 10kg',
      description: 'Riz parfumé de Guinée forestière, cultivé sans pesticides dans la région de Nzérékoré.',
      details: [
        'Riz 100% guinéen cultivé dans les plaines fertiles de Nzérékoré',
        'Grains longs parfumés, idéaux pour le riz au gras et les plats traditionnels',
        'Sans OGM ni pesticides — agriculture naturelle respectueuse',
        'Conditionné sous vide pour une fraîcheur maximale',
        'Livraison disponible dans toute la Guinée'
      ],
      price: 180000,
      category: 'Alimentation',
      rating: 4.7,
      reviewsCount: 203,
      stock: 80,
      featured: true,
      image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="gRice" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fef08a"/><stop offset="100%" stop-color="%2386efac"/></linearGradient></defs><rect width="400" height="300" fill="transparent"/><ellipse cx="200" cy="180" rx="110" ry="70" fill="url(%23gRice)"/><ellipse cx="200" cy="170" rx="100" ry="60" fill="%23fef9c3"/><text x="200" y="185" font-family="sans-serif" font-weight="800" font-size="18" fill="%23166534" text-anchor="middle">RIZ GUINÉE</text><path d="M160 100 Q200 60 240 100" fill="none" stroke="%2316a34a" stroke-width="4" stroke-linecap="round"/><path d="M175 90 Q200 55 225 90" fill="none" stroke="%2316a34a" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    {
      id: 10,
      name: 'Café de Guinée 500g',
      description: 'Café arabica de haute altitude cultivé dans les montagnes du Fouta Djalon, torréfaction artisanale.',
      details: [
        'Arabica 100% guinéen cultivé à 1200m d\'altitude dans le Fouta Djalon',
        'Torréfaction artisanale à Labé — arômes floraux et notes de caramel',
        'Récolte manuelle par des familles de producteurs locaux',
        'Mouture disponible : grains entiers ou moulu',
        'Certifié agriculture durable et commerce équitable local'
      ],
      price: 95000,
      category: 'Alimentation',
      rating: 4.9,
      reviewsCount: 156,
      stock: 50,
      featured: true,
      image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="gCoffee" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23a16207"/><stop offset="100%" stop-color="%2392400e"/></linearGradient></defs><rect width="400" height="300" fill="transparent"/><rect x="150" y="100" width="100" height="130" rx="12" fill="url(%23gCoffee)"/><ellipse cx="200" cy="100" rx="50" ry="15" fill="%23ca8a04"/><path d="M185 60 Q200 40 215 60" fill="none" stroke="%236b7280" stroke-width="3" stroke-linecap="round" opacity="0.6"/><path d="M190 50 Q200 35 210 50" fill="none" stroke="%236b7280" stroke-width="2" stroke-linecap="round" opacity="0.4"/><text x="200" y="175" font-family="sans-serif" font-weight="800" font-size="13" fill="white" text-anchor="middle">CAFÉ GUINÉE</text></svg>`
    },
    {
      id: 11,
      name: 'Boubou Moderne Homme',
      description: 'Boubou homme en bazin riche brodé à la main, style contemporain pour cérémonies et sorties.',
      details: [
        'Tissu bazin riche importé qualité supérieure — brillant et durable',
        'Broderie main réalisée par des artisans de Conakry',
        'Coupe moderne adaptée aux silhouettes contemporaines',
        'Disponible en vert, blanc, bleu royal et rouge bordeaux',
        'Tailles disponibles : S, M, L, XL, XXL'
      ],
      price: 750000,
      category: 'Mode',
      rating: 4.8,
      reviewsCount: 67,
      stock: 15,
      featured: true,
      image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><linearGradient id="gBoubou" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23009460"/><stop offset="100%" stop-color="%23FCD116"/></linearGradient></defs><rect width="400" height="300" fill="transparent"/><path d="M200 60 L260 90 L270 240 L130 240 L140 90 Z" fill="url(%23gBoubou)"/><circle cx="200" cy="55" r="25" fill="%23fde68a"/><path d="M170 100 Q200 120 230 100" fill="none" stroke="%23CE1126" stroke-width="3"/><path d="M160 140 Q200 160 240 140" fill="none" stroke="%23CE1126" stroke-width="2"/><path d="M155 180 Q200 200 245 180" fill="none" stroke="%23CE1126" stroke-width="2"/></svg>`
    },
    {
      id: 12,
      name: 'Pagne Africain 6 yards',
      description: 'Tissu pagne wax 100% coton imprimé motifs africains guinéens, 6 yards pour robe ou tenue complète.',
      details: [
        'Tissu wax 100% coton de qualité supérieure résistant aux lavages',
        'Motifs exclusifs inspirés de l\'art et de la culture guinéenne',
        'Longueur 6 yards (5.5 mètres) — suffisant pour une robe complète',
        'Couleurs vives et durables qui ne déteint pas',
        'Disponible en plusieurs motifs : Syli, Kente, Bogolan guinéen'
      ],
      price: 120000,
      category: 'Mode',
      rating: 4.6,
      reviewsCount: 134,
      stock: 40,
      featured: false,
      image: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><defs><pattern id="kente" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="%23CE1126"/><rect x="0" y="0" width="20" height="20" fill="%23FCD116"/><rect x="20" y="20" width="20" height="20" fill="%23009460"/><rect x="5" y="5" width="10" height="10" fill="%23CE1126"/><rect x="25" y="25" width="10" height="10" fill="%23FCD116"/></pattern></defs><rect width="400" height="300" fill="transparent"/><rect x="60" y="60" width="280" height="180" rx="8" fill="url(%23kente)"/><rect x="60" y="60" width="280" height="180" rx="8" fill="none" stroke="%23FCD116" stroke-width="3"/></svg>`
    }
  ]);

  readonly searchQuery = signal<string>('');
  readonly selectedCategory = signal<string>('All');
  readonly sortBy = signal<string>('featured');

  readonly filteredProducts = computed(() => {
    let list = this.productsList();
    const query = this.searchQuery().toLowerCase().trim();
    const category = this.selectedCategory();
    const sort = this.sortBy();

    if (query) {
      list = list.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    }

    if (category !== 'All') {
      list = list.filter(p => p.category === category);
    }

    list = [...list];
    if (sort === 'priceAsc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === 'priceDesc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else {
      list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return list;
  });

  readonly categories = computed(() => {
    const allCats = this.productsList().map(p => p.category);
    return ['All', ...Array.from(new Set(allCats))];
  });

  getProductById(id: number): Product | undefined {
    return this.productsList().find(p => p.id === id);
  }

  updateStock(id: number, quantityChange: number): boolean {
    let success = false;
    this.productsList.update(list =>
      list.map(p => {
        if (p.id === id) {
          const newStock = p.stock + quantityChange;
          if (newStock >= 0) {
            success = true;
            return { ...p, stock: newStock };
          }
        }
        return p;
      })
    );
    return success;
  }
}
