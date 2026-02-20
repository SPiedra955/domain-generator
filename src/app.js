import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  function domainGenerator(arr) {
    let comb = (arg1, index) => arg1[index];
    let str = "";
    for (let i = 0; i < arr.length; i++) {
      str += arr[0][0];
    }

    return str;
  }
  let pronoun = ["the", "our"];
  let adj = ["great", "big"];
  let noun = ["jogger", "racoon"];
  let combinations = [pronoun, adj, noun];
  console.log(domainGenerator(combinations));
};
