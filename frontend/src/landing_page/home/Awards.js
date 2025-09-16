import React from 'react';

function Awards() {
    return ( 
        <div className='container'>
            <div className='row'>
                <div className='col-6'>
                   <img src='images/sub1.jpg' style={{ transform: 'scale(1.4)', transformOrigin: 'top left' }} />

                </div>
                <div className='col-6'>
                    <h1>Potential to be the largest stockbroker in India</h1>
                    <p>More than 2 million of online traders contribute to over 15% of all retail order volumes in:</p>
                    <div className='row'>
                        <div className='col-6'><ul>
                        <li>
                            <p>Futures and Options</p>
                        </li>
                        <li>
                            <p>Commodity derivatives</p>
                        </li>
                        <li>
                            <p>Currency derivatives</p>
                        </li>
                    </ul></div>
                        
                        <div className='col-6'><ul>
                        <li>
                            <p>Stocks & IPOs</p>
                        </li>
                        <li>
                            <p>Direct mutual funds</p>
                        </li>
                        <li>
                            <p>Bonds and Govt. Securities </p>
                        </li>
                    </ul>
                </div><img src='images/pressLogos.png'/>
                    </div>
                    
                </div>
            </div>
        </div>
     );
}

export default Awards;