import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  function domainGenerator(arr1, arr2, arr3, arr4) {
    let str = "";
    arr1.forEach((elementArr1) => {
      arr2.forEach((elementArr2) => {
        arr3.forEach((elementArr3) => {
          arr4.forEach((elementArr4) => {
            if (elementArr3.slice(-2) === "es") {
              let hack = elementArr3.slice(0, -2);
              str += `${elementArr1}${elementArr2}${hack}.es\n`;
            } else {
              str += `${elementArr1}${elementArr2}${elementArr3}.${elementArr4}\n`;
            }
          });
        });
      });
    });
    return str;
  }
  let pronoun = ["the", "our"];
  let adj = ["great", "big"];
  let noun = ["jogger", "racoon", "puedes", "games"];
  let extensions = ["com", "net", "us", "io"];
  console.log(domainGenerator(pronoun, adj, noun, extensions));
};
