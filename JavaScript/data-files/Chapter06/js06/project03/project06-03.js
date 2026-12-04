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

   
if (document.getElementById("useShip").checked) {
      document.getElementById("firstnameBill").value = document.getElementById("firstnameShip").value;
      document.getElementById("lastnameBill").value = document.getElementById("lastnameShip");
      document.getElementById("address1Bill").value = document.getElementById("address1Ship");
      document.getElementById("address2Bill").value = document.getElementById("address2Ship");
      document.getElementById("cityBill").value = document.getElementById("cityShip");
      document.getElementById("countryBill").value = document.getElementById("countryShip");
      document.getElementById("codeBill").value = document.getElementById("codeShip");

stateBill.selectedIndex = stateShip.selectedIndex;
}

};

      