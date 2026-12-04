"use strict";
/*    JavaScript 7th Edition
      Chapter 6
      Project 06-02

      Project to turn a selection list into a selection of hypertext links
      Author: Alexcia Franks
      Date:   11/29/2026

      Filename: project06-02.js
*/

window.addEventListener("load", function() {
   const allSelect = document.querySelectorAll("form#govLinks select");

   for (let i = 0; i < allSelect.length; i++) {
      allSelect[i].addEventListener("change", function(evt) {
         const linkURL = evt.target.value;
         if (linkURL !== "#") {
            const newWin = window.open(linkURL);
         }
      });
   }
});

