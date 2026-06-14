'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { RiMailSendLine } from '@remixicon/react'
import SlideUp from '@/utlits/animations/slideUp'

const Summery: React.FC = () => {
    return (
        <section id="about" className="about-single-area innerpage-single-area">
            <div className="container">
                <div className="row">
                    
                    <div className="col-lg-4">
                        <SlideUp>
                            <div className="about-image-part">
                                <Image 
                                    src="/images/about/profile.png" 
                                    alt="Harend Agency" 
                                    width={400} 
                                    height={400} 
                                    priority
                                    style={{ width: '100%', height: 'auto' }}
                                />
                            </div>
                        </SlideUp>
                    </div>
                    
                    <div className="col-lg-8">
                        <SlideUp>
                            <div className="about-content-part">
                                <h2>
                                    We are Harend, a high-end digital product engineering laboratory.
                                </h2>
                                <p>We operate at the core intersection of conversion-driven user spaces and high-performance technical engineering. Our team specializes in formulating premium brand strategies, building enterprise frontend architectures, and orchestrating comprehensive, pixel-perfect solutions optimized for global scale deployment.</p>
                                <p>Driven by clear methodology and clean development principles, we discard cookie-cutter templates to craft customized web ecosystems that yield absolute digital dominance. From deep technical optimization to sleek interface workflows, we empower visionary enterprises to establish a commanding, authoritative global presence.</p>
                                <div className="hero-btns">
                                    <Link href="/contact" className="theme-btn">
                                        Get In touch<i> <RiMailSendLine size={16} /> </i>
                                    </Link>
                                </div>
                            </div>
                        </SlideUp>
                    </div>
                    
                </div>
            </div>
        </section>
    )
}

export default Summery