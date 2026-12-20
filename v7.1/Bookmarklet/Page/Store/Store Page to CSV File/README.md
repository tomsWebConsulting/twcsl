# Store Page to CSV File

### [License][1]

### Synopsis

Save Store Page products to a CSV file.

### Version

  * 0.2.0

#### Squarespace Version

  * 7.1

---

## Quick Install

* Add code from file **[store page to csv file.bookmarklet][2]** as the URL for
  a bookmark in your browser named **TWC Store Page to CSV File**.

## How to Use

* Navigate to a Store Page.

* Use the bookmarklet.

## Extra Columns

In addition to the same columns contained in a standard Squarespace Product
Export CSV file, this code adds the following extra column:

* Categories Paths

  Category paths hierarchy. For products with multiple categories the field is
  comma separated.
  
  Examples
  
    * cyan, magenta, yellow
    
    * red > green > blue, cyan

## Note

Squarespace can not do anything with the extra CSV columns on Import. The extra
fields are purely for needs outside of Squarespace.

## What is a bookmarklet?

Wikipedia has a nice entry on [bookmarklet][3].

## Make a Donation

Please consider [making a donation][4].

## Changes

* **2026-12-19**

  * fixed issue with export not working with store pages with lots of products
  * bumped version to 0.2.0
  
* **2026-08-02**

  * initial version

[1]: https://github.com/tomsWebConsulting/twcsl/blob/main/LICENSE.txt#L1
[2]: store%20page%20to%20csv%20file.bookmarklet#L1
[3]: https://en.wikipedia.org/wiki/Bookmarklet
[4]: https://github.com/tomsWebConsulting/twcsl#make-a-donation
