// Test format
// const exampleInput = 'input';
// console.log(`"${exampleInput}" becomes "${functionTitle(exampleInput)}"`);

// Input Formatting Functions
// Trim
function trimStartEnd(str) {
    let strTrimEnd= str.trimEnd();
    let strStartEndTrimmed= strTrimEnd.trimStart();
    return strStartEndTrimmed;
}
// Test Trim -- working ️✅

// Title case
function makeTitleCase(str) {
    let strTrimmed = trimStartEnd(str);
  return strTrimmed.replace(
    /\w\S*/g, //regexp: \w -- match word chars, \S* -- match whitespace chars, /g -- global flag to match all in input
    text => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase()
  );
}
// Test Title Case -- working ️✅

// Quotation wrap
function quoteWrap(str) {
    let wrappedStr = ""+str+"";
    return wrappedStr;
}
// Test Quotation wrap -- working but may need review ⚠️

// Parenthesis wrap
function parenWrap(str) {
    let wrappedStr = "(" + str + ")";
    return wrappedStr;
}
// Test Parenthesis wrap -- working ️✅

//Check that the DOM has loaded
$(document).ready( 
function () { 

//Selection Processing

//Style selection
//Create unassigned variable to store style 
//Check style as either authorDate or notesBib
var citFormat;

//Access buttons
//var authorDateBtn = document.getElementById("aD"); //final project scope trim
var notesBibBtn = document.getElementById("nB");

//Assign style format based on button selection
/* function changeFormat(event){
    var target = event.target;
    if (target.id === 'aD'){
        document.getElementById("styleOutput").innerHTML = "Style has been changed to author-date";
        citFormat === "authorDate";
    } else if (target.id === 'nB') {
        document.getElementById("styleOutput").innerHTML = "Style has been changed to notes and bibliography";
        citFormat === "notesBib";
    }
}

//Change style format and display message on button click
//authorDateBtn.addEventListener("click", changeFormat);
//notesBibBtn.addEventListener("click", changeFormat);
*/

//Ver.3 Form Display and Submission Structure
var $selector = $('#typeSelect');
var $citForms = $('#citInputContainer');

//Process type dropdown selection and change displayed form
$selector.change(function() {
    var toEnable = $('option:selected', $selector).data('for'); //returns the data-for value 
    $citForms.children().css('display', 'none'); // hide forms within larger container
    $('#' + toEnable).css('display', 'block'); //concat output of toEnable as id name to display -- data-for should match form id
}).change();

//Form submission storage and interpretation
//Apply submission event to all forms with shared class citForm
var $forms = $('.citForm');


const eval = [];
$forms.each(function(){ //For each element in forms (class selector citForm)
    $(this).on('submit', function(e) { //on form submission
        e.preventDefault(); //prevent default form action
        //alert("form submitted");

        var citData = new FormData(this); //Create object to store form input'

         const $requiredFields = $('.req').text();
         //console.log($requiredFields);

        //Check if citation already exists. If not, add to storage array
        checkArrayToAdd(eval,citData);
        //console.log(eval);
    });
});

//Check if the added citation already exists in the storage array
function checkArrayToAdd(array, item){
    var index = array.findIndex(x => x.name == item.name);
    if (index === -1){
        array.push(item);
    } //else {
       // alert('This citation has already been created'); 
    //};
};

//Check required fields
function checkForm(form){
    var emptyError = "Please fill out all required fields";
    var $requiredFields = $('.req').val();
    //console.log($requiredFields);
    if ($requiredFields === ''){
        alert (emptyError);
    };
};


//From citData object, interpret value, format value, and return generated cit.






//end of document.ready
});

