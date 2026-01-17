import { Product, ProductCategory } from './types';

export const CONTACT_INFO = {
    email: 'luxurygroupsantacristina@gmail.com',
    phone: '(15) 99840-0457',
    phoneClean: '5515998400457',
};

export const HERO_SLIDES = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=2500&auto=format&fit=crop',
        title: 'Liberdade Absoluta',
        subtitle: 'A excelência do design italiano em águas brasileiras.',
        theme: 'yacht'
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1600174828136-1279a04a60b5?q=80&w=2500&auto=format&fit=crop',
        title: 'Adrenalina Pura',
        subtitle: 'Performance e controle para quem exige potência.',
        theme: 'jetski'
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=2500&auto=format&fit=crop',
        title: 'Lifestyle Náutico',
        subtitle: 'Momentos exclusivos criados para durar.',
        theme: 'lifestyle'
    }
];

export const PRODUCTS: Product[] = [
    // YACHTS
    {
        id: 'y-01',
        name: 'Azimut Grande 27M',
        category: ProductCategory.YACHT,
        description: 'A liberdade encontra o design italiano. Espaços amplos e luxo em cada detalhe.',
        priceRange: 'Sob Consulta',
        imageUrl: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=2000&auto=format&fit=crop',
        features: ['Suíte Master', 'Flybridge Extenso', 'Acabamento em Mármore'],
        specs: { length: '88 pés', capacity: '12 passageiros', speed: '28 nós' }
    },
    {
        id: 'y-02',
        name: 'Ferretti Yachts 1000',
        category: ProductCategory.YACHT,
        description: 'A majestade dos mares. Um ícone de elegância e potência superior.',
        priceRange: 'Sob Consulta',
        imageUrl: 'https://images.unsplash.com/photo-1621275471769-e6aa344546d5?q=80&w=2000&auto=format&fit=crop',
        features: ['Beach Club', 'Interiores Customizáveis', 'Autonomia Estendida'],
        specs: { length: '98 pés', capacity: '20 passageiros', speed: '24 nós' }
    },
    {
        id: 'y-03',
        name: 'Pershing 8X',
        category: ProductCategory.YACHT,
        description: 'Velocidade e leveza. A fibra de carbono define a nova era da performance.',
        priceRange: 'Sob Consulta',
        imageUrl: 'https://images.unsplash.com/photo-1605281317010-fe5ffe79ba02?q=80&w=2000&auto=format&fit=crop',
        features: ['Music Hull', 'Propulsão de Superfície', 'Design Esportivo'],
        specs: { length: '83 pés', capacity: '16 passageiros', speed: '45 nós' }
    },
    // JET SKIS
    {
        id: 'j-01',
        name: 'Sea-Doo RXT-X 300',
        category: ProductCategory.JETSKI,
        description: 'Aceleração brutal (0-96 km/h em 3,6s) e controle absoluto para quem busca adrenalina pura.',
        priceRange: 'Sob Consulta',
        imageUrl: 'https://images.unsplash.com/photo-1589169866872-463870634645?q=80&w=2000&auto=format&fit=crop',
        features: ['Sistema de Áudio Bluetooth', 'Casco ST3', 'Modo Sport'],
        specs: { power: '300 HP', capacity: '3 passageiros', speed: '70 mph' }
    },
    {
        id: 'j-02',
        name: 'Yamaha FX Cruiser SVHO',
        category: ProductCategory.JETSKI,
        description: 'O topo da linha de luxo e performance. Conforto excepcional para longas distâncias com potência de sobra.',
        priceRange: 'Sob Consulta',
        imageUrl: 'https://images.unsplash.com/photo-1629814423233-0c464c1c7388?q=80&w=2000&auto=format&fit=crop',
        features: ['Tela Touchscreen 7"', 'Piloto Automático', 'Assento Cruiser'],
        specs: { power: '250 HP', capacity: '3 passageiros', speed: '65 mph' }
    },
    {
        id: 'j-03',
        name: 'Kawasaki Ultra 310LX',
        category: ProductCategory.JETSKI,
        description: 'A máquina definitiva. Equipado com sistema de som JETSOUND e potência líder da classe.',
        priceRange: 'Sob Consulta',
        imageUrl: 'https://images.unsplash.com/photo-1600174828136-1279a04a60b5?q=80&w=2000&auto=format&fit=crop',
        features: ['Supercharger Eaton', 'Launch Control', 'Câmera de Ré'],
        specs: { power: '310 HP', capacity: '3 passageiros', speed: '67 mph' }
    },
    {
        id: 'j-04',
        name: 'Sea-Doo GTX Limited',
        category: ProductCategory.JETSKI,
        description: 'O padrão ouro em turismo de luxo. Estabilidade inigualável e o maior deck de popa da categoria.',
        priceRange: 'Sob Consulta',
        imageUrl: 'https://images.unsplash.com/photo-1564694202779-bc908c327862?q=80&w=2000&auto=format&fit=crop',
        features: ['Display Colorido', 'Sistema iDF', 'Organizadores de Carga'],
        specs: { power: '300 HP', capacity: '3 passageiros', speed: '68 mph' }
    }
];