import React from 'react';
function Footer() {
    return (


        <footer className='bg-light'>
            <div class="container mt-5">
                <div class="row">

                    <div class="col-md-6 mb-3">
                        <h5 class="text-uppercase">GNS National Public School</h5>
                        <p>
                            Empowering minds, nurturing future. <br />
                            CBSE Affiliated | Co-Educational | English Medium
                        </p>
                        <p>
                            <i class="bi bi-geo-alt-fill"></i> NH-29, Near XYZ Market, Your City, State - 123456
                        </p>

                    </div>



                    <div class="col-md-6 mb-3">
                        <h5 class="text-uppercase">Connect with Us</h5>
                        <div>

                            <p>
                                <i class="bi bi-telephone-fill"></i> +91-9876543210 <br />
                                <i class="bi bi-envelope-fill"></i> info@gnspublicschool.in
                            </p>
                        </div>
                        <div>
                            <a href="#" class="text-dark me-3"><i class="bi bi-facebook"></i></a>
                            <a href="#" class="text-dark me-3"><i class="bi bi-instagram"></i></a>
                            <a href="#" class="text-dark me-3"><i class="bi bi-youtube"></i></a>
                        </div>
                        {/* <div class="mt-3">
                                <iframe src="https://www.google.com/maps/embed?..." width="100%" height="150" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
                            </div>  */}
                    </div>
                </div>


                <div class="text-center mt-3 border-top pt-3">
                    <small>&copy; 2025 GNS National Public School. All Rights Reserved.</small>
                </div>
            </div>
        </footer>

    );
}

export default Footer;