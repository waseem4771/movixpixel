import React from 'react';

const MarqueeFooter = () => {
  // Text ko repeat kiya jayega taake animation seamless lage
  const marqueeText = "MOVIX PIXEL ";

  // Styles jo inline istemal honge
  const containerStyle = {
    position: 'relative',
    backgroundColor: '#121212',
    color: 'white',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  };

  const glowStyle = {
    position: 'absolute',
    inset: '0px',
    backgroundImage: 'radial-gradient(circle, rgba(96, 165, 250, 0.1) 0%, rgba(18,18,18,0) 60%)',
  };

  const marqueeTextStyle = {
    fontSize: '6rem',
    fontWeight: 'bold',
    fontFamily: 'sans-serif',
    margin: '0 1rem',
    color: 'transparent',
    WebkitTextStroke: '2px rgba(100, 116, 139, 0.8)',
    textStroke: '2px rgba(100, 116, 139, 0.8)',
  };

  const authorWrapperStyle = {
    width: '90%',
    textAlign: 'right',
    paddingRight: '5%', 
  };

  const authorTextStyle = {
    fontFamily: '"Shadows Into Light Two", cursive',
    fontSize: '2.25rem',
    color: '#cbd5e1',
    letterSpacing: '0.1em',
    marginTop: '4rem',
    display: 'inline-block',
  };
  
  return (
    <div style={containerStyle}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Shadows+Into+Light+Two&display=swap');
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-100%); }
          }
          
          .animate-marquee-inline {
            /* === TABDEELI YAHAN HAI === */
            /* Animation ki speed ko 40s se barha kar 60s kar diya gaya hai taake yeh slow ho jaye */
            animation: marquee 60s linear infinite;
            display: flex;
            white-space: nowrap;
          }
        `}
      </style>
      
      <div style={glowStyle}></div>

      <div className="relative z-10 flex flex-col items-center justify-center w-full">
        
        <div className="relative w-full flex overflow-x-hidden">
          <div className="animate-marquee-inline">
            <span style={marqueeTextStyle}>{marqueeText}</span>
            <span style={marqueeTextStyle}>{marqueeText}</span>
            <span style={marqueeTextStyle}>{marqueeText}</span>
            <span style={marqueeTextStyle}>{marqueeText}</span>
          </div>
        </div>

        <div style={authorWrapperStyle}>
          <p style={authorTextStyle}>
            'HASHIM CHAUDHARY'
          </p>
        </div>

      </div>
    </div>
  );
};

export default MarqueeFooter;