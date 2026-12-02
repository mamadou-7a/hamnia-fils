/**
 * HAMNIA & FILS — Interactive UX & Multilingual Script (FR / EN / ES)
 * - 3-Language Switcher (French default, English, Spanish)
 * - Day / Night Theme Switcher (Day default)
 * - Scroll-spy active navigation, back-to-top & scroll reveal animations
 * - Animated Hero statistics counters
 * - Interactive Brand Showroom Spotlight
 * - Photo gallery lightbox
 * - Interactive Scrollable Google Map (Plan + Satellite) with GPS-locked logo pin
 * - Direct WhatsApp inquiry handler
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 0. Multilingual Engine (FR / EN / ES)
  // =========================================================================
  const i18n = {
    fr: {
      pageTitle: 'HAMNIA & FILS — Distribution Agro-Alimentaire au Mali',
      aboutPageTitle: 'À propos de nous — HAMNIA & FILS',
      'brand.since': 'Depuis 1996',
      'nav.home': 'Accueil',
      'nav.about': 'À propos de nous',
      'nav.products': 'Produits',
      'nav.gallery': 'Galerie',
      'nav.contact': 'Contact',
      'hero.badge': 'Distribution Agro-Alimentaire au Mali',
      'hero.title': 'L’excellence alimentaire au cœur des foyers depuis <span class="text-gradient">1996</span>.',
      'hero.lead': 'Importation, distribution en gros et commercialisation de produits de première nécessité à Bamako et partout au Mali. Un engagement durable pour la qualité, la nutrition et la traçabilité.',
      'hero.ctaProducts': 'Explorer nos produits',
      'hero.ctaLocation': 'Titibougou, Bamako',
      'hero.stat1': 'Années d’expertise',
      'hero.stat2': 'Gammes phares',
      'hero.stat3': 'Qualité certifiée',
      'hero.floatTopTitle': 'Grossiste Référence',
      'hero.floatBottomTitle': 'Chaîne d’Approvisionnement Fiable',
      'hero.floatBottomSub': 'Partenaires internationaux certifiés',
      'brands.label': 'NOS MARQUES DISTRIBUÉES',
      'brands.paps': '<span class="chip-dot"></span>Jus Naturels <strong>Pap\'s</strong>',
      'brands.nutrilac': '<span class="chip-dot"></span>Céréales <strong>Nutrilac</strong>',
      'brands.mulik': '<span class="chip-dot"></span>Boissons Lactées <strong>Mulik</strong>',
      'brands.doubleseven': '<span class="chip-dot"></span>Energy Drink <strong>Double Seven</strong>',
      'brands.promess': '<span class="chip-dot"></span>Lait UHT <strong>Promess</strong>',
      'about.expBadge': 'Année de création à Bamako',
      'about.tag': 'À PROPOS DE NOUS • HISTOIRE & VISION',
      'about.title': 'D’EHN à HAMNIA & FILS : Trois décennies de confiance',
      'about.p1': 'La société <strong>HAMNIA &amp; FILS</strong> est spécialisée dans la distribution et la commercialisation de produits agro-alimentaires au Mali.',
      'about.p2': 'Créée en <strong>1996</strong> par le père fondateur <strong>M. Hamadoun NIANGADO</strong> sous l’appellation <em>EHN (Établissement HAMADOUN NIANGADO)</em>, elle évolue en <strong>2018</strong> sous le nom de <strong>HAMNIA &amp; FILS</strong>, présidée par le fils du Feu Hamadoun NIANGADO, <strong>M. Youssouf NIANGADO</strong>. Notre mission : mettre à la disposition des consommateurs des produits de première nécessité irréprochables.',
      'about.p3': 'Notre société s’approvisionne auprès de producteurs et de fournisseurs fiables à travers le monde, en veillant à la traçabilité et à la qualité des produits importés, tout en respectant les normes éthiques et environnementales.',
      'about.t1Title': 'Fondation de l\'EHN',
      'about.t1Desc': 'Création de l’Établissement Hamadoun Niangado et lancement du réseau de distribution alimentaire à Bamako.',
      'about.t2Desc': 'Présidence de Youssouf Niangado, expansion des partenariats internationaux et modernisation logistique à Titibougou.',
      'about.teaserDesc': 'Fondée en <strong>1996</strong> par M. Hamadoun NIANGADO (EHN) et présidée depuis 2018 par <strong>M. Youssouf NIANGADO</strong>, HAMNIA &amp; FILS distribue des produits agro-alimentaires de première nécessité certifiés à travers tout le Mali.',
      'about.teaserBtn': 'Découvrir notre histoire & la direction',
      'aboutPage.heroBadge': 'HAMNIA & FILS • Depuis 1996 au Mali',
      'aboutPage.heroTitle': 'Une vision familiale devenue <span class="text-gradient">référence nationale</span>.',
      'aboutPage.heroLead': 'Découvrez notre héritage, la direction générale portée par M. Youssouf NIANGADO et nos engagements quotidiens au service des familles et distributeurs maliens.',
      'aboutPage.ctaTitle': 'Prêt à collaborer avec HAMNIA & FILS ?',
      'aboutPage.ctaSub': 'Explorez nos 5 gammes phares ou prenez contact avec notre équipe commerciale à Titibougou.',
      'aboutPage.ctaContact': 'Nous contacter',
      'ceo.tag': 'DIRECTION GÉNÉRALE',
      'ceo.role': 'Président-Directeur Général (PDG)',
      'ceo.roleShort': 'PDG • HAMNIA & FILS',
      'ceo.heading': 'Le Mot du PDG',
      'ceo.quote': '« Poursuivre l’œuvre bâtie par notre père fondateur en 1996, c’est garantir chaque jour aux familles maliennes et à nos partenaires distributeurs des produits agro-alimentaires sûrs, accessibles et d’une qualité irréprochable. »',
      'ceo.bio1': 'Président-Directeur Général de <strong>HAMNIA &amp; FILS</strong> depuis 2018, <strong>M. Youssouf NIANGADO</strong> perpétue avec détermination l’héritage entrepreneurial initié par le Feu <strong>M. Hamadoun NIANGADO</strong> (fondateur de l’EHN en 1996).',
      'ceo.bio2': 'Sous son impulsion, l’entreprise a renforcé ses partenariats stratégiques avec des producteurs internationaux de premier plan, modernisé sa plateforme logistique de Titibougou à Bamako et consolidé la présence nationale de ses marques phares.',
      'ceo.m1': 'Fondation familiale (EHN)',
      'ceo.m2': 'Nouvelle ère HAMNIA & FILS',
      'ceo.m3': 'Plateforme de Titibougou',
      'pillars.p1Title': 'Traçabilité & Qualité',
      'pillars.p1Desc': 'Sélection rigoureuse et contrôle continu de nos importations alimentaires.',
      'pillars.p2Title': 'Sourcing International',
      'pillars.p2Desc': 'Partenariats durables avec des producteurs mondiaux certifiés et éthiques.',
      'pillars.p3Title': 'Disponibilité en Gros',
      'pillars.p3Desc': 'Stocks permanents dans nos entrepôts de Titibougou pour servir tout le Mali.',
      'products.tag': 'SHOWROOM & CATALOGUE',
      'products.title': 'L’Univers de Nos Marques',
      'products.subtitle': 'Sélectionnez une marque ci-dessous pour explorer ses caractéristiques ou parcourez nos 5 gammes phares distribuées en gros à travers tout le Mali.',
      'products.stock': 'Stock Permanent à Titibougou',
      'products.orderBtn': 'Commander cette gamme',
      'products.wholesaleBtn': 'Tarifs Grossistes : +223 20 24 12 60',
      'dock.paps': 'Jus Pap\'s',
      'dock.promess': 'Lait Promess',
      'mini.papsCat': 'Boissons & Jus',
      'mini.papsTitle': 'Jus Naturels Pap\'s',
      'mini.nutrilacCat': 'Céréales & Nutrition',
      'mini.nutrilacTitle': 'Nutrilac Blé & Lait',
      'mini.mulikCat': 'Boissons Lactées',
      'mini.d7Cat': 'Energy Drink',
      'mini.promessCat': 'Produits Laitiers',
      'mini.promessTitle': 'Lait Promess UHT',
      'gallery.tag': 'GALERIE VISUELLE',
      'gallery.title': 'Nos Produits en Images',
      'gallery.subtitle': 'Cliquez sur une photo pour l\'afficher en plein écran.',
      'gallery.zoom': 'Agrandir',
      'contact.tag': 'CONTACT & LOCALISATION',
      'contact.title': 'Nous Rencontrer à Titibougou',
      'contact.subtitle': 'Contactez notre service commercial ou rendez-vous directement à notre siège social à Bamako.',
      'contact.hqLabel': 'Siège & Entrepôts',
      'contact.hqSub': 'Derrière l’usine des Nattes',
      'contact.phoneLabel': 'Téléphones Directs',
      'contact.hoursLabel': 'Horaires d’Ouverture',
      'contact.hoursMain': 'Lun – Ven : 08h00 – 17h00',
      'contact.hoursSub': 'Samedi : 08h00 – 14h00 • Dimanche : Fermé',
      'form.badge': 'DEMANDE RAPIDE & DEVIS',
      'form.title': 'Écrivez à notre équipe',
      'form.subtitle': 'Commandes en gros, tarifs distributeurs ou renseignements.',
      'form.nameLabel': 'Nom / Société',
      'form.namePlaceholder': 'Ex: Supermarché Bamako',
      'form.phoneLabel': 'Téléphone',
      'form.phonePlaceholder': 'Ex: +223 20 24 12 60',
      'form.productLabel': 'Gamme souhaitée',
      'form.optAll': 'Catalogue complet / Devenir distributeur',
      'form.optPaps': 'Jus naturels Pap\'s',
      'form.optNutrilac': 'Céréales Nutrilac',
      'form.optPromess': 'Lait Promess Entier / Écrémé',
      'form.msgLabel': 'Message ou quantités',
      'form.msgPlaceholder': 'Précisez votre besoin ou vos quantités...',
      'form.submit': 'Envoyer la demande',
      'map.plan': 'Plan',
      'map.satellite': 'Satellite',
      'map.openGmaps': 'Ouvrir dans Google Maps ↗',
      'footer.desc': 'Société spécialisée dans la distribution et la commercialisation en gros de produits agro-alimentaires au Mali. Fondée en 1996 par M. Hamadoun Niangado et présidée par M. Youssouf Niangado.',
      'footer.navTitle': 'Navigation',
      'footer.about': 'À propos de nous',
      'footer.products': 'Nos Produits',
      'footer.gallery': 'Galerie Photos',
      'footer.contact': 'Contact & Carte',
      'footer.brandsTitle': 'Gammes Distribuées',
      'footer.b1': 'Jus naturels Pap\'s',
      'footer.b2': 'Céréales Nutrilac',
      'footer.b5': 'Lait Promess UHT',
      'footer.contactTitle': 'Contact Direct',
      'footer.address': '<strong>Adresse :</strong> TITIBOUGOU - BP 1972 BAMAKO (Derrière l’usine des Nattes)',
      'footer.tel': '<strong>Tél. :</strong> <a href="tel:+22320241260">+223 20 24 12 60</a>',
      'footer.hours': '<strong>Horaires :</strong> Lun - Ven (08h-17h) • Sam (08h-14h)',
      'footer.copyright': '&copy; 2026 <strong>HAMNIA &amp; FILS</strong>. Tous droits réservés.',
      'footer.country': 'Titibougou — BP 1972 Bamako, République du Mali.',
      'footer.credit': 'Créé par <a href="https://bhynexa.com" target="_blank" rel="noopener noreferrer"><strong>BHYNEXA TECHNOLOGIES</strong></a>',
      'fab.label': 'Service Commercial',
      waGreeting: 'Bonjour HAMNIA & FILS, je souhaite avoir des renseignements.',
      waFormTpl: (n, p, pr, m) => `Bonjour HAMNIA & FILS,\n\n*Nom / Société :* ${n}\n*Téléphone :* ${p}\n*Gamme :* ${pr}\n*Message :* ${m}`
    },

    en: {
      pageTitle: 'HAMNIA & FILS — Agri-Food Distribution in Mali',
      aboutPageTitle: 'About Us — HAMNIA & FILS',
      'brand.since': 'Since 1996',
      'nav.home': 'Home',
      'nav.about': 'About Us',
      'nav.products': 'Products',
      'nav.gallery': 'Gallery',
      'nav.contact': 'Contact',
      'hero.badge': 'Agri-Food Distribution in Mali',
      'hero.title': 'Food excellence at the heart of Malian homes since <span class="text-gradient">1996</span>.',
      'hero.lead': 'Import, wholesale distribution, and marketing of essential food products in Bamako and across Mali. A lasting commitment to quality, nutrition, and full traceability.',
      'hero.ctaProducts': 'Explore our products',
      'hero.ctaLocation': 'Titibougou, Bamako',
      'hero.stat1': 'Years of expertise',
      'hero.stat2': 'Flagship ranges',
      'hero.stat3': 'Certified quality',
      'hero.floatTopTitle': 'Leading Wholesaler',
      'hero.floatBottomTitle': 'Reliable Supply Chain',
      'hero.floatBottomSub': 'Certified international partners',
      'brands.label': 'OUR DISTRIBUTED BRANDS',
      'brands.paps': '<span class="chip-dot"></span>Natural Juices <strong>Pap\'s</strong>',
      'brands.nutrilac': '<span class="chip-dot"></span>Cereals <strong>Nutrilac</strong>',
      'brands.mulik': '<span class="chip-dot"></span>Dairy Drinks <strong>Mulik</strong>',
      'brands.doubleseven': '<span class="chip-dot"></span>Energy Drink <strong>Double Seven</strong>',
      'brands.promess': '<span class="chip-dot"></span>UHT Milk <strong>Promess</strong>',
      'about.expBadge': 'Year founded in Bamako',
      'about.tag': 'ABOUT US • HISTORY & VISION',
      'about.title': 'From EHN to HAMNIA & FILS: Three decades of trust',
      'about.p1': '<strong>HAMNIA &amp; FILS</strong> is a leading company specializing in the distribution and marketing of agri-food products across Mali.',
      'about.p2': 'Founded in <strong>1996</strong> by <strong>Mr. Hamadoun NIANGADO</strong> under the name <em>EHN (Établissement HAMADOUN NIANGADO)</em>, the company evolved in <strong>2018</strong> into <strong>HAMNIA &amp; FILS</strong>, chaired by his son <strong>Mr. Youssouf NIANGADO</strong>. Our mission is clear: providing consumers with high-quality essential everyday products.',
      'about.p3': 'Our company sources from trusted producers and suppliers worldwide, ensuring strict traceability and quality for every imported product while upholding ethical and environmental standards.',
      'about.t1Title': 'Founding of EHN',
      'about.t1Desc': 'Creation of Établissement Hamadoun Niangado and launch of our food distribution network in Bamako.',
      'about.t2Desc': 'Chaired by Youssouf Niangado, expanding international partnerships and modernizing logistics in Titibougou.',
      'about.teaserDesc': 'Founded in <strong>1996</strong> by Mr. Hamadoun NIANGADO (EHN) and chaired since 2018 by <strong>Mr. Youssouf NIANGADO</strong>, HAMNIA &amp; FILS distributes certified essential agri-food products across Mali.',
      'about.teaserBtn': 'Discover our history & leadership',
      'aboutPage.heroBadge': 'HAMNIA & FILS • Since 1996 in Mali',
      'aboutPage.heroTitle': 'A family vision turned into a <span class="text-gradient">national benchmark</span>.',
      'aboutPage.heroLead': 'Discover our heritage, the executive leadership of Mr. Youssouf NIANGADO, and our daily commitments serving Malian families and wholesale partners.',
      'aboutPage.ctaTitle': 'Ready to partner with HAMNIA & FILS?',
      'aboutPage.ctaSub': 'Explore our 5 flagship ranges or get in touch with our sales team in Titibougou.',
      'aboutPage.ctaContact': 'Contact us',
      'ceo.tag': 'EXECUTIVE LEADERSHIP',
      'ceo.role': 'Chief Executive Officer (CEO)',
      'ceo.roleShort': 'CEO • HAMNIA & FILS',
      'ceo.heading': 'Message from the CEO',
      'ceo.quote': '“Continuing the legacy built by our founding father in 1996 means guaranteeing Malian families and our distribution partners safe, accessible agri-food products of uncompromising quality every single day.”',
      'ceo.bio1': 'Chief Executive Officer of <strong>HAMNIA &amp; FILS</strong> since 2018, <strong>Mr. Youssouf NIANGADO</strong> proudly carries forward the entrepreneurial heritage initiated by the late <strong>Mr. Hamadoun NIANGADO</strong> (founder of EHN in 1996).',
      'ceo.bio2': 'Under his leadership, the company has strengthened strategic alliances with leading international manufacturers, modernized its Titibougou logistics hub in Bamako, and expanded the nationwide presence of its flagship brands.',
      'ceo.m1': 'Family foundation (EHN)',
      'ceo.m2': 'New HAMNIA & FILS era',
      'ceo.m3': 'Titibougou logistics hub',
      'pillars.p1Title': 'Traceability & Quality',
      'pillars.p1Desc': 'Strict selection and continuous quality control across all imported food lines.',
      'pillars.p2Title': 'International Sourcing',
      'pillars.p2Desc': 'Long-term partnerships with certified, ethical global food manufacturers.',
      'pillars.p3Title': 'Wholesale Availability',
      'pillars.p3Desc': 'Permanent stock at our Titibougou warehouses serving Bamako and all of Mali.',
      'products.tag': 'SHOWROOM & CATALOG',
      'products.title': 'The World of Our Brands',
      'products.subtitle': 'Select a brand below to explore its highlights or browse our 5 flagship ranges distributed wholesale across Mali.',
      'products.stock': 'Permanent Stock in Titibougou',
      'products.orderBtn': 'Order this range',
      'products.wholesaleBtn': 'Wholesale Rates: +223 20 24 12 60',
      'dock.paps': 'Pap\'s Juices',
      'dock.promess': 'Promess Milk',
      'mini.papsCat': 'Juices & Drinks',
      'mini.papsTitle': 'Pap\'s Natural Juices',
      'mini.nutrilacCat': 'Cereals & Nutrition',
      'mini.nutrilacTitle': 'Nutrilac Wheat & Milk',
      'mini.mulikCat': 'Dairy Drinks',
      'mini.d7Cat': 'Energy Drink',
      'mini.promessCat': 'Dairy Products',
      'mini.promessTitle': 'Promess UHT Milk',
      'gallery.tag': 'VISUAL GALLERY',
      'gallery.title': 'Our Products in Pictures',
      'gallery.subtitle': 'Click any photo to view it in full screen.',
      'gallery.zoom': 'Enlarge',
      'contact.tag': 'CONTACT & LOCATION',
      'contact.title': 'Meet Us in Titibougou',
      'contact.subtitle': 'Reach out to our sales team or visit our headquarters directly in Bamako.',
      'contact.hqLabel': 'Headquarters & Warehouses',
      'contact.hqSub': 'Behind Usine des Nattes',
      'contact.phoneLabel': 'Direct Phones',
      'contact.hoursLabel': 'Opening Hours',
      'contact.hoursMain': 'Mon – Fri: 08:00 AM – 05:00 PM',
      'contact.hoursSub': 'Saturday: 08:00 AM – 02:00 PM • Sunday: Closed',
      'form.badge': 'QUICK INQUIRY & QUOTE',
      'form.title': 'Message our team',
      'form.subtitle': 'Wholesale orders, distributor pricing, or general inquiries.',
      'form.nameLabel': 'Name / Company',
      'form.namePlaceholder': 'e.g. Bamako Supermarket',
      'form.phoneLabel': 'Phone',
      'form.phonePlaceholder': 'e.g. +223 20 24 12 60',
      'form.productLabel': 'Product range',
      'form.optAll': 'Full catalog / Become a distributor',
      'form.optPaps': 'Pap\'s Natural Juices',
      'form.optNutrilac': 'Nutrilac Cereals',
      'form.optPromess': 'Promess Whole / Skimmed Milk',
      'form.msgLabel': 'Message or quantities',
      'form.msgPlaceholder': 'Tell us about your order or quantities...',
      'form.submit': 'Send inquiry',
      'map.plan': 'Map',
      'map.satellite': 'Satellite',
      'map.openGmaps': 'Open in Google Maps ↗',
      'footer.desc': 'Company specialized in wholesale distribution and marketing of agri-food products in Mali. Founded in 1996 by Mr. Hamadoun Niangado and chaired by Mr. Youssouf Niangado.',
      'footer.navTitle': 'Navigation',
      'footer.about': 'About Us',
      'footer.products': 'Our Products',
      'footer.gallery': 'Photo Gallery',
      'footer.contact': 'Contact & Map',
      'footer.brandsTitle': 'Distributed Brands',
      'footer.b1': 'Pap\'s Natural Juices',
      'footer.b2': 'Nutrilac Cereals',
      'footer.b5': 'Promess UHT Milk',
      'footer.contactTitle': 'Direct Contact',
      'footer.address': '<strong>Address:</strong> TITIBOUGOU - BP 1972 BAMAKO (Behind Usine des Nattes)',
      'footer.tel': '<strong>Phone:</strong> <a href="tel:+22320241260">+223 20 24 12 60</a>',
      'footer.hours': '<strong>Hours:</strong> Mon - Fri (08:00-17:00) • Sat (08:00-14:00)',
      'footer.copyright': '&copy; 2026 <strong>HAMNIA &amp; FILS</strong>. All rights reserved.',
      'footer.country': 'Titibougou — BP 1972 Bamako, Republic of Mali.',
      'footer.credit': 'Created by <a href="https://bhynexa.com" target="_blank" rel="noopener noreferrer"><strong>BHYNEXA TECHNOLOGIES</strong></a>',
      'fab.label': 'Sales Team',
      waGreeting: 'Hello HAMNIA & FILS, I would like to request information.',
      waFormTpl: (n, p, pr, m) => `Hello HAMNIA & FILS,\n\n*Name / Company:* ${n}\n*Phone:* ${p}\n*Range:* ${pr}\n*Message:* ${m}`
    },

    es: {
      pageTitle: 'HAMNIA & FILS — Distribución Agroalimentaria en Malí',
      aboutPageTitle: 'Sobre nosotros — HAMNIA & FILS',
      'brand.since': 'Desde 1996',
      'nav.home': 'Inicio',
      'nav.about': 'Sobre nosotros',
      'nav.products': 'Productos',
      'nav.gallery': 'Galería',
      'nav.contact': 'Contacto',
      'hero.badge': 'Distribución Agroalimentaria en Malí',
      'hero.title': 'La excelencia alimentaria en el corazón de los hogares desde <span class="text-gradient">1996</span>.',
      'hero.lead': 'Importación, distribución al por mayor y comercialización de productos de primera necesidad en Bamako y en todo Malí. Un compromiso duradero con la calidad, la nutrición y la trazabilidad.',
      'hero.ctaProducts': 'Explorar productos',
      'hero.ctaLocation': 'Titibougou, Bamako',
      'hero.stat1': 'Años de experiencia',
      'hero.stat2': 'Gamas principales',
      'hero.stat3': 'Calidad certificada',
      'hero.floatTopTitle': 'Mayorista de Referencia',
      'hero.floatBottomTitle': 'Cadena de Suministro Fiable',
      'hero.floatBottomSub': 'Socios internacionales certificados',
      'brands.label': 'NUESTRAS MARCAS DISTRIBUIDAS',
      'brands.paps': '<span class="chip-dot"></span>Zumos Naturales <strong>Pap\'s</strong>',
      'brands.nutrilac': '<span class="chip-dot"></span>Cereales <strong>Nutrilac</strong>',
      'brands.mulik': '<span class="chip-dot"></span>Bebidas Lácteas <strong>Mulik</strong>',
      'brands.doubleseven': '<span class="chip-dot"></span>Bebida Energética <strong>Double Seven</strong>',
      'brands.promess': '<span class="chip-dot"></span>Leche UHT <strong>Promess</strong>',
      'about.expBadge': 'Año de fundación en Bamako',
      'about.tag': 'SOBRE NOSOTROS • HISTORIA Y VISIÓN',
      'about.title': 'De EHN a HAMNIA & FILS: Tres décadas de confianza',
      'about.p1': 'La empresa <strong>HAMNIA &amp; FILS</strong> está especializada en la distribución y comercialización de productos agroalimentarios en Malí.',
      'about.p2': 'Fundada en <strong>1996</strong> por <strong>Sr. Hamadoun NIANGADO</strong> bajo el nombre <em>EHN (Établissement HAMADOUN NIANGADO)</em>, evolucionó en <strong>2018</strong> a <strong>HAMNIA &amp; FILS</strong>, presidida por su hijo <strong>Sr. Youssouf NIANGADO</strong>. Nuestra misión es ofrecer a los consumidores productos de primera necesidad de calidad impecable.',
      'about.p3': 'Nos abastecemos de productores y proveedores fiables en todo el mundo, garantizando la trazabilidad y la calidad de cada producto importado, respetando las normas éticas y medioambientales.',
      'about.t1Title': 'Fundación de EHN',
      'about.t1Desc': 'Creación del Établissement Hamadoun Niangado y lanzamiento de la red de distribución alimentaria en Bamako.',
      'about.t2Desc': 'Presidencia de Youssouf Niangado, expansión de alianzas internacionales y modernización logística en Titibougou.',
      'about.teaserDesc': 'Fundada en <strong>1996</strong> por el Sr. Hamadoun NIANGADO (EHN) y presidida desde 2018 por el <strong>Sr. Youssouf NIANGADO</strong>, HAMNIA &amp; FILS distribuye productos agroalimentarios esenciales certificados en todo Malí.',
      'about.teaserBtn': 'Descubrir nuestra historia y dirección',
      'aboutPage.heroBadge': 'HAMNIA & FILS • Desde 1996 en Malí',
      'aboutPage.heroTitle': 'Una visión familiar convertida en <span class="text-gradient">referente nacional</span>.',
      'aboutPage.heroLead': 'Descubra nuestro legado, la dirección general liderada por el Sr. Youssouf NIANGADO y nuestro compromiso diario con las familias y distribuidores de Malí.',
      'aboutPage.ctaTitle': '¿Listo para colaborar con HAMNIA & FILS?',
      'aboutPage.ctaSub': 'Explore nuestras 5 gamas estrella o póngase en contacto con nuestro equipo comercial en Titibougou.',
      'aboutPage.ctaContact': 'Contáctenos',
      'ceo.tag': 'DIRECCIÓN GENERAL',
      'ceo.role': 'Presidente y Director General (CEO)',
      'ceo.roleShort': 'CEO • HAMNIA & FILS',
      'ceo.heading': 'Mensaje del Director General',
      'ceo.quote': '« Continuar la obra construida por nuestro padre fundador en 1996 significa garantizar cada día a las familias malienses y a nuestros distribuidores productos agroalimentarios seguros, accesibles y de calidad impecable. »',
      'ceo.bio1': 'Presidente y Director General de <strong>HAMNIA &amp; FILS</strong> desde 2018, el <strong>Sr. Youssouf NIANGADO</strong> perpetúa con determinación el legado empresarial iniciado por el difunto <strong>Sr. Hamadoun NIANGADO</strong> (fundador de EHN en 1996).',
      'ceo.bio2': 'Bajo su dirección, la empresa ha fortalecido sus alianzas estratégicas con productores internacionales líderes, ha modernizado su plataforma logística en Titibougou (Bamako) y ha consolidado sus marcas en todo el país.',
      'ceo.m1': 'Fundación familiar (EHN)',
      'ceo.m2': 'Nueva era HAMNIA & FILS',
      'ceo.m3': 'Plataforma de Titibougou',
      'pillars.p1Title': 'Trazabilidad y Calidad',
      'pillars.p1Desc': 'Selección rigurosa y control continuo de todas nuestras importaciones alimentarias.',
      'pillars.p2Title': 'Abastecimiento Global',
      'pillars.p2Desc': 'Relaciones sólidas con fabricantes internacionales certificados y éticos.',
      'pillars.p3Title': 'Stock al por Mayor',
      'pillars.p3Desc': 'Inventario permanente en nuestros almacenes de Titibougou para abastecer a todo Malí.',
      'products.tag': 'SHOWROOM Y CATÁLOGO',
      'products.title': 'El Universo de Nuestras Marcas',
      'products.subtitle': 'Seleccione una marca a continuación para descubrir sus detalles o explore nuestras 5 gamas estrella distribuidas al por mayor en todo Malí.',
      'products.stock': 'Stock Permanente en Titibougou',
      'products.orderBtn': 'Solicitar esta gama',
      'products.wholesaleBtn': 'Tarifas Mayoristas: +223 20 24 12 60',
      'dock.paps': 'Zumos Pap\'s',
      'dock.promess': 'Leche Promess',
      'mini.papsCat': 'Zumos y Bebidas',
      'mini.papsTitle': 'Zumos Naturales Pap\'s',
      'mini.nutrilacCat': 'Cereales y Nutrición',
      'mini.nutrilacTitle': 'Nutrilac Trigo y Leche',
      'mini.mulikCat': 'Bebidas Lácteas',
      'mini.d7Cat': 'Bebida Energética',
      'mini.promessCat': 'Productos Lácteos',
      'mini.promessTitle': 'Leche Promess UHT',
      'gallery.tag': 'GALERÍA VISUAL',
      'gallery.title': 'Nuestros Productos en Imágenes',
      'gallery.subtitle': 'Haga clic en cualquier foto para verla en pantalla completa.',
      'gallery.zoom': 'Ampliar',
      'contact.tag': 'CONTACTO Y UBICACIÓN',
      'contact.title': 'Visítenos en Titibougou',
      'contact.subtitle': 'Póngase en contacto con nuestro equipo comercial o visite directamente nuestra sede en Bamako.',
      'contact.hqLabel': 'Sede y Almacenes',
      'contact.hqSub': 'Detrás de la fábrica des Nattes',
      'contact.phoneLabel': 'Teléfonos Directos',
      'contact.hoursLabel': 'Horario de Atención',
      'contact.hoursMain': 'Lun – Vie: 08:00 – 17:00',
      'contact.hoursSub': 'Sábado: 08:00 – 14:00 • Domingo: Cerrado',
      'form.badge': 'SOLICITUD RÁPIDA Y PRESUPUESTO',
      'form.title': 'Escriba a nuestro equipo',
      'form.subtitle': 'Pedidos al por mayor, tarifas para distribuidores o consultas.',
      'form.nameLabel': 'Nombre / Empresa',
      'form.namePlaceholder': 'Ej: Supermercado Bamako',
      'form.phoneLabel': 'Teléfono',
      'form.phonePlaceholder': 'Ej: +223 20 24 12 60',
      'form.productLabel': 'Gama deseada',
      'form.optAll': 'Catálogo completo / Ser distribuidor',
      'form.optPaps': 'Zumos naturales Pap\'s',
      'form.optNutrilac': 'Cereales Nutrilac',
      'form.optPromess': 'Leche Promess Entera / Desnatada',
      'form.msgLabel': 'Mensaje o cantidades',
      'form.msgPlaceholder': 'Indique su consulta o las cantidades...',
      'form.submit': 'Enviar solicitud',
      'map.plan': 'Mapa',
      'map.satellite': 'Satélite',
      'map.openGmaps': 'Abrir en Google Maps ↗',
      'footer.desc': 'Empresa especializada en la distribución y comercialización al por mayor de productos agroalimentarios en Malí. Fundada en 1996 por Sr. Hamadoun Niangado y presidida por Sr. Youssouf Niangado.',
      'footer.navTitle': 'Navegación',
      'footer.about': 'Sobre nosotros',
      'footer.products': 'Nuestros Productos',
      'footer.gallery': 'Galería de Fotos',
      'footer.contact': 'Contacto y Mapa',
      'footer.brandsTitle': 'Marcas Distribuidas',
      'footer.b1': 'Zumos naturales Pap\'s',
      'footer.b2': 'Cereales Nutrilac',
      'footer.b5': 'Leche Promess UHT',
      'footer.contactTitle': 'Contacto Directo',
      'footer.address': '<strong>Dirección:</strong> TITIBOUGOU - BP 1972 BAMAKO (Detrás de la fábrica des Nattes)',
      'footer.tel': '<strong>Tel.:</strong> <a href="tel:+22320241260">+223 20 24 12 60</a>',
      'footer.hours': '<strong>Horario:</strong> Lun - Vie (08h-17h) • Sáb (08h-14h)',
      'footer.copyright': '&copy; 2026 <strong>HAMNIA &amp; FILS</strong>. Todos los derechos reservados.',
      'footer.country': 'Titibougou — BP 1972 Bamako, República de Malí.',
      'footer.credit': 'Creado por <a href="https://bhynexa.com" target="_blank" rel="noopener noreferrer"><strong>BHYNEXA TECHNOLOGIES</strong></a>',
      'fab.label': 'Equipo Comercial',
      waGreeting: 'Hola HAMNIA & FILS, me gustaría recibir información.',
      waFormTpl: (n, p, pr, m) => `Hola HAMNIA & FILS,\n\n*Nombre / Empresa:* ${n}\n*Teléfono:* ${p}\n*Gama:* ${pr}\n*Mensaje:* ${m}`
    }
  };

  // Localized Showroom Brand Data (FR / EN / ES)
  const brandDataByLang = {
    fr: {
      paps: {
        watermark: "PAP'S",
        image: 'assets/images/product-paps.jpg',
        badge: 'Gamme Vedette • Plusieurs Saveurs',
        cat: 'BOISSONS & JUS DE FRUITS',
        title: "Jus Naturels Pap's",
        desc: "Des jus de fruits rafraîchissants et riches en goût naturel, déclinés en plusieurs saveurs fruitées pour accompagner chaque moment de convivialité en famille partout au Mali.",
        highlights: [
          { val: 'Multi-Saveurs', lbl: 'Arômes fruités & intenses' },
          { val: 'Qualité Pure', lbl: 'Traçabilité certifiée' },
          { val: 'Gros & Demi-gros', lbl: 'Packs & palettes' }
        ]
      },
      nutrilac: {
        watermark: 'NUTRILAC',
        image: 'assets/images/product-nutrilac.png',
        badge: 'Nutrition Infantile & Familiale • Blé 400g',
        cat: 'CÉRÉALES & NUTRITION LACTÉE',
        title: 'Céréales Lactées Nutrilac',
        desc: "Farine lactée et céréales nutritives à base de blé et de lait, enrichies en vitamines et minéraux essentiels pour accompagner la croissance et l'équilibre alimentaire au quotidien.",
        highlights: [
          { val: 'Blé & Lait', lbl: 'Recette onctueuse & complète' },
          { val: 'Vitamines +', lbl: 'Fer, Calcium & Énergie' },
          { val: 'Format 400g', lbl: 'Conditionnement hermétique' }
        ]
      },
      mulik: {
        watermark: 'MULIK',
        image: 'assets/images/product-mulik.webp',
        badge: 'Boisson Lactée Gourmande • Multi-Parfums',
        cat: 'BOISSONS LACTÉES & MILKSHAKES',
        title: 'Mulik MilkShake',
        desc: 'Délicieux milkshakes onctueux déclinés en plusieurs parfums gourmands (fraise, vanille, chocolat, banane), alliant la douceur du lait à des arômes naturels irrésistibles.',
        highlights: [
          { val: '4+ Saveurs', lbl: 'Fraise, Vanille, Chocolat...' },
          { val: 'Texture Riche', lbl: 'Douceur lactée prête à boire' },
          { val: 'Forte Rotation', lbl: 'Plébiscité en boutique' }
        ]
      },
      doubleseven: {
        watermark: '77 ENERGY',
        image: 'assets/images/product-double-seven.jpg',
        badge: 'Haute Performance • Boisson Énergisante',
        cat: 'BOISSONS ÉNERGISANTES',
        title: 'Double Seven (77) Energy Drink',
        desc: "Boisson énergisante premium formulée pour stimuler la vigilance, combattre la fatigue et accompagner les journées intenses avec un goût vif et rafraîchissant.",
        highlights: [
          { val: 'Boost Vitalité', lbl: 'Concentration & endurance' },
          { val: 'Canette Alu', lbl: 'Fraîcheur longue durée' },
          { val: 'Pack de 24', lbl: 'Distribution nationale' }
        ]
      },
      promess: {
        watermark: 'PROMESS',
        image: 'assets/images/product-promess.webp',
        badge: 'Qualité Laitière Supérieure • Entier & Écrémé',
        cat: 'PRODUITS LAITIERS UHT',
        title: 'Promess — Lait Entier & Écrémé',
        desc: 'Lait UHT de haute qualité (disponible en lait entier et lait écrémé), naturellement riche en calcium et en protéines, issu de filières laitières internationales rigoureusement sélectionnées.',
        highlights: [
          { val: '100% Lait UHT', lbl: 'Entier ou Écrémé 1 Litre' },
          { val: 'Calcium & Protéines', lbl: 'Vitalité quotidienne' },
          { val: 'Conservation Longue', lbl: 'Idéal climat & stockage' }
        ]
      }
    },

    en: {
      paps: {
        watermark: "PAP'S",
        image: 'assets/images/product-paps.jpg',
        badge: 'Flagship Range • Multiple Flavors',
        cat: 'FRUIT JUICES & BEVERAGES',
        title: "Pap's Natural Juices",
        desc: 'Refreshing fruit juices bursting with natural flavor, available in a variety of fruity tastes to brighten every family moment across Mali.',
        highlights: [
          { val: 'Multi-Flavors', lbl: 'Rich & fruity tastes' },
          { val: 'Pure Quality', lbl: 'Certified traceability' },
          { val: 'Wholesale', lbl: 'Packs & full pallets' }
        ]
      },
      nutrilac: {
        watermark: 'NUTRILAC',
        image: 'assets/images/product-nutrilac.png',
        badge: 'Infant & Family Nutrition • Wheat 400g',
        cat: 'CEREALS & DAIRY NUTRITION',
        title: 'Nutrilac Dairy Cereals',
        desc: 'Nutritious milk-and-wheat infant cereals enriched with essential vitamins and minerals to support healthy daily growth and balanced nutrition.',
        highlights: [
          { val: 'Wheat & Milk', lbl: 'Smooth & complete recipe' },
          { val: 'Vitamins +', lbl: 'Iron, Calcium & Energy' },
          { val: '400g Pack', lbl: 'Airtight packaging' }
        ]
      },
      mulik: {
        watermark: 'MULIK',
        image: 'assets/images/product-mulik.webp',
        badge: 'Creamy Dairy Drink • Multi-Flavors',
        cat: 'DAIRY DRINKS & MILKSHAKES',
        title: 'Mulik MilkShake',
        desc: 'Delicious creamy milkshakes available in irresistible flavors (strawberry, vanilla, chocolate, banana), blending smooth milk with natural aromas.',
        highlights: [
          { val: '4+ Flavors', lbl: 'Strawberry, Vanilla, Choco...' },
          { val: 'Rich Texture', lbl: 'Ready-to-drink smoothness' },
          { val: 'Fast Mover', lbl: 'Top choice in retail' }
        ]
      },
      doubleseven: {
        watermark: '77 ENERGY',
        image: 'assets/images/product-double-seven.jpg',
        badge: 'High Performance • Energy Drink',
        cat: 'ENERGY DRINKS',
        title: 'Double Seven (77) Energy Drink',
        desc: 'Premium energy drink formulated to boost alertness, fight fatigue, and power busy days with a crisp, invigorating taste.',
        highlights: [
          { val: 'Vitality Boost', lbl: 'Focus & stamina' },
          { val: 'Aluminum Can', lbl: 'Long-lasting freshness' },
          { val: '24-Can Pack', lbl: 'Nationwide distribution' }
        ]
      },
      promess: {
        watermark: 'PROMESS',
        image: 'assets/images/product-promess.webp',
        badge: 'Superior Dairy Quality • Whole & Skimmed',
        cat: 'UHT DAIRY PRODUCTS',
        title: 'Promess — Whole & Skimmed Milk',
        desc: 'High-quality UHT milk (available in whole and skimmed varieties), naturally rich in calcium and protein from rigorously selected international dairy farms.',
        highlights: [
          { val: '100% UHT Milk', lbl: 'Whole or Skimmed 1 Liter' },
          { val: 'Calcium & Protein', lbl: 'Daily vitality' },
          { val: 'Long Shelf Life', lbl: 'Ideal for local storage' }
        ]
      }
    },

    es: {
      paps: {
        watermark: "PAP'S",
        image: 'assets/images/product-paps.jpg',
        badge: 'Gama Estrella • Varios Sabores',
        cat: 'ZUMOS DE FRUTAS Y BEBIDAS',
        title: "Zumos Naturales Pap's",
        desc: 'Zumos de frutas refrescantes con un sabor natural intenso, disponibles en varios sabores frutales para disfrutar en familia en todo Malí.',
        highlights: [
          { val: 'Multi-Sabores', lbl: 'Aromas frutales intensos' },
          { val: 'Calidad Pura', lbl: 'Trazabilidad certificada' },
          { val: 'Al por Mayor', lbl: 'Cajas y palets' }
        ]
      },
      nutrilac: {
        watermark: 'NUTRILAC',
        image: 'assets/images/product-nutrilac.png',
        badge: 'Nutrición Infantil y Familiar • Trigo 400g',
        cat: 'CEREALES Y NUTRICIÓN LÁCTEA',
        title: 'Cereales Lácteos Nutrilac',
        desc: 'Papilla láctea y cereales nutritivos a base de trigo y leche, enriquecidos con vitaminas y minerales esenciales para un crecimiento sano y equilibrado.',
        highlights: [
          { val: 'Trigo y Leche', lbl: 'Receta suave y completa' },
          { val: 'Vitaminas +', lbl: 'Hierro, Calcio y Energía' },
          { val: 'Formato 400g', lbl: 'Envase hermético' }
        ]
      },
      mulik: {
        watermark: 'MULIK',
        image: 'assets/images/product-mulik.webp',
        badge: 'Bebida Láctea Cremosa • Varios Sabores',
        cat: 'BEBIDAS LÁCTEAS Y BATIDOS',
        title: 'Mulik MilkShake',
        desc: 'Deliciosos batidos cremosos disponibles en varios sabores irresistibles (fresa, vainilla, chocolate, plátano), combinando la suavidad de la leche con aromas naturales.',
        highlights: [
          { val: '4+ Sabores', lbl: 'Fresa, Vainilla, Chocolate...' },
          { val: 'Textura Rica', lbl: 'Suavidad lista para beber' },
          { val: 'Alta Rotación', lbl: 'Favorito en tiendas' }
        ]
      },
      doubleseven: {
        watermark: '77 ENERGY',
        image: 'assets/images/product-double-seven.jpg',
        badge: 'Alto Rendimiento • Bebida Energética',
        cat: 'BEBIDAS ENERGÉTICAS',
        title: 'Double Seven (77) Energy Drink',
        desc: 'Bebida energética premium formulada para estimular la concentración, combatir el cansancio y acompañar jornadas intensas con un sabor refrescante.',
        highlights: [
          { val: 'Impulso Vital', lbl: 'Enfoque y resistencia' },
          { val: 'Lata de Aluminio', lbl: 'Frescura duradera' },
          { val: 'Pack de 24', lbl: 'Distribución nacional' }
        ]
      },
      promess: {
        watermark: 'PROMESS',
        image: 'assets/images/product-promess.webp',
        badge: 'Calidad Láctea Superior • Entera y Desnatada',
        cat: 'PRODUCTOS LÁCTEOS UHT',
        title: 'Promess — Leche Entera y Desnatada',
        desc: 'Leche UHT de alta calidad (disponible entera y desnatada), naturalmente rica en calcio y proteínas, procedente de ganaderías internacionales cuidadosamente seleccionadas.',
        highlights: [
          { val: '100% Leche UHT', lbl: 'Entera o Desnatada 1 Litro' },
          { val: 'Calcio y Proteínas', lbl: 'Vitalidad diaria' },
          { val: 'Larga Duración', lbl: 'Ideal para almacenamiento' }
        ]
      }
    }
  };

  let currentLang = 'fr';
  let currentBrand = 'paps';

  const stage = document.getElementById('spotlightStage');
  const spotWatermark = document.getElementById('spotWatermark');
  const spotImage = document.getElementById('spotImage');
  const spotBadge = document.getElementById('spotBadge');
  const spotCat = document.getElementById('spotCat');
  const spotTitle = document.getElementById('spotTitle');
  const spotDesc = document.getElementById('spotDesc');
  const spotHighlights = document.getElementById('spotHighlights');
  const dockButtons = document.querySelectorAll('.dock-btn');
  const miniCards = document.querySelectorAll('.mini-card');

  const selectBrand = (key, animate = true) => {
    const langBrands = brandDataByLang[currentLang] || brandDataByLang.fr;
    const item = langBrands[key];
    if (!item || !stage) return;

    currentBrand = key;

    dockButtons.forEach((b) => b.classList.toggle('active', b.getAttribute('data-brand') === key));
    miniCards.forEach((c) => c.classList.toggle('active', c.getAttribute('data-brand') === key));

    if (animate) {
      stage.classList.remove('stage-animating');
      void stage.offsetWidth;
      stage.classList.add('stage-animating');
    }

    stage.setAttribute('data-theme', key);
    spotWatermark.textContent = item.watermark;
    spotImage.src = item.image;
    spotImage.alt = item.title;
    spotBadge.textContent = item.badge;
    spotCat.textContent = item.cat;
    spotTitle.textContent = item.title;
    spotDesc.textContent = item.desc;

    spotHighlights.innerHTML = item.highlights
      .map(
        (h) => `
        <div class="hl-box">
          <span class="hl-val">${h.val}</span>
          <span class="hl-lbl">${h.lbl}</span>
        </div>
      `
      )
      .join('');
  };

  const applyLanguage = (lang) => {
    const dict = i18n[lang] || i18n.fr;
    currentLang = i18n[lang] ? lang : 'fr';

    document.documentElement.setAttribute('lang', currentLang);
    const isAboutPage = document.body.getAttribute('data-page') === 'about';
    document.title = isAboutPage && dict.aboutPageTitle ? dict.aboutPageTitle : dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // Update WhatsApp FAB greeting link
    const waFab = document.getElementById('whatsappFab');
    if (waFab && dict.waGreeting) {
      waFab.href = `https://api.whatsapp.com/send?phone=22393676851&text=${encodeURIComponent(dict.waGreeting)}`;
    }

    // Update Language Dropdown UI
    const codeLabel = document.getElementById('currentLangCode');
    if (codeLabel) codeLabel.textContent = currentLang.toUpperCase();
    document.querySelectorAll('.lang-option').forEach((opt) => {
      opt.classList.toggle('active', opt.getAttribute('data-lang') === currentLang);
    });

    // Refresh active Showroom Brand in selected language
    selectBrand(currentBrand, false);

    try {
      localStorage.setItem('hamnia_lang', currentLang);
    } catch (e) {}
  };

  // Language Dropdown Events
  const langDropdown = document.getElementById('langDropdown');
  const langTrigger = document.getElementById('langTrigger');
  const langOptions = document.querySelectorAll('.lang-option');

  if (langDropdown && langTrigger) {
    langTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = langDropdown.classList.toggle('open');
      langTrigger.setAttribute('aria-expanded', String(isOpen));
    });

    langOptions.forEach((opt) => {
      opt.addEventListener('click', () => {
        const chosen = opt.getAttribute('data-lang');
        applyLanguage(chosen);
        langDropdown.classList.remove('open');
        langTrigger.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!langDropdown.contains(e.target)) {
        langDropdown.classList.remove('open');
        langTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Restore saved language if any (default: French)
  try {
    const saved = localStorage.getItem('hamnia_lang');
    if (saved && i18n[saved]) {
      applyLanguage(saved);
    }
  } catch (e) {}

  // =========================================================================
  // 1. Day / Night Theme Switcher (Default: Day Mode)
  // =========================================================================
  const themeToggle = document.getElementById('themeToggle');
  document.documentElement.setAttribute('data-theme', 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
    });
  }

  // =========================================================================
  // 2. Mobile Navigation Toggle
  // =========================================================================
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-link');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navItems.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // =========================================================================
  // 3. Sticky Navbar & Back-to-Top Arrow
  // =========================================================================
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (backToTop) {
      if (window.scrollY > 380) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // =========================================================================
  // 4. Rich Section Animations, Staggered Grids & Animated Number Counters
  // =========================================================================
  const aboutImages = document.querySelector('.about-images');
  const aboutContent = document.querySelector('.about-content');
  const contactFormEl = document.querySelector('.contact-form-modern');
  const mapCardEl = document.querySelector('.map-card');

  if (aboutImages) aboutImages.classList.add('reveal-left');
  if (aboutContent) aboutContent.classList.add('reveal-right');
  if (contactFormEl) contactFormEl.classList.add('reveal-left');
  if (mapCardEl) mapCardEl.classList.add('reveal-right');

  const staggerGroups = [
    '.brands-list .brand-chip',
    '.timeline-cards .timeline-item',
    '.pillars-grid .pillar-card',
    '.brand-mini-cards .mini-card',
    '.gallery-grid .gallery-item',
    '.contact-strip .strip-item'
  ];

  staggerGroups.forEach((selector) => {
    const items = document.querySelectorAll(selector);
    items.forEach((item, index) => {
      item.classList.add('stagger-item');
      item.style.setProperty('--stagger-delay', `${index * 90}ms`);
    });
  });

  const animatedNodes = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-zoom, .stagger-item'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          } else {
            entry.target.classList.remove('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    animatedNodes.forEach((el) => observer.observe(el));
  } else {
    animatedNodes.forEach((el) => el.classList.add('visible'));
  }

  // 4b. Animated Number Counters (30+, 5, 100%)
  const statCounters = document.querySelectorAll('.stat-num[data-target]');
  const heroStatsBox = document.querySelector('.hero-stats');

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;

    if (el._rafId) cancelAnimationFrame(el._rafId);

    const duration = target <= 10 ? 900 : 1500;
    const startTime = performance.now();

    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = `${current}${suffix}`;

      if (progress < 1) {
        el._rafId = requestAnimationFrame(update);
      } else {
        el.textContent = `${target}${suffix}`;
        el._rafId = null;
      }
    };

    el.textContent = `0${suffix}`;
    el._rafId = requestAnimationFrame(update);
  };

  if (statCounters.length > 0) {
    if ('IntersectionObserver' in window && heroStatsBox) {
      const statsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              statCounters.forEach((counter) => animateCounter(counter));
            }
          });
        },
        { threshold: 0.25 }
      );
      statsObserver.observe(heroStatsBox);
    } else {
      statCounters.forEach((counter) => animateCounter(counter));
    }
  }

  // Showroom Brand Switcher Click Events
  dockButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectBrand(btn.getAttribute('data-brand'), true));
  });

  miniCards.forEach((card) => {
    card.addEventListener('click', () => selectBrand(card.getAttribute('data-brand'), true));
  });

  // =========================================================================
  // 5. Gallery Lightbox
  // =========================================================================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const imgEl = item.querySelector('img');
      if (imgEl && lightbox && lightboxImg) {
        lightboxImg.src = imgEl.src;
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
      }
    });
  });

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  };

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // =========================================================================
  // 6. Interactive Scrollable Map (Plan & Satellite) with GPS-Locked Logo Pin
  // =========================================================================
  const mapEl = document.getElementById('hamniaMap');
  if (mapEl && typeof L !== 'undefined') {
    const lat = 12.672462402380651;
    const lng = -7.910042205647576;

    const map = L.map('hamniaMap', {
      center: [lat, lng],
      zoom: 16,
      scrollWheelZoom: true,
      dragging: true
    });

    const streetLayer = L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=fr', {
      maxZoom: 20,
      attribution: '&copy; Google Maps'
    });

    const satelliteHybridLayer = L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=fr', {
      maxZoom: 20,
      attribution: '&copy; Google Maps Satellite'
    });

    streetLayer.addTo(map);

    const modeButtons = document.querySelectorAll('.map-mode-btn');
    modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        modeButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const mode = btn.getAttribute('data-mode');
        if (mode === 'hybrid') {
          if (map.hasLayer(streetLayer)) map.removeLayer(streetLayer);
          satelliteHybridLayer.addTo(map);
        } else {
          if (map.hasLayer(satelliteHybridLayer)) map.removeLayer(satelliteHybridLayer);
          streetLayer.addTo(map);
        }
      });
    });

    const logoPin = L.divIcon({
      className: 'hamnia-gps-icon',
      html: `
        <div class="map-pin-anchor">
          <div class="marker-bubble">
            <img src="assets/images/logo-hamnia.jpg" alt="HAMNIA & FILS" />
            <div class="marker-text">
              <strong>HAMNIA &amp; FILS</strong>
              <span>Titibougou, Bamako</span>
            </div>
          </div>
          <div class="marker-arrow"></div>
          <div class="marker-dot"></div>
        </div>
      `,
      iconSize: [0, 0],
      iconAnchor: [0, 0]
    });

    const marker = L.marker([lat, lng], { icon: logoPin }).addTo(map);
    marker.on('click', () => {
      window.open(
        `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
        '_blank',
        'noopener'
      );
    });

    setTimeout(() => {
      map.invalidateSize();
    }, 250);
  }

  // =========================================================================
  // 7. Contact Form Submission (Localized WhatsApp Direct Inquiry)
  // =========================================================================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const productSelect = document.getElementById('product');
      const productText = productSelect.options[productSelect.selectedIndex].text;
      const message = document.getElementById('message').value.trim();

      const dict = i18n[currentLang] || i18n.fr;
      const text = dict.waFormTpl(name, phone, productText, message);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=22393676851&text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank', 'noopener');
    });
  }
});
