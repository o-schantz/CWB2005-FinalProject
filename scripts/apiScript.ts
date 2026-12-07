console.log("hello world");

// https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Sending_forms_through_JavaScript


//https://code.visualstudio.com/docs/typescript/typescript-transpiling -- run npx tsc from directory holding tsconfig.json

// Global namespace 
var form = document.querySelector("#formToAPI");
var submitBtn = document.querySelector(".submit");

//Class for validation
// https://stackoverflow.com/questions/783818/how-do-i-create-a-custom-error-in-javascript
function CustomError (message: string){
    this.name = "CustomError";
    this.message = message || " "; //message or empty string
    var error = new Error(this.message); //Create a new variable within the function that creates an error with message
    error.name = this.name; //name of the error var is the name value of parameter
    this.stack = error.stack;
}
CustomError.prototype = Object.create(Error.prototype); //Create a new object using the prototype of CustomError to structure the object


//Await user input before evaluating data and sending to API

// https://stackoverflow.com/questions/51374649/using-async-functions-to-await-user-input-from-onclick

// Handler function to wait for some action until the user clicks the submit button
/*
async function waitListener(element, listenerName) {
    return new Promise(function (resolve, reject) {
        var listener = event => {
            element.removeEventListener(listenerName, listener); //Removes event listener previous registered with addEventListener
            resolve(event);
        };
    //Add event listener after removal
    element.addEventListener(listenerName, listener);
    });
}

await waitListener (submitBtn, "click")
.then(e=>{
    console.log("After wait listener");
});
*/

// https://www.freecodecamp.org/news/how-to-submit-a-form-with-javascript/

//Intake data from form
form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const id = document.querySelector("#idInput");

    //TypeScript handling to determine whether the field is empty -- needs different approach
    if (id.textContent === " ") {
        alert ("ID field is empty. Please enter a value and click submit");
    } else {
        alert ("This form has been successfully submitted"); //Structured for testing
    }
})

//Set up API integration
// https://scholar-sidekick.com/docs
// https://www.scrapingbee.com/blog/a-javascript-developers-guide-to-curl/

// https://github.com/node-fetch/node-fetch/issues/1027
//import fetch from "node-fetch"; //Getting a Cannot Find Module error -- not needed on Node 18+ and using v26.14.0

// Could use new Request(URL) with headers?
const request = await fetch("https://scholar-sidekick.com/api/format", { //Wait for the fetch API to return a value from the endpoint URL
    method: "POST",
    headers: {
        "Content-Type": "application/json" //
    },
    body: JSON.stringify({}) //built in JS object to convert JS object to JSON-formatted string
});

const returned = await request.json(); //Wait for value until request.json() contains data from API request
//console.log(returned); //Unable to verify due to script loading error


//Format and output data



//Placeholder to get class to work
//Will ultimately export completed citation from API
// to a document formatting script to combine user input from form on addSource and formatted data from API return
export{}