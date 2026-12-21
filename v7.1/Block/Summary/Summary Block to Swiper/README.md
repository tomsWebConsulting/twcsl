# Summary Block to Swiper

### [License][1]

### Synopsis

Apply a swiper effect to Summary Blocks.

### Version

  * 0.1.0

#### Squarespace Version

  * 7.1

#### Dependencies

  * [Squarespace plan][2] that supports [JavaScript][3].
  
  * [Swiper][4]

---

## Install Options

* CDN Hosted

  Use this option for the quickest way to install this effect (files hosted
  externally on the [jsDelivr][5], a [CDN][6])
  
  * Options
  
    * Page Specific
    
      Use this option when you want to have this effect on only one Page.
      
      * Optional, add code from file **[summary block to swiper
        options.html][7]** to Page Settings > Advanced >
        Page Header Code Injection for the Page. Read the code for instructions
        within.
        
      * Add the following code to Page Settings > Advanced >
        Page Header Code Injection for the Page.
        
        ```html
        <!-- begin TWC Summary Block to Swiper -->
        
          <link href="https://cdn.jsdelivr.net/npm/swiper/swiper-bundle.min.css" rel="stylesheet"/>
          
          <script src="https://cdn.jsdelivr.net/npm/swiper/swiper-bundle.min.js"></script>
          
          <!-- License < https://github.com/tomsWebConsulting/twcsl/blob/main/LICENSE.txt#L1 > -->
          
          <link href="https://cdn.jsdelivr.net/gh/tomsWebConsulting/twcsl@35e96ad73c4792a953e6bc574a539a7e3ab000f8/v7.1/Block/Summary/Summary%20Block%20to%20Swiper/summary%20block%20to%20swiper.min.css" rel="stylesheet" type="text/css">
          
          <script src="https://cdn.jsdelivr.net/gh/tomsWebConsulting/twcsl@35e96ad73c4792a953e6bc574a539a7e3ab000f8/v7.1/Block/Summary/Summary%20Block%20to%20Swiper/summary%20block%20to%20swiper.min.js"></script>
          
          <!-- end TWC Summary Block to Swiper -->
          
        ```
        
        Refer to [Inject code to a specific page][8] for details.
        
    * Site-wide
    
      Use this option when you want to have this effect on all Pages.
      
      * Optional, add code from file **[summary block to swiper
        options.html][7]** to Website > Pages > Custom Code > Code Injection >
        FOOTER. Read the code for instructions within.
        
      * Add the following code to Website > Pages > Custom Code >
        Code Injection > FOOTER.
        
        ```html
        <!-- begin TWC Summary Block to Swiper -->
        
          <link href="https://cdn.jsdelivr.net/npm/swiper/swiper-bundle.min.css" rel="stylesheet"/>
          
          <script src="https://cdn.jsdelivr.net/npm/swiper/swiper-bundle.min.js"></script>
          
          <!-- License < https://github.com/tomsWebConsulting/twcsl/blob/main/LICENSE.txt#L1 > -->
          
          <link href="https://cdn.jsdelivr.net/gh/tomsWebConsulting/twcsl@35e96ad73c4792a953e6bc574a539a7e3ab000f8/v7.1/Block/Summary/Summary%20Block%20to%20Swiper/summary%20block%20to%20swiper.min.css" rel="stylesheet" type="text/css">
          
          <script src="https://cdn.jsdelivr.net/gh/tomsWebConsulting/twcsl@35e96ad73c4792a953e6bc574a539a7e3ab000f8/v7.1/Block/Summary/Summary%20Block%20to%20Swiper/summary%20block%20to%20swiper.min.js"></script>
          
          <!-- end TWC Summary Block to Swiper -->
          
        ```
        
      * Refer to [Add code to the header and footer][9] for details.
      
* On-site

  Use this option to install the full code of this effect (files hosted on your
  site).
  
  * Page Specific
  
    Use this option when you want to have this effect on only one Page.
    
    * Optional, add code from file **[summary block to swiper
      options.html][7]** to Page Settings > Advanced >
      Page Header Code Injection for the Page. Read the code for instructions
      within.
      
    * Add code from file **[summary block to swiper.html][10]** to
      Page Settings > Advanced > Page Header Code Injection for the Page.
      
    * Refer to [Inject code to a specific page][8] for details.
    
  * Site-wide
  
    Use this option when you want to have this effect on all Pages.
    
    * Optional, add code from file **[summary block to swiper
      options.html][7]** to Page Settings > Advanced >
      Page Header Code Injection for the Page. Read the code for instructions
      within.
      
    * Add code from file **[summary block to swiper.html][10]** to Website >
      Pages > Custom Code > Code Injection > FOOTER.
      
    * Refer to [Add code to the header and footer][9] for details.

## How to Use

* Add a **Classic Editor Section** or edit an existing one.

* Add a **Code Block** or edit an existing one. Set the **Content** to the
  following.
  
  ```html
  <x-twc-sbts></x-twc-sbts>
  ```

* Add a **Summary Block** or edit an existing one.

* Set **Layout** to **List**.

## Make a Donation

Please consider [making a donation][11].

## Changes

<!-- * **2026-06-09**

  * fixed issue with redirected atc button adding product to cart
  * bumped version to 0.8.2
  -->
* **2026-12-20**

  * initial version (commit 35e96ad73c4792a953e6bc574a539a7e3ab000f8)

[1]: https://github.com/tomsWebConsulting/twcsl/blob/main/LICENSE.txt#L1
[2]: https://www.squarespace.com/pricing
[3]: https://en.wikipedia.org/wiki/JavaScript
[4]: https://swiperjs.com/
[5]: https://www.jsdelivr.com/
[6]: https://en.wikipedia.org/wiki/Content_delivery_network
[7]: summary%20block%20to%20swiper%20options.html#L1
[8]: https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection#h_01M2NCWRV1T972AWVEYDK081M9
[9]: https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection#h_01M2NCWRTZYTHPBF2AK5BDSRVP
[10]: summary%20block%20to%20swiper.html#L1
[11]: https://github.com/tomsWebConsulting/twcsl#make-a-donation
