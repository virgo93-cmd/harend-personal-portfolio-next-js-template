import Image from 'next/image'
import React from 'react'

const SingleProject: React.FC = () => {
    return (
        <div className="single-project-page-design">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12 text-center pb-30">
                        <p>SYSTEM ARCHITECTURE - NEXUS LABS</p>
                        <h1>High-Performance Infrastructure<br />
                            for Next-Gen Enterprise</h1>
                    </div>
                </div>
            </div>
            <div className="single-project-image">
                <Image width={1095} height={1072} sizes='100vw' style={{width:"100%", height:"auto"}} src={"/images/projects/single-project.jpg"} alt="image" />
            </div>
            <div className="container pt-30">
                <div className="row">
                    <div className="col-lg-4">
                        <div className="single-project-page-left">
                            <div className="single-info">
                                <p>Year</p>
                                <h3>2026</h3>
                            </div>
                            <div className="single-info">
                                <p>Client</p>
                                <h3>Nexus Labs Inc</h3>
                            </div>
                            <div className="single-info">
                                <p>Services</p>
                                <h3>System Architecture</h3>
                            </div>
                            <div className="single-info">
                                <p>Project</p>
                                <h3>Enterprise</h3>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-8">
                        <div className="single-project-page-right">
                            <h2>
                                Project Overview
                            </h2>
                            <p>We engineered a highly secure, distributed web infrastructure designed to process intensive transactional payloads with zero latency bottlenecks. By refactoring the legacy architecture into modular, containerized application environments, the platform achieved massive operational throughput and robust computing speed.</p>
                            <p>The solution features tailored backend communication protocols and dynamic system caching frameworks. This deployment allows the enterprise ecosystem to maintain solid data consistency and fluid front-facing interfaces under high demand, establishing complete digital authority and technological scalability.</p>
                        </div>
                    </div>
                </div>
                <div className="row pt-30">
                    <div className="col-lg-6">
                        <div className="single-image">
                            <Image width={633} height={679} sizes='100%' style={{width:"100%", height:"auto"}} src={"/images/projects/single-project1.jpg"} alt="gallery" />
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="single-image">
                            <Image width={633} height={679} sizes='100%' style={{width:"100%", height:"auto"}} src={"/images/projects/single-project2.jpg"} alt="gallery" />
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="single-image">
                            <Image width={633} height={679} sizes='100%' style={{width:"100%", height:"auto"}} src={"/images/projects/single-project3.jpg"} alt="gallery" />
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="single-image">
                            <Image width={633} height={679} sizes='100%' style={{width:"100%", height:"auto"}} src={"/images/projects/single-project4.jpg"} alt="gallery" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SingleProject