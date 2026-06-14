'use client'
import React from 'react'
import Link from 'next/link';
import Image from 'next/image';
import { RiTwitterXLine, RiLinkedinFill, RiGithubLine, RiInstagramLine, RiCircleFill, RiArrowRightUpLine } from '@remixicon/react'
import PartnersMarquee from './partnersMarquee';
import SlideUp from '@/utlits/animations/slideUp';

const Hero: React.FC = () => {
    return (
        <section id="about" className="about-area">
            <div className="container">
                <div className="row g-4 align-items-stretch">
                    
                    <div className="col-lg-4 d-flex flex-column justify-content-between">
                        <SlideUp>
                            <div className="about-image-part-standalone text-center mb-15">
                                <Image 
                                    src="/images/about/profile.png" 
                                    alt="Harend Profile" 
                                    width={400} 
                                    height={400} 
                                    priority
                                    style={{ width: "90%", height: "auto", borderRadius: "16px", objectFit: "cover", margin: "0 auto" }}
                                />
                                <div className="bg-circle" style={{ opacity: 0.15, left: "10%", top: "15%" }}></div>
                            </div>
                        </SlideUp>

                        <SlideUp>
                            <div className="about-image-part p-20 flex-grow-1 d-flex flex-column justify-content-center" style={{ background: "rgba(17, 24, 39, 0.65)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", border: "1px solid rgba(255, 255, 255, 0.05)", boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)" }}>
                                <h4 className="mb-5">Harend</h4>
                                <p className="mb-0" style={{ fontSize: "14px", lineHeight: "22px" }}>Fusing strategic design with robust engineering to build high-end digital products.</p>
                                
                                <div className="about-social text-center mt-20">
                                    <ul className="d-flex justify-content-center gap-2">
                                        <li><Link href="#"><RiGithubLine size={18} /></Link></li>
                                        <li><Link href="#"><RiInstagramLine size={18} /></Link></li>
                                        <li><Link href="#"><RiTwitterXLine size={18} /></Link></li>
                                        <li><Link href="#"><RiLinkedinFill size={18} /></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </SlideUp>
                    </div>

                    <div className="col-lg-8">
                        <div className="d-flex flex-column h-100 justify-content-between gap-3">
                            <SlideUp>
                                <div className="about-content-part h-100 d-flex flex-column justify-content-center p-30 mb-0" style={{ background: "rgba(17, 24, 39, 0.65)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", border: "1px solid rgba(255, 255, 255, 0.05)", boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)" }}>
                                    <p className="job"><span>Creative Agency Architecture</span></p>
                                    <h2 className="mt-15 mb-15" style={{ fontSize: "38px", lineHeight: "48px" }}>
                                        Crafting Premium Digital <span>Experiences</span> & High-End Web Solutions.
                                    </h2>
                                    <p className="mb-20" style={{ fontSize: "16px", lineHeight: "28px" }}>
                                        We operate at the intersection of design, technology, and strategy. By transforming complex backend architectures into seamless, high-converting interfaces, we empower forward-thinking brands to scale globally with a commanding digital footprint.
                                    </p>
                                    
                                    <div className="adress-field mb-20">
                                        <ul>
                                            <li className='d-flex align-items-center'>
                                                <i className="me-2"><RiCircleFill size={10} className="text-success" /></i> 
                                                Available for Worldwide Scale Projects
                                            </li>
                                        </ul>
                                    </div>
                                    
                                    <div className="hero-btns mt-5">
                                        <Link href="/contact" className="theme-btn">
                                            Let's Collaborate <i><RiArrowRightUpLine size={16} /></i> 
                                        </Link>
                                    </div>
                                </div>
                            </SlideUp>

                            <SlideUp>
                                <PartnersMarquee />
                            </SlideUp>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Hero