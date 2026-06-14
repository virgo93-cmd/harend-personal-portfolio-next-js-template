'use client'
import React, { useState } from 'react'
import Link from 'next/link';
import { RiArrowRightUpLine } from '@remixicon/react'
import SlideUp from '@/utlits/animations/slideUp';
import { projectsData, ProjectItem } from '@/utlits/fackData/projectData';
import Image from 'next/image';

const animations: string[] = ['slideIn', 'fadeIn', 'scaleUp'];

const getRandomAnimation = (): string => {
    const randomIndex = Math.floor(Math.random() * animations.length);
    return animations[randomIndex];
};

interface PortfolioProps {
    className?: string;
}

const Portfolio: React.FC<PortfolioProps> = ({ className = '' }) => {
    const [category, setCategory] = useState<string>('All');
    const [animationClass, setAnimationClass] = useState<string>('');

    const handleCategoryClick = (item: string) => {
        setCategory(item)
        const randomAnimation = getRandomAnimation();
        setAnimationClass(randomAnimation);
    }

    const filteredCategory: string[] = ["All"]
    projectsData.forEach(({ category }) => {
        if (!filteredCategory.includes(category)) {
            filteredCategory.push(category)
        }
    })

    const filteredProjects = category === 'All' ? projectsData : projectsData.filter(image => image.category === category);

    return (
        <section id="portfolio" className={`projects-area ${className}`}>
            <div className="container">
                <div className="container-inner">
                    <div className="row">
                        <div className="col-xl-12 col-lg-12">
                            <SlideUp>
                                <div className="section-title text-center">
                                    <h2>Case Studies & Solutions</h2>
                                    <p>Explore our recent engineering milestones and digital product deployment architecture. We deliver optimized backend structures and intuitive user spaces crafted for industry-leading enterprises globally.</p>
                                </div>
                            </SlideUp>
                        </div>
                    </div>
                    <SlideUp>
                        <ul className="project-filter filter-btns-one justify-content-left pb-15">
                            {filteredCategory.map((item, id) => (
                                <li key={id} onClick={() => handleCategoryClick(item)} className={item === category ? "current" : ""}>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </SlideUp>
                    <div className="row project-masonry-active overflow-hidden">
                        {filteredProjects.map(({ category, id, src, title }) => (
                            <Card key={id} id={id} category={category} src={src} title={title} animationClass={animationClass} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Portfolio

interface CardProps extends Omit<ProjectItem, 'id'> {
    id: number;
    animationClass: string;
}

const Card: React.FC<CardProps> = ({ category, title, src, animationClass, id }) => {
    return (
        <div className={`col-lg-4 col-md-6 item branding game ${animationClass}`}>
            <SlideUp delay={id}>
                <div className="project-item style-two">
                    <div className="project-image">
                        <Image width={383} height={249} sizes='100vw' style={{ width: "100%", height: "auto" }} src={src} alt="Project" />
                        <Link href="/single-project" className="details-btn"><RiArrowRightUpLine /> </Link>
                    </div>
                    <div className="project-content">
                        <span className="sub-title">{category}</span>
                        <h3>{title}</h3>
                    </div>
                </div>
            </SlideUp>
        </div>
    )
}