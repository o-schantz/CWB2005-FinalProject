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

// STEP 1: Intake user selection for citation type
//Selection Processing

//Ver.3 Form Display and Submission Structure
var $selector = $('#typeSelect');
var $citForms = $('#citInputContainer');

//Process type dropdown selection and change displayed form
$selector.change(function() {
    var toEnable = $('option:selected', $selector).data('for'); //returns the data-for value 
    $citForms.children().css('display', 'none'); // hide forms within larger container
    $('#' + toEnable).css('display', 'block'); //concat output of toEnable as id name to display -- data-for should match form id
}).change();

// STEP 2: Accept user input from form 

//Form submission storage and interpretation
//Apply submission event to all forms with shared class citForm

//Variable storing each form through its overall form container class
var $forms = $('.citForm');


//Check required fields
function checkForm(form){
    var emptyError = "Please fill out all required fields";
    var $requiredFields = $('.req').val();
    //console.log($requiredFields);
    if ($requiredFields == ''){
        alert (emptyError);
    };
};

// Call checkForm in HTML when the form is submitted

// Var that stores user input data does not 
var eval = [];

//Check if the added citation already exists in the storage array
function checkArrayToAdd(array, item){
    var index = array.findIndex(x => x.name == item.name);
    if (index === -1){
        array.push(item);
    } //else {
       // alert('This citation has already been created'); 
    //};
};

$forms.each(function(){ //For each element in forms (class selector citForm)
    $(this).on('submit', function(e) { //on form submission
        e.preventDefault(); //prevent default form action
        //alert("form submitted");

        var citData = new FormData(this); //Create object to store form input

         const $requiredFields = $('.req').text();
         //console.log($requiredFields);

        //Check if citation already exists. If not, add to storage array
        checkArrayToAdd(eval,citData);
        //console.log(eval);
    });
});

// STEP 3: Read through user submitted content
// Await user submit button press

function readFormInput(array) {
    $forms.each(function() { //For each form in citForms,
        $aName = $(this).find('[name=aName]').val();
        $bTitle = $(this).find('[name=bTitle]').val();
        $pubName = $(this).find('[name=pubName]').val();
        $pubDate = $(this).find('[name=pubDate]').val();
        $pgNum = $(this).find('[name=pgNum]').val();
        $URL = $(this).find('[name=URL]').val();
        $editon = $(this).find('[name=edition]').val();
        $transEd = $(this).find('[name=transEd]').val();
        $chapter = $(this).find('[name=chapter]').val();
        $aTitle = $(this).find('[name=aTitle]').val();
        $jTitle = $(this).find('[name=jTitle]').val();
        $DOI = $(this).find('[name=DOI]').val();
        $magTitle = $(this).find('[name=magTitle]').val();
        console.log($aName);
    });
};

//
readFormInput(eval);


//From citData object, interpret value, format value, and return generated cit.






//end of document.ready
});