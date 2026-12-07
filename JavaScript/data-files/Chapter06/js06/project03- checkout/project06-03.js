"use strict";
/*    JavaScript 7th Edition
      Chapter 6
      Project 06-03

      Script to complete a form containing billing and shipping address information
      Author: Alexcia Franks
      Date:   11/30/2026

      Filename: project06-03.js
*/

const useShip = document.getElementById("useShip");
useShip.addEventListener("click", copyShippingToBilling);

function copyShippingToBilling() {
   const fields = ["firstname", "lastname", "address1", "address2", "city", "state", "country", "code"];

   if (useShip.checked) {
      for (const field of fields) {
         document.getElementById(`${field}Bill`).value =
            document.getElementById(`${field}Ship`).value;
      }
   }
}

let formElements = document.querySelectorAll("input[type=text], select");
let fieldCount = formElements.length;
let errorBox = document.getElementById("errorBox");

for (let i = 0; i < formElements.length; i++) {
      formElements[i].addEventListener("invalid", showValidationError);

function showValidationError(evt) {
      evt.preventDefault();
      errorBox.textContent = "Complete all highlighted fields";
}
}
      