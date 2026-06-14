import React from 'react'
import Image from 'next/image'
import Marquee from "react-fast-marquee";

const PartnersMarquee: React.FC = () => {
    return (
        <div className="about-content-part-bottom">
            <h2>Trusted by Forward-Thinking Enterprise Brands</h2>
            <div className="company-list">
                <div className="scroller">
                    <div className="scroller__inner">
                        <Marquee>
                            <Image src="/images/client-logos/partner1.png" alt="Partner 1" width={150} height={50} style={{ objectFit: 'contain', marginRight: '40px' }} />
                            <Image src="/images/client-logos/partner2.png" alt="Partner 2" width={150} height={50} style={{ objectFit: 'contain', marginRight: '40px' }} />
                            <Image src="/images/client-logos/partner3.png" alt="Partner 3" width={150} height={50} style={{ objectFit: 'contain', marginRight: '40px' }} />
                            <Image src="/images/client-logos/partner4.png" alt="Partner 4" width={150} height={50} style={{ objectFit: 'contain', marginRight: '40px' }} />
                            <Image src="/images/client-logos/partner5.png" alt="Partner 5" width={150} height={50} style={{ objectFit: 'contain', marginRight: '40px' }} />
                            <Image src="/images/client-logos/partner1.png" alt="Partner 1 Duplicate" width={150} height={50} style={{ objectFit: 'contain', marginRight: '40px' }} />
                        </Marquee>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PartnersMarquee