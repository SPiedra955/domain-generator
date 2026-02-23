import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  function domainGenerator(pronouns, adjectives, nouns, extensions) {
    let str = "";
    pronouns.forEach((pronoun) => {
      adjectives.forEach((adjective) => {
        nouns.forEach((noun) => {
          extensions.forEach((extension) => {
            if (extension.slice(-2) === "es") {
              let hack = extension.slice(0, -2);
              str += `${pronoun}${adjective}${hack}.es\n`;
            } else {
              str += `${pronoun}${adjective}${noun}.${extension}\n`;
            }
          });
        });
      });
    });
    return str;
  }
  let pronouns = ["the", "our"];
  let adjectives = ["great", "big"];
  let nouns = ["jogger", "racoon", "puedes", "games"];
  let extensions = ["com", "net", "us", "io"];
  console.log(domainGenerator(pronouns, adjectives, nouns, extensions));
};
