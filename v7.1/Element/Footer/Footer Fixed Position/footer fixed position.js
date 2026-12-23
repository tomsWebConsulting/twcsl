( ( ) => {

  // debugger;
  
  /*!
  
    footer fixed position
    
    License           : < https://tinyurl.com/s872fb68 >
    
    Version           : 0.1.0
    
    Squarespace
    Version           : 7.1
    
    Copyright         : 2026 Thomas Creedon
                        
                        Tom's Web Consulting
                        
                        < http://www.tomsWeb.consulting/ >
    
    no user serviceable parts below
    
    */
    
  const
  
    title = 'Footer Fixed Position',
    
    version = '0.1.0',
    
    s = `${ title } v${ version }
    
      License < https://tinyurl.com/s872fb68 >
      
      © 2026 Thomas Creedon
      
      Tom's Web Consulting < http://www.tomsWeb.consulting >`
      
      .replace ( /^\s+/gm, '' );
      
  console.log ( s );
  
  const loadCallback = ( ) => {
  
    const
    
      codeKey = 'twc-ffp',
      
      resizeCallback = ( ) => {
      
        document
        
          .body
          
          .querySelector ( '#page' )
          
          .style
          
          .setProperty (
          
            `--${ codeKey }-margin-bottom`,
            
            document
            
              .body
              
              .querySelector (
              
                `#${ codeKey }`
                
                )
                
              .getBoundingClientRect ( )
              
              .height
              
              +
              
              'px'
              
            );
            
        },
        
      siblingElementsNextGet = (
      
        elementStart,
        
        includeSelf = false
        
        ) => {
        
          const siblingElements = [ ];
      
          let node =
          
            includeSelf
            
            ?
            
            elementStart
            
            :
            
            elementStart
            
              ?.nextElementSibling;
              
          while ( node ) {
          
            siblingElements
            
              .push ( node );
              
            node =
            
              node.nextElementSibling;
              
            }
            
          return siblingElements;
          
          },
          
      siteWrapperElement = document
      
        .getElementById (
        
          'siteWrapper'
          
          ),
          
      siblingNextElements =
      
        siblingElementsNextGet (
        
          siteWrapperElement
          
            .querySelector (
            
              '#footer-sections'
              
              ),
              
          true
          
          );
          
    siteWrapperElement
    
      .insertAdjacentHTML (
      
        'beforeend',
        
        `
        
          <div id="${ codeKey }">
          
            </div>
            
          `
          
        );
        
    const fixedElement =
    
      siteWrapperElement
      
        .querySelector (
        
          `#${ codeKey }`
          
          );
          
    siblingNextElements.forEach (
    
      e =>
      
        fixedElement.appendChild ( e )
        
      );
      
    window.addEventListener (
    
      'resize',
      
      resizeCallback
      
      );
      
    window.dispatchEvent (
    
      new Event ( 'resize' )
      
      );
      
    };
    
  window.addEventListener (
  
    'load',
    
    loadCallback
    
    );
    
  } ) ( );
