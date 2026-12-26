const productsData = [
    {
        id: 'ACP-1001',
        grade: 'ACP-1001',
        category: 'phenalkamines',
        categoryLabel: 'Phenalkamines Hardener',
        amineValue: '290 – 320',
        viscosity: '2000-4000',
        ahew: '125 g/eq',
        mixRatio: '65 PHR',
        gardnerColor: '≤ 14',
        features: [
            'Marine coating',
            'Industrial coating'
        ]
    },
    {
        id: 'ACP-1001 LV',
        grade: 'ACP-1001 LV',
        category: 'phenalkamines',
        categoryLabel: 'Phenalkamines Hardener',
        amineValue: '320 – 350',
        viscosity: '500-1500',
        ahew: '95 g/eq',
        mixRatio: '50 PHR',
        gardnerColor: '≤ 14',
        features: [
            'Marine Coating',
            'Primers',
            'Industrial Coating',
            'Concrete Flooring'
        ]
    },
    {
        id: 'ACP-1001 X85',
        grade: 'ACP-1001 X85',
        category: 'phenalkamines',
        categoryLabel: 'Phenalkamines Hardener',
        amineValue: '290-310',
        viscosity: '500-1500',
        ahew: '80 g/eq',
        mixRatio: '50 PHR',
        gardnerColor: '≤ 13',
        features: [
            'Marine Coating',
            'Industrial Coating'
        ]
    },
    {
        id: 'ACP-1002',
        grade: 'ACP-1002',
        category: 'phenalkamines',
        categoryLabel: 'Phenalkamines Hardener',
        amineValue: '490-535',
        viscosity: '2000-4000',
        ahew: '84 g/eq',
        mixRatio: '45 PHR',
        gardnerColor: '≤ 13',
        features: [
            'Marine Coating',
            'Industrial Coating',
            'Concrete Flooring'
        ]
    },
    {
        id: 'ACP-1004',
        grade: 'ACP-1004',
        category: 'phenalkamines',
        categoryLabel: 'Phenalkamines Hardener',
        amineValue: '290-320',
        viscosity: '20000-50000',
        ahew: '130 g/eq',
        mixRatio: '68 PHR',
        gardnerColor: '≤ 13',
        features: [
            'Marine Coating',
            'Industrial Coating'
        ]
    },
    {
        id: 'ACP-1004 LV',
        grade: 'ACP-1004 LV',
        category: 'phenalkamines',
        categoryLabel: 'Phenalkamines Hardener',
        amineValue: '290-320',
        viscosity: '20000-25000',
        ahew: '130 g/eq',
        mixRatio: '68 PHR',
        gardnerColor: '≤ 13',
        features: [
            'Marine Coating',
            'Industrial Coating'
        ]
    },
    {
        id: 'ACPAmide-1201',
        grade: 'ACPAmide-1201',
        category: 'polyamide',
        categoryLabel: 'Polyamide Hardener',
        amineValue: '230 – 260',
        viscosity: '50000-75000 (40°C)',
        ahew: '240 g/eq',
        mixRatio: '99 PHR',
        gardnerColor: '≤ 10',
        features: [
            'Marine Coatings',
            'Industrial Coatings'
        ]
    },
    {
        id: 'ACPAmide-1202',
        grade: 'ACPAmide-1202',
        category: 'polyamide',
        categoryLabel: 'Polyamide Hardener',
        amineValue: '330 - 360',
        viscosity: '8,000 – 12,000 (40°C)',
        ahew: '124 g/eq',
        mixRatio: '65 PHR',
        gardnerColor: '≤ 9',
        features: [
            'Marine Coatings',
            'Industrial Coatings'
        ]
    },
    {
        id: 'ACPAmide-1202',
        grade: 'ACPAmide-1202',
        category: 'polyamide',
        categoryLabel: 'Polyamide Hardener',
        amineValue: '370 – 400',
        viscosity: '3000 – 6000 (40°C)',
        ahew: '90-100 g/eq',
        mixRatio: '50 PHR',
        gardnerColor: '≤ 9',
        features: [
            'Marine Coatings',
            'Industrial Coatings',
            'Composites',
            'Construction Concrete'
        ]
    },
    {
        id: 'ACPDuct-1101',
        grade: 'ACPDuct-1101',
        category: 'adducts',
        categoryLabel: 'Phenalkamines Adduct',
        amineValue: '160 – 240',
        viscosity: '1000 – 2500',
        ahew: '80 g/eq',
        mixRatio: '85 PHR',
        gardnerColor: '≤ 13',
        features: [
            'Fast Drying'
        ]
    }
];

const categoryMeta = {
    all: {
        tag: 'Complete Range',
        title: 'All Axxiom Chemicals Epoxy Hardeners',
        desc: 'Engineered for compatibility with standard Bisphenol-A (EEW ~190) and Bisphenol-F liquid epoxy resins.'
    },
    phenalkamines: {
        tag: 'CNSL-Based Phenolic Amines',
        title: 'Phenalkamines Hardeners',
        desc: 'Rapid cure at low temperatures, high moisture tolerance, and heavy-duty corrosion protection.'
    },
    polyamide: {
        tag: 'Dimer-Acid Reactive Polyamides',
        title: 'Polyamide Hardeners',
        desc: 'Versatile curing agents providing flexibility, strong adhesion, impact resistance, and extended pot life.'
    },
    adducts: {
        tag: 'Modified Low-Viscosity Adducts',
        title: 'Phenalkamines Adducts',
        desc: 'Solvent-free, low-viscosity curing agents offering fast cure, high gloss, and zero amine blushing.'
    }
};
