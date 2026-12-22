/*!

  summary block horizontal reveal
  
  Version           : 0.1.0
  
  Squarespace
  Version           : 7.1
  
  Dependencies      : Summary Block to Swiper
  
  Copyright         : 2026 Thomas Creedon
                      
                      Tom's Web Consulting < http://www.tomsWeb.consulting/ >
  
  no user serviceable parts below
  
  */
  
( ( ) => {

  // debugger;
  
  const
  
    version = '0.1.0',
    
    s = `
    
      Summary Block Horizontal Reveal v${ version }
      
      License < https://tinyurl.com/s872fb68 >
      
      © 2026 Thomas Creedon
      
      Tom's Web Consulting < http://www.tomsWeb.consulting >
      
      `
      
      .replace ( /^\s+/gm, '' );
      
  console.log ( s );
  
  // globals
  
  {
  
    // initialize twc module
    
    window.twc = window.twc ??= { };
    
    // initialize twc sbts sub-module
    
    twc.sbts = twc.sbts ??= { };
    
    // initialize twc sbts swiper sub-module
    
    twc.sbts.swiper =
    
      twc.sbts.swiper ??= { };
      
    // initialize twc sbts swiper methods sub-module
    
    twc.sbts.swiper.methods =
    
      twc.sbts.swiper.methods ??= { };
      
    // initialize twc sbts swiper parameters sub-module
    
    /*
    
    twc.sbts.swiper.parameters =
    
      twc.sbts.swiper.parameters ??= { };
      
    */
    
    }
    
  const
  
    codeKey = 'twc-sbhr',
    
    options = codeKey
    
      .split ( '-' )
      
      .reduce (
      
        ( obj, key ) => obj?.[ key ],
        
        window
        
        ),
        
    twcSbtsCodeKey = 'twc-sbts',
    
    twcSbtsOptions = twcSbtsCodeKey
    
      .split ( '-' )
      
      .reduce (
      
        ( obj, key ) => obj?.[ key ],
        
        window
        
        ),
        
    loadCallback = ( ) => {
    
      document
      
        .body
        
        .querySelector (
        
          `[ data-sqsp-section ]:has( x-${
          
            twcSbtsCodeKey
            
            } ) .summary-item-list`
            
          )
          
        .insertAdjacentHTML (
        
          'afterbegin',
          
          `
          
            <div class="summary-item twc-sbhr__empty twc-sbhr__empty--placeholder">
            
              </div>
              
            `
          
          );
          
      },
      
    methods = {
    
      afterInit : [
      
        swiper => {
        
          setTimeout (
          
            ( ) => {
            
              swiper.setTranslate (
              
                options.initialTranslateX
                
                -
                
                swiper
                
                  .params
                  
                  .spaceBetween
                  
                );
            
              },
              
              1000
              
            );
            
          },
          
        ],
        
      setTranslate : [
      
        ( swiper, translate ) => {
        
          swiper
          
            .hostEl
            
            .closest (
            
              '[ data-sqsp-section ]'
              
              )
              
            .style
            
            .setProperty (
            
              '--twc-sbhr-scroll-opacity',
              
              Math.min (
              
                Math.max (
                
                  options
                  
                    .initialTranslateX
                    
                  -
                  
                  translate
                  
                  -
                  
                  swiper
                  
                    .params
                    
                    .spaceBetween,
                    
                  0
                  
                  )
                  
                /
                
                200,
                
                1
                
                )
                
              );
              
          },
        
        ],
        
      };
      
  for (
  
    const [ event, functions ]
    
    of
    
    Object.entries ( methods )
    
    ) {
    
      (
      
        twcSbtsOptions
        
          .swiper
          
          .methods
          
          [ event ]
          
          ??=
          
          [ ]
          
        )
        
        .push ( ... functions );
        
      }
      
  window.addEventListener (
  
    'load',
    
    loadCallback
    
    );
    
  } ) ( );
