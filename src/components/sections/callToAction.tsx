'use client'
import React from 'react'
import Link from 'next/link'
import { RiArrowRightUpLine } from '@remixicon/react'
import SlideUp from '@/utlits/animations/slideUp'

const CallToAction: React.FC = () => {
    return (
        <section className="call-to-action-area">
            <div className="container">
                <div className="row">
                    
                    <div className="col-lg-12">
                        <SlideUp>
                            <div className="about-content-part call-to-action-part text-center">
                                <h2>Ready to Transform Your Digital Infrastructure?</h2>
                                <p>Partner with our elite agency network to engineer high-end digital experiences, optimized solutions, and scalable web architectures designed to dominate your market landscape globally.</p>
                                <div className="hero-btns">
                                    <Link href="/contact" className="theme-btn">
                                        Initiate Project <i><RiArrowRightUpLine size={16} /></i>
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

export default CallToAction