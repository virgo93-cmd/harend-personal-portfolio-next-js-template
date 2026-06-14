export interface ProjectItem {
    id: number;
    src: string;
    category: string;
    title: string;
}

export const projectsData: ProjectItem[] = [
    {
        id: 1,
        src: "/images/projects/work1.jpg",
        category: "Web Architecture",
        title: "Enterprise E-Commerce Infrastructure Deployment",
    },
    {
        id: 2,
        src: "/images/projects/work2.jpg",
        category: "System Automation",
        title: "High-Frequency Real-Time Trading Bot",
    },
    {
        id: 3,
        src: "/images/projects/work3.jpg",
        category: "Product Engineering",
        title: "Geofenced Automated Attendance Management Ecosystem",
    },
    {
        id: 4,
        src: "/images/projects/work4.jpg",
        category: "Optimization",
        title: "High-Performance Web Core Vitals Acceleration",
    },
    {
        id: 5,
        src: "/images/projects/work3.jpg",
        category: "Web Architecture",
        title: "Scalable Multi-Tenant Point of Sale System",
    },
    {
        id: 6,
        src: "/images/projects/work4.jpg",
        category: "Optimization",
        title: "Privacy-Compliant Consent Data Framework"
    }
];