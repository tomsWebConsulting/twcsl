# Footer Fixed Position

### [License][1]

### Synopsis

Fix the Footer at the bottom of the viewport using postion : fixed technique.

### Version

  * 0.1.0-development.0

#### Squarespace Version

  * 7.1

#### Dependencies

  * [Squarespace plan][2] that supports [JavaScript][3].

---

## Install Options

* CDN Hosted

  Use this option for the quickest way to install this effect (files hosted
  externally on the [jsDelivr][4], a [CDN][5])
  
  * Options
  
    * Page Specific
    
      Use this option when you want to have this effect on only one Page.
      
      * Add the following code to Page Settings > Advanced >
        Page Header Code Injection for the Page. Refer to [Inject code to a
        specific page][6] for details.
        
        ```html
        <!-- begin TWC Footer Fixed Position -->
        
          <!-- License < https://github.com/tomsWebConsulting/twcsl/blob/main/LICENSE.txt#L1 > -->
          
          <link href="https://cdn.jsdelivr.net/gh/tomsWebConsulting/twcsl@f52ec6889573e88c914a7c315e7759f928dee464/v7.1/Element/Footer/Footer%20Fixed%20Position/footer%20fixed%20position.min.css" rel="stylesheet" type="text/css">
          
          <script src="https://cdn.jsdelivr.net/gh/tomsWebConsulting/twcsl@f52ec6889573e88c914a7c315e7759f928dee464/v7.1/Element/Footer/Footer%20Fixed%20Position/footer%20fixed%20position.min.js"></script>
          
          <!-- end TWC Footer Fixed Position -->
          
        ```
        
    * Site-wide
    
      Use this option when you want to have this effect on all Pages.
      
      * Add the following code to Website > Pages > Website Tools >
        Custom Code > Code Injection > FOOTER. Refer to [Add code to the header
        and footer][7] for details.
        
        ```html
        <!-- begin TWC Footer Fixed Position -->
        
          <!-- License < https://github.com/tomsWebConsulting/twcsl/blob/main/LICENSE.txt#L1 > -->
          
          <link href="https://cdn.jsdelivr.net/gh/tomsWebConsulting/twcsl@f52ec6889573e88c914a7c315e7759f928dee464/v7.1/Element/Footer/Footer%20Fixed%20Position/footer%20fixed%20position.min.css" rel="stylesheet" type="text/css">
          
          <script src="https://cdn.jsdelivr.net/gh/tomsWebConsulting/twcsl@f52ec6889573e88c914a7c315e7759f928dee464/v7.1/Element/Footer/Footer%20Fixed%20Position/footer%20fixed%20position.min.js"></script>
          
          <!-- end TWC Footer Fixed Position -->
          
        ```

* On-site

  Use this option to install the full code of this effect (files hosted on your
  site).
  
  * Page Specific
  
    Use this option when you want to have this effect on only one Page.
    
    * Add code from file **[footer fixed position.html][8]** to Page Settings >
      Advanced > Page Header Code Injection for the Page. Refer to [Inject code
      to a specific page][6] for details.
      
  * Site-wide
  
    Use this option when you want to have this effect on all Pages.
    
    * Add code from file **[footer fixed position.html][8]** to Website > Pages >
      Custom Code > Code Injection > FOOTER. Refer to [Add code to the header
      and footer][7] for details.

## Make a Donation

Please consider [making a donation][9].

## Changes

<!-- * **2026-12-09**

  * fixed issue with page content not scrolling
  * fixed issue with footer being under page content
  * bumped version to 0.2.0-development.0 (commit f52ec6889573e88c914a7c315e7759f928dee464)  
  -->
* **2026-12-14**

  * initial version (commit 367ab308fccfa96c3959a13487295993e8de1848)

[1]: https://github.com/tomsWebConsulting/twcsl/blob/main/LICENSE.txt#L1
[2]: https://www.squarespace.com/pricing
[3]: https://en.wikipedia.org/wiki/JavaScript
[4]: https://www.jsdelivr.com/
[5]: https://en.wikipedia.org/wiki/Content_delivery_network
[6]: https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection#h_01M2NCWRV1T972AWVEYDK081M9
[7]: https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection#h_01M2NCWRTZYTHPBF2AK5BDSRVP
[8]: footer%20fixed%20position.html#L1
[9]: https://github.com/tomsWebConsulting/twcsl#make-a-donation
