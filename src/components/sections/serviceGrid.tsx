'use client'
import React, { ReactNode } from 'react'
import { RiGlobalFill, RiPantoneFill, RiQuillPenLine } from '@remixicon/react'
import SlideUp from '@/utlits/animations/slideUp'

const ServiceGrid: React.FC = () => {
    return (
        <section id="services" className="services-area innerpage-single-area">
            <div className="container">
                <div className="container-inner">
                    <div className="row">
                        <div className="col-xl-12 col-lg-12">
                            <SlideUp>
                                <div className="section-title text-center">
                                    <span className="sub-title">Our Expertise</span>
                                    <h2>High-End Digital Solutions</h2>
                                </div>
                            </SlideUp>
                        </div>
                    </div>
                    <div className="row">
                        <Card id={1} icon={<RiGlobalFill size={60} />} title={"Brand Architecture"} description={"Engineering unified and authoritative corporate identities crafted to command market landscapes globally."} />
                        <Card id={2} icon={<RiQuillPenLine size={60} />} title={"Premium Web Systems"} description={"Architecting robust frontend structures and scalable digital interfaces optimized for seamless enterprise performance."} />
                        <Card id={3} icon={<RiPantoneFill size={60} />} title={"Product Experience Design"} description={"Transforming highly complex operational workflows into intuitive, high-converting digital application interfaces."} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ServiceGrid

interface CardProps {
    id: number;
    icon: ReactNode;
    title: string;
    description: string;
}

const Card: React.FC<CardProps> = ({ icon, title, description, id }) => {
    return (
        <div className="col-lg-4 col-md-6">
            <SlideUp delay={id}>
                <div className="service-item">
                    {icon}
                    <h4>{title}</h4>
                    <p>{description}</p>
                </div>
            </SlideUp>
        </div>
    )
}