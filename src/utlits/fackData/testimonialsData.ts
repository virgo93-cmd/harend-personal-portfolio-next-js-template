export interface TestimonialItem {
    id: number;
    name: string;
    position: string;
    src: string;
    review: string;
}

export const testimonialsData: TestimonialItem[] = [
    {
        id: 1,
        name: "Alexander Wright",
        position: "Chief Technology Officer",
        src: "/images/testimonials/author1.jpg",
        review: "The technical architecture delivered by Harend completely refactored our legacy trading workflows. Their mastery in building highly scalable, zero-latency system infrastructures gave our business enterprise an absolute market advantage."
    },
    {
        id: 2,
        name: "Sarah Jenkins",
        position: "VP of Product Engineering",
        src: "/images/testimonials/author2.jpg",
        review: "Working with Harend was a masterclass in clean code and system optimization. They transformed our fragmented digital interfaces into a high-converting, robust web ecosystem that handles massive transactional spikes effortlessly."
    },
    {
        id: 3,
        name: "Marcus Thorne",
        position: "Managing Director",
        src: "/images/testimonials/author1.jpg",
        review: "Harend combines premium conversion strategies with solid frontend engineering. Their data-driven approach to system scaling minimized our server overhead while drastically increasing our user experience performance globally."
    },
    {
        id: 4,
        name: "Elena Rostova",
        position: "Head of Infrastructure",
        src: "/images/testimonials/author2.jpg",
        review: "The modular development principles and custom backend integrations engineered by Harend provided our digital properties with complete technical dominance. Secure, pixel-perfect, and exceptionally optimized."
    }
];