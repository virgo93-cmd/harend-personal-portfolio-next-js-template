'use client'
import React, { useEffect } from 'react';

const BootstrapForBrowser: React.FC = () => {
    useEffect(() => {
        import('bootstrap/dist/js/bootstrap.bundle.min');
    }, []);
    return null;
}

export default BootstrapForBrowser;