import React from 'react';

function Pricing() {
    return ( 
        <div className='container'>
            <div className='row'>
                <div className='col-4'>
                    <h1 className='mb-3'>Unbeatable pricing</h1>
                    <p>
                        Pioneering the concept of discount broking and price transparency in India. Flat fees and no hidden charges.
                    </p>
                    <a href='' style={{ textDecoration: "none" }}>
                        See Pricing <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>
                </div>

                <div className='col-2'></div>

                <div className='col-6 mb-5'>
                    <div className='row'>

                        {/* First Pricing Block */}
                        <div className='col p-2  text-center' style={{ transform: 'scale(0.7)', transformOrigin: 'top left' }}>
                            <img src='images/sub2.svg' alt='Sub 2' className='img-fluid mb-2' />
                            <p>Free equity delivery<br />and direct mutual funds</p>
                        </div>

                        {/* Second Pricing Block */}
                        <div className='col p-2 text-center' style={{ transform: 'scale(0.7)', transformOrigin: 'top left' }}>
                            <img src='images/sub3.svg' alt='Sub 3' className='img-fluid mb-2' />
                            <p>Intraday and<br />F&O</p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;
