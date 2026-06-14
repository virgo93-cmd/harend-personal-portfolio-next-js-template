import Link from 'next/link'
import React from 'react'
import { menuList } from '@/utlits/fackData/menuList'

const Footer: React.FC = () => {
    const year = new Date().getFullYear()
    return (
        <footer className="main-footer">
            <div className="footer-bottom pt-50 pb-40">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="copyright-text">
                                <p>
                                    Copyright @{year}, <Link href="/">Harend</Link> All
                                    Rights Reserved.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="copyright-text extra-copyright">
                                <ul className="d-flex justify-content-lg-end justify-content-center gap-4 list-unstyled mb-0" style={{ flexWrap: "wrap" }}>
                                    {menuList.map(({ id, label, path }) => (
                                        <li key={id}>
                                            <Link href={path} style={{ color: "var(--main-color)", fontSize: "14px", transition: "0.3s" }}>
                                                {label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer