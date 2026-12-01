/*!

  footer fixed
  
  License           : < https://tinyurl.com/s872fb68 >
  
  Version           : 0.1.1
  
  Squarespace
  Version           : 7.1
  
  Copyright         : 2026 Thomas Creedon
                      
                      Tom's Web Consulting
                      
                      < http://www.tomsWeb.consulting/ >
  
  */
  
( ( ) => {

  // debugger;
  
  const
  
    title = 'Footer Fixed',
    
    version = '0.1.1',
    
    s = `${ title } v${ version }
    
      License < https://tinyurl.com/s872fb68 >
      
      © 2026 Thomas Creedon
      
      Tom's Web Consulting < http://www.tomsWeb.consulting >`
      
      .replace ( /^\s+/gm, '' );
      
  console.log ( s );
  
  const loadCallback = ( ) => {
  
    const
    
      codeKey = 'twc-ff',
      
      siteWrapperElement = document
      
        .getElementById (
        
          'siteWrapper'
          
          );
          
    siteWrapperElement
    
      .insertAdjacentHTML (
      
        'afterbegin',
        
        `
        
          <div>
          
            </div>
            
          <div>
          
            </div>
            
          `
          
        );
        
    const divElementFirst =
    
      siteWrapperElement
      
        .firstElementChild;
        
    divElementFirst.append (
    
      ...
      
      siteWrapperElement
      
        .querySelectorAll (
        
          [
          
            '.cookie-banner-mount-point',
            
            '#floatingCart',
            
            '#header',
            
            '#page'
            
            ]
            
            .join ( ', ' )
            
          )
          
        );
        
    const divElementLast =
    
      divElementFirst.nextElementSibling;
      
    divElementLast.append (
    
      ...
      
      siteWrapperElement
      
        .querySelectorAll (
        
          [
          
            '#footer-sections',
            
            '.cookie-banner-manager'
            
            ]
            
            .join ( ', ' )
            
          )
          
        );
        
    window.addEventListener (
    
      'resize',
      
      ( ) => {
      
        siteWrapperElement
        
          .style
          
          .setProperty (
          
            `--${ codeKey }-margin-bottom`,
            
            [
            
              ...
              
              divElementLast.children
              
              ]
              
              .map (
              
                e => e
                
                  .getBoundingClientRect ( )
                  
                  .height
                  
                )
                
              .reduce (
              
                (
                
                  accumulator,
                  
                  currentValue
                  
                  ) =>
                  
                    accumulator + currentValue,
                    
                0
                
                )
                
              +
              
              'px'
              
            );
            
        }
        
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
