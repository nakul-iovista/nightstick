/*********************** Custom JS for Boost AI Search & Discovery  ************************/
console.log('boost-sd-custom.js');

const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const prePend = 'pf_rs4_'

const max_lumens = urlParams.get(prePend + 'max_lumens');  // Get the value of the 'name' parameter
const age = urlParams.get('age');    // Get the value of the 'age' parameter
if(max_lumens) {
    var low_lumens = max_lumens.split(":")[0];
    console.log('Lumens: ' + max_lumens);  
    console.log('Low Lumens: ' + low_lumens);
}
if(queryString == ''){
  console.log(queryString);  // Output:  ?param1=value1&param2=value2 (example)
}


/* ProductList.prototype.afterRender = function() {
   console.log('product list');
    // The product list data returned from API
    var data = this.data;

    // Insert your custom code here to handle the product list
    console.log(data);
  // Start with the toolbar label
    var itemHtml = '<span>' + boostPFSThemeConfig.label.toolbar_viewas + '</span>';

    // Insert your custom code here


    // Return the compiled HTML
    return itemHtml;
}; */


/*Filter.prototype.afterRender = function(data) {
  console.log('filter');
    // Define totalProduct based on the number of products returned
    var totalProduct = data.total_product + '<span> ' + boostPFSThemeConfig.label.items_with_count_other + '</span>';
    
    // Check if there's exactly one product and update totalProduct accordingly
    if (data.total_product == 1) {
        totalProduct = data.total_product + '<span> ' + boostPFSThemeConfig.label.items_with_count_one + '</span>';
    }

    // Update the HTML of the .boost-pfs-filter-total-product element with totalProduct
    jQ('.boost-pfs-filter-total-product').html(totalProduct);
};*/

// For Toolbar - Build Display type
/*
ProductDisplayType.prototype.compileTemplate = function() {
    // Start with the toolbar label
    var itemHtml = '<span>' + boostPFSThemeConfig.label.toolbar_viewas + '</span>';

    // Insert your custom code here
    //...

    // Return the compiled HTML
    return itemHtml;
};
*/

