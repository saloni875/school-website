import React from 'react';
import './HeroSection.css';
function HeroSection() {
    return (
        <>

            <div className="hero-section d-flex align-items-center">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6 text-center text-md-start">
                            <h1 className="display-5 fw-bold text-primary">Practical Teaching &</h1>
                            <h1 className="display-5 fw-bold text-warning">Social Development</h1>
                            <p className="lead mt-3">
                                We aim at success by creating skills necessary for kids to enrich & empower in studies & sports.
                            </p>
                            <button className="btn btn-dark mt-3">Learn More</button>
                        </div>
                        <div className="col-md-6 text-center">
                            <img
                                src="/image/Classroom-thegem-blog-default.png.webp"
                                alt="Kids Group"
                                className="img-fluid rounded"
                            />
                        </div>
                    </div>
                </div>

            </div>
            <div className='container mt-5'>
                <h1 className=' mt-5 text-centre' >OUR STUDENT ARE HAVING AN AWESOME TIME !</h1>
            </div>
        </>
    );
}

export default HeroSection;