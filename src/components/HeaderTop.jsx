import React from 'react';

function HeaderTop() {
    return (
        <>
            <div className="bg-dark text-light py-2">
                <div className="container d-flex justify-content-between">
                    <div>
                        <small>📧 info@example.com | 📞 688 678 8903</small>
                    </div>
                    <div>
                        <a href="#" className="text-light me-2">LinkedIn</a>
                        <a href="#" className="text-light me-2">Facebook</a>
                        <a href="#" className="text-light me-2">Instagram</a>
                    </div>
                </div>
            </div>
        </>
    );
}

export default HeaderTop;