export interface FeatureItem {
    id: number;
    feature: string;
    unable: boolean;
}

export interface PriceItem {
    id: number;
    title: string;
    price: string;
    sortInfo: string;
    features: FeatureItem[];
}

export const priceData: PriceItem[] = [
    {
        id: 1,
        title: "SaaS MVP Development",
        price: "1,499",
        sortInfo: "Perfect for validating core workflows <br> and micro-services.",
        features: [
            {
                id: 1,
                feature: "Modular Backend Framework",
                unable: false
            },
            {
                id: 2,
                feature: "Custom Relational Database",
                unable: false
            },
            {
                id: 3,
                feature: "Responsive Frontend Architecture",
                unable: false
            },
            {
                id: 4,
                feature: "Real-time Traffic Optimization",
                unable: true
            },
            {
                id: 5,
                feature: "24/7 Dedicated Infrastructure Support",
                unable: true
            }
        ]
    },
    {
        id: 2,
        title: "Enterprise Architecture",
        price: "3,899",
        sortInfo: "Engineered for high-volume data payloads <br> and intensive automation.",
        features: [
            {
                id: 1,
                feature: "Modular Backend Framework",
                unable: false
            },
            {
                id: 2,
                feature: "Custom Relational Database",
                unable: false
            },
            {
                id: 3,
                feature: "Responsive Frontend Architecture",
                unable: false
            },
            {
                id: 4,
                feature: "Real-time Traffic Optimization",
                unable: false
            },
            {
                id: 5,
                feature: "24/7 Dedicated Infrastructure Support",
                unable: true
            }
        ]
    },
    {
        id: 3,
        title: "Custom High-Frequency Systems",
        price: "7,500",
        sortInfo: "Tailored high-performance algorithms <br> and maximum server throughput.",
        features: [
            {
                id: 1,
                feature: "Modular Backend Framework",
                unable: false
            },
            {
                id: 2,
                feature: "Custom Relational Database",
                unable: false
            },
            {
                id: 3,
                feature: "Responsive Frontend Architecture",
                unable: false
            },
            {
                id: 4,
                feature: "Real-time Traffic Optimization",
                unable: false
            },
            {
                id: 5,
                feature: "24/7 Dedicated Infrastructure Support",
                unable: false
            }
        ]
    }
];