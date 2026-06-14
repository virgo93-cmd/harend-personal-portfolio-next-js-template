'use client'
import React from 'react'
import { RiBriefcaseLine, RiBookLine } from '@remixicon/react'
import SlideUp from '@/utlits/animations/slideUp'

const Resume: React.FC = () => {
    return (
        <section id="resume" className="resume-area">
            <div className="container">
                <div className="resume-items">
                    <div className="row g-4">
                        
                        <div className="col-xl-6 col-md-6">
                            <div className="single-resume h-100">
                                <h2>Experience</h2>
                                <div className="experience-list mt-30">
                                    <Card 
                                        year={'2024 - Present'} 
                                        title={'Lead Solutions Architect'} 
                                        institution={'Harend Digital Labs'} 
                                        icon={<RiBriefcaseLine size={18} />} 
                                    />
                                    <Card 
                                        year={'2022 - 2024'} 
                                        title={'Senior Full-Stack Engineer'} 
                                        institution={'Nexus Automation Corp'} 
                                        icon={<RiBriefcaseLine size={18} />} 
                                    />
                                    <Card 
                                        year={'2020 - 2022'} 
                                        title={'Digital Product Designer'} 
                                        institution={'Vertex Creative Studio'} 
                                        icon={<RiBriefcaseLine size={18} />} 
                                    />
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-xl-6 col-md-6">
                            <div className="single-resume h-100">
                                <h2>Education</h2>
                                <div className="experience-list mt-30">
                                    <Card 
                                        year={'2016 - 2020'} 
                                        title={'B.Sc. in Computer Science & Engineering'} 
                                        institution={'Advanced Tech University'} 
                                        icon={<RiBookLine size={18} />} 
                                    />
                                    <Card 
                                        year={'2019'} 
                                        title={'Human-Computer Interaction Certification'} 
                                        institution={'Interaction Design Institute'} 
                                        icon={<RiBookLine size={18} />} 
                                    />
                                    <Card 
                                        year={'2018'} 
                                        title={'Systems Architecture Intelligence'} 
                                        institution={'Global Engineering Academy'} 
                                        icon={<RiBookLine size={18} />} 
                                    />
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Resume

interface CardProps {
    year: string;
    title: string;
    institution: string;
    icon: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ year, title, institution, icon }) => {
    return (
        <SlideUp>
            <div className="resume-item">
                <div className="icon">
                    {icon}
                </div>
                <div className="content">
                    <span className="years">{year}</span>
                    <h4>{title}</h4>
                    <span className="company">{institution}</span>
                </div>
            </div>
        </SlideUp>
    )
}