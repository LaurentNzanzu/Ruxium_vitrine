import { BusinessActivity } from '@/types';

export const BUSINESS_ACTIVITIES: BusinessActivity[] = [
  {
    id: 'app-dev',
    slug: 'application-development',
    iconName: 'Code2',
    title: {
      fr: 'Développement d’applications Web, Mobiles et Desktop',
      en: 'Web, Mobile & Desktop Application Development',
    },
    shortDescription: {
      fr: 'Ingénierie logicielle sur mesure pour écosystèmes multiplateformes, performants et sécurisés.',
      en: 'Tailored software engineering for high-performance, secure cross-platform ecosystems.',
    },
    fullDescription: {
      fr: 'Conception et réalisation d’applications d’entreprise robustes adaptées aux standards internationaux : applications web responsives, solutions mobiles natives et hybrides (iOS, Android), et applications de bureau métier.',
      en: 'Design and implementation of robust enterprise applications built to international standards: responsive web platforms, native and hybrid mobile apps (iOS, Android), and specialized desktop software.',
    },
    keyFeatures: {
      fr: [
        'Architectures modernes et modulaires',
        'Applications cross-platform (Web, iOS, Android, Desktop)',
        'Expérience utilisateur intuitive et accessible (UI/UX)',
        'Intégration d’API et de services tiers',
      ],
      en: [
        'Modern, modular software architectures',
        'Cross-platform delivery (Web, iOS, Android, Desktop)',
        'Intuitive, accessible user experiences (UI/UX)',
        'API and third-party enterprise integrations',
      ],
    },
  },
  {
    id: 'ecommerce',
    slug: 'ecommerce-marketplaces',
    iconName: 'ShoppingBag',
    title: {
      fr: 'E-Commerce et Plateformes de Vente en Ligne',
      en: 'E-Commerce & Digital Marketplaces',
    },
    shortDescription: {
      fr: 'Solutions transactionnelles et places de marché scalables, optimisées pour la conversion.',
      en: 'Scalable transactional platforms and marketplaces optimized for conversion and international growth.',
    },
    fullDescription: {
      fr: 'Déploiement de plateformes e-commerce B2B et B2C hautement performantes, intégration de passerelles de paiement sécurisées, gestion automatisée des stocks et logistique omnicanale.',
      en: 'Deployment of high-performance B2B and B2C e-commerce platforms, secure multi-currency payment gateway integrations, automated inventory management, and omnichannel logistics.',
    },
    keyFeatures: {
      fr: [
        'Boutiques en ligne B2B et B2C sur mesure',
        'Passerelles de paiement internationales et locales sécurisées',
        'Gestion de catalogue et logistique synchronisée',
        'Optimisation SEO technique et parcours d’achat fluide',
      ],
      en: [
        'Custom B2B and B2C digital storefronts',
        'Secure international and local payment gateways',
        'Synchronized catalog and inventory management',
        'Technical SEO optimization and seamless checkout flows',
      ],
    },
  },
  {
    id: 'ai-automation',
    slug: 'artificial-intelligence',
    iconName: 'Cpu',
    title: {
      fr: 'Intelligence Artificielle et Automatisation',
      en: 'Artificial Intelligence & Automation',
    },
    shortDescription: {
      fr: 'Modèles intelligents, automatisation de processus métier et valorisation des données d’entreprise.',
      en: 'Intelligent models, business process automation, and enterprise data valorization.',
    },
    fullDescription: {
      fr: 'Intégration de solutions d’IA générative, de vision par ordinateur, de traitement automatique du langage (NLP) et de prédiction analytique pour décupler la productivité opérationnelle.',
      en: 'Integration of generative AI, computer vision, natural language processing (NLP), and predictive analytics to amplify operational productivity and decision-making.',
    },
    keyFeatures: {
      fr: [
        'Agents conversationnels et assistants métier intelligents',
        'Automatisation robotisée des processus (RPA)',
        'Analyse prédictive et modélisation de données',
        'Déploiement éthique, souverain et sécurisé des modèles',
      ],
      en: [
        'Intelligent conversational agents and business assistants',
        'Robotic process automation (RPA)',
        'Predictive analytics and custom data modeling',
        'Ethical, sovereign, and secure model deployment',
      ],
    },
  },
  {
    id: 'cloud-infra',
    slug: 'cloud-infrastructure',
    iconName: 'Cloud',
    title: {
      fr: 'Infrastructures Cloud et Systèmes Informatiques',
      en: 'Cloud Infrastructure & IT Systems',
    },
    shortDescription: {
      fr: 'Architectures résilientes, migration vers le cloud, conteneurisation et pratiques DevOps avancées.',
      en: 'Resilient architectures, seamless cloud migration, containerization, and advanced DevOps practices.',
    },
    fullDescription: {
      fr: 'Audit, conception et déploiement d’infrastructures cloud hybrides et multi-cloud (AWS, Azure, Google Cloud, serveurs privés). Garantie de haute disponibilité, scalabilité dynamique et tolérance aux pannes.',
      en: 'Auditing, architecting, and deploying hybrid and multi-cloud infrastructures (AWS, Azure, Google Cloud, private clouds). Ensuring high availability, dynamic elasticity, and disaster recovery.',
    },
    keyFeatures: {
      fr: [
        'Architecture cloud hybride et multi-cloud',
        'Pipelines CI/CD et Infrastructure as Code (Terraform, Ansible)',
        'Orchestration de conteneurs (Docker, Kubernetes)',
        'Plans de continuité (PCA) et de reprise d’activité (PRA)',
      ],
      en: [
        'Hybrid and multi-cloud architectural design',
        'CI/CD pipelines and Infrastructure as Code (Terraform, Ansible)',
        'Container orchestration (Docker, Kubernetes)',
        'Business continuity (BCP) and disaster recovery (DRP) planning',
      ],
    },
  },
  {
    id: 'networking',
    slug: 'networking-communication',
    iconName: 'Network',
    title: {
      fr: 'Réseaux et Systèmes de Communication',
      en: 'Networking & Communication Systems',
    },
    shortDescription: {
      fr: 'Conception de réseaux d’entreprise sécurisés, interconnexion de sites et télécommunications unifiées.',
      en: 'Secure enterprise network design, multi-site interconnection, and unified communications.',
    },
    fullDescription: {
      fr: 'Déploiement d’infrastructures réseaux LAN/WAN, solutions SD-WAN, liaisons point-à-point, fibre optique, réseaux sans fil haute densité et téléphonie VoIP d’entreprise.',
      en: 'Deployment of enterprise LAN/WAN networks, SD-WAN solutions, point-to-point links, fiber optics, high-density secure Wi-Fi, and corporate VoIP unified communications.',
    },
    keyFeatures: {
      fr: [
        'Ingénierie de réseaux locaux et étendus (LAN / WAN / SD-WAN)',
        'Interconnexion sécurisée de sites distants (VPN IPsec / WireGuard)',
        'Wi-Fi professionnel haute densité et maillage optimisé',
        'Téléphonie IP et communication unifiée pour entreprises',
      ],
      en: [
        'Local and wide area network engineering (LAN / WAN / SD-WAN)',
        'Secure multi-site interconnection (IPsec / WireGuard VPNs)',
        'Enterprise high-density Wi-Fi and managed mesh systems',
        'IP telephony and unified communication platforms',
      ],
    },
  },
  {
    id: 'erp-crm',
    slug: 'erp-crm-management',
    iconName: 'Layers',
    title: {
      fr: 'Logiciels de Gestion ERP, CRM et Métier',
      en: 'ERP, CRM & Enterprise Management Software',
    },
    shortDescription: {
      fr: 'Centralisation des opérations d’entreprise, pilotage financier, gestion commerciale et relation client.',
      en: 'Centralized enterprise operations, financial control, commercial workflows, and CRM solutions.',
    },
    fullDescription: {
      fr: 'Intégration, paramétrage et développement d’outils de gestion intégrés (ERP) et de gestion de la relation client (CRM) pour unifier les flux administratifs, financiers, RH et logistiques.',
      en: 'Integration, customization, and engineering of enterprise resource planning (ERP) and customer relationship management (CRM) systems to unify administrative, financial, HR, and supply chain operations.',
    },
    keyFeatures: {
      fr: [
        'Déploiement et personnalisation d’ERP modernes',
        'Systèmes CRM adaptés aux cycles de vente complexes',
        'Tableaux de bord d’aide à la décision et Business Intelligence (BI)',
        'Synchronisation bidirectionnelle avec les outils tiers existants',
      ],
      en: [
        'Modern ERP deployment and deep customization',
        'CRM solutions tailored to complex sales cycles',
        'Decision-support executive dashboards and Business Intelligence (BI)',
        'Bi-directional synchronization with legacy enterprise systems',
      ],
    },
  },
  {
    id: 'cybersecurity',
    slug: 'cybersecurity',
    iconName: 'ShieldCheck',
    title: {
      fr: 'Cybersécurité et Protection des Données',
      en: 'Cybersecurity & Data Protection',
    },
    shortDescription: {
      fr: 'Défense en profondeur, audits de vulnérabilité, sécurisation des terminaux et conformité.',
      en: 'Defense-in-depth, vulnerability assessments, endpoint protection, and regulatory compliance.',
    },
    fullDescription: {
      fr: 'Protection globale des actifs numériques contre les cybermenaces : tests d’intrusion (pentests), audits d’architecture, gestion des identités et accès (IAM), et mise en conformité réglementaire (RGPD/ISO).',
      en: 'End-to-end protection of digital assets against modern cyber threats: penetration testing, architecture audits, identity & access management (IAM), and regulatory data compliance (GDPR/ISO).',
    },
    keyFeatures: {
      fr: [
        'Audits de sécurité et tests d’intrusion (Web, Réseau, Cloud)',
        'Surveillance et réponse aux incidents (SIEM / EDR)',
        'Sécurisation des identités, politiques Zero Trust',
        'Sensibilisation des équipes et plans de gestion de crise',
      ],
      en: [
        'Security audits and penetration testing (Web, Network, Cloud)',
        'Threat monitoring and incident response (SIEM / EDR)',
        'Identity security and Zero Trust architecture enforcement',
        'Employee security awareness training and crisis response planning',
      ],
    },
  },
  {
    id: 'cctv',
    slug: 'cctv-video-surveillance',
    iconName: 'Camera',
    title: {
      fr: 'Vidéosurveillance IP et Sécurité Électronique',
      en: 'CCTV & Electronic Video Surveillance',
    },
    shortDescription: {
      fr: 'Surveillance haute définition, caméras intelligentes, analyse vidéo en temps réel et protection périmétrique.',
      en: 'High-definition surveillance, intelligent cameras, real-time video analytics, and perimeter defense.',
    },
    fullDescription: {
      fr: 'Ingénierie et installation de systèmes de vidéosurveillance sur IP pour sites industriels, bureaux et espaces commerciaux. Détection intelligente de franchissement, reconnaissance de plaques et accès à distance sécurisé.',
      en: 'Engineering and deployment of enterprise IP video surveillance systems for industrial sites, corporate facilities, and commercial centers. Features intelligent motion detection, ANPR, and encrypted remote monitoring.',
    },
    keyFeatures: {
      fr: [
        'Caméras IP haute résolution (4K, vision thermique, PTZ)',
        'Enregistreurs NVR sécurisés et stockage redondé',
        'Analyse vidéo par intelligence artificielle (détection d’intrusion)',
        'Supervision centralisée sur poste de contrôle et mobile',
      ],
      en: [
        'High-resolution IP cameras (4K, thermal imaging, PTZ)',
        'Secure NVR systems and redundant storage architectures',
        'AI-driven video analytics (perimeter breach, anomalous activity)',
        'Centralized monitoring via command center and mobile dashboards',
      ],
    },
  },
  {
    id: 'access-control',
    slug: 'access-control-biometrics',
    iconName: 'Fingerprint',
    title: {
      fr: 'Contrôle d’Accès et Solutions Biométriques',
      en: 'Access Control & Biometric Systems',
    },
    shortDescription: {
      fr: 'Gestion sécurisée des accès physiques, biométrie avancée, badges sans contact et suivi des présences.',
      en: 'Secure physical access management, advanced biometrics, contactless credentials, and time attendance.',
    },
    fullDescription: {
      fr: 'Solutions complètes de sécurisation des accès physiques pour bâtiments d’entreprise : lecteurs d’empreintes digitales, reconnaissance faciale sans contact, tourniquets, serrures électroniques et gestion des visiteurs.',
      en: 'Comprehensive physical access control systems for corporate and industrial facilities: fingerprint sensors, contactless facial recognition terminals, smart turnstiles, electronic locks, and visitor management.',
    },
    keyFeatures: {
      fr: [
        'Terminaux biométriques sans contact et lecteurs RFID/NFC',
        'Gestion centralisée des droits d’accès et profils utilisateurs',
        'Suivi du temps de présence et intégration RH',
        'Verrouillage d’urgence et traçabilité complète des événements',
      ],
      en: [
        'Contactless biometric terminals and RFID/NFC smart readers',
        'Centralized access rights management and user role provisioning',
        'Time & attendance tracking with HR system integration',
        'Emergency lockdown protocols and full audit trail logging',
      ],
    },
  },
  {
    id: 'maintenance-support',
    slug: 'it-maintenance-support',
    iconName: 'Wrench',
    title: {
      fr: 'Infogérance, Maintenance Informatique et Support',
      en: 'IT Managed Services, Maintenance & Technical Support',
    },
    shortDescription: {
      fr: 'Maintenance préventive, assistance technique réactive, infogérance de parcs et supervision continue.',
      en: 'Preventative maintenance, responsive technical helpdesk, fleet management, and continuous monitoring.',
    },
    fullDescription: {
      fr: 'Accompagnement continu pour garantir la disponibilité et la performance du parc informatique : support utilisateur N1/N2/N3, maintenance matérielle et logicielle, gestion des sauvegardes et supervision 24/7.',
      en: 'Continuous lifecycle management ensuring maximum uptime and efficiency: L1/L2/L3 helpdesk support, hardware and software servicing, automated offsite backups, and 24/7 proactive system monitoring.',
    },
    keyFeatures: {
      fr: [
        'Contrats d’infogérance sur mesure avec engagements SLA',
        'Helpdesk réactif et téléassistance sécurisée',
        'Supervision proactive des serveurs et postes de travail',
        'Gestion des correctifs de sécurité et des cycles de mise à jour',
      ],
      en: [
        'Custom managed service agreements (SLA-backed)',
        'Responsive user helpdesk and encrypted remote assistance',
        'Proactive health monitoring for servers and workstations',
        'Automated security patch management and system updates',
      ],
    },
  },
  {
    id: 'rd-innovation',
    slug: 'research-and-innovation',
    iconName: 'Sparkles',
    title: {
      fr: 'Recherche, Développement et Innovation Technologique',
      en: 'Research, Development & Technological Innovation',
    },
    shortDescription: {
      fr: 'Laboratoire d’expérimentation, prototypes technologiques et solutions d’ingénierie durables.',
      en: 'Experimental innovation lab, proof-of-concept prototyping, and sustainable engineering solutions.',
    },
    fullDescription: {
      fr: 'Conception de prototypes novateurs et exploration des technologies de rupture (Internet des Objets, Green IT, edge computing) pour accompagner les entreprises dans leur différentiation technologique.',
      en: 'Prototyping innovative breakthroughs and exploring emerging paradigms (Industrial IoT, Green IT, edge computing) to empower sustainable competitive differentiation for enterprise leaders.',
    },
    keyFeatures: {
      fr: [
        'Développement de preuves de concept (PoC) et MVP technologiques',
        'Éco-conception logicielle et optimisation de l’empreinte carbone (Green IT)',
        'Veille technologique et accompagnement en brevets/propriété intellectuelle',
        'Partenariats de recherche appliquée et d’ingénierie avancée',
      ],
      en: [
        'Proof-of-Concept (PoC) and technological MVP development',
        'Software eco-design and carbon-efficient computing (Green IT)',
        'Emerging tech intelligence and IP advisory',
        'Applied research partnerships and advanced technical prototyping',
      ],
    },
  },
];
