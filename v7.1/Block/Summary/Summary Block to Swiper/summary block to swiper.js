/*!

  summary block to swiper
  
  Version           : 0.1.0
  
  Squarespace
  Version           : 7.1
  
  Dependencies      : Swiper < https://swiperjs.com/ >
  
  Copyright         : 2026 Thomas Creedon
                      
                      Tom's Web Consulting < http://www.tomsWeb.consulting/ >
  
  no user serviceable parts below
  
  */
  
( ( ) => {

  // debugger;
  
  const
  
    title = 'Summary Block to Swiper',
    
    version = '0.1.0',
    
    s = `
    
      ${ title } v${ version }
      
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
    
    twc.sbts.swiper.parameters =
    
      twc.sbts.swiper.parameters ??= { };
      
    }
    
  const loadCallback =
  
    ( ) => {
    
      const
      
        className = 'swiper',
        
        classNamePrefix =
        
          `${ className }-`,
          
        codeKey = 'twc-sbts',
        
        objectsMerge =
        
          ( obj1, obj2 ) => {
          
            const result = { ...obj1 };
        
            for ( const key in obj2 ) {
            
              const
              
                isPlainObject =
                
                  ( value ) => {
                  
                    const isPlain =
                    
                      value !== null
                      
                      &&
                      
                      typeof value
                      
                      ===
                      
                      'object'
                      
                      &&
                      
                      ! Array.isArray (
                      
                        value
                        
                        );
                        
                    return isPlain;
                    
                    },
                    
                isRecurse =
                
                  Object
                  
                    .prototype
                    
                    .hasOwnProperty
                    
                    .call ( obj2, key )
                    
                    &&
                    
                    isPlainObject (
                    
                      result [ key ]
                      
                      )
                      
                    &&
                    
                    isPlainObject (
                    
                      obj2 [ key ]
                      
                      );
                      
              if ( isRecurse )
              
                result [ key ] =
                
                  objectsMerge (
                  
                    result [ key ],
                    
                    obj2 [ key ]
                    
                    );
                    
                else
                
                  result [ key ] =
                  
                    obj2 [ key ];
                    
              }
          
            return result;
            
            },
            
        options = codeKey
        
          .split ( '-' )
          
          .reduce (
          
            ( obj, key ) => obj?.[ key ],
            
            window
            
            ),
            
        parameters = objectsMerge (
        
          {
          
            freeMode : true,
            
            mousewheel : true,
            
            slidesPerView : 'auto',
            
            spaceBetween : 34
            
            },
            
          options.swiper.parameters
          
          );
          
      document
      
        .body
        
        .querySelectorAll (
        
          `[ data-sqsp-section ]:has( x-${
          
            codeKey
            
            } ) .summary-item-list-container`
            
          )
          
        .forEach (
        
          e => {
          
            const element = e
            
              .querySelector (
              
                '.summary-item-list'
                
                );
              
            e
            
              .classList
              
              .add ( className );
              
            element
            
              .classList
              
              .add (
              
                `${
                
                  classNamePrefix
                  
                  }wrapper`
                  
                );
                
            [
            
              ...
              
              element.children
              
              ]
              
              .forEach (
              
                e => e
                
                  .classList
                  
                  .add (
                  
                    `${
                    
                      classNamePrefix
                      
                      }slide`
                      
                    )
                    
                )
                
            }
            
          );
          
      parameters.on = { };
      
      for (
      
        const [ event, fs ]
        
        of
        
        Object.entries (
        
          options.swiper.methods
          
          )
          
        ) {

          parameters.on [ event ] =
          
            ( ... args ) => {
        
              for ( const f of fs )
              
                f ( ... args );
                
              };
              
          }
          
      new Swiper (
      
        `.${ className }`,
        
        parameters
        
        );
      
      };
      
  window.addEventListener (
  
    'load',
    
    loadCallback
    
    );
    
  } ) ( );
