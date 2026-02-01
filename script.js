const accord = document.querySelectorAll(".accord");




 function chekClass(qusetion,answer){
    if(answer.classList.contains("active")){
        qusetion.children[1].src = "./assets/images/icon-minus.svg";
    } else{
        qusetion.children[1].src ="./assets/images/icon-plus.svg";
    }
  }



accord.forEach( (e)=>{
   const question = e.querySelector(".question");
    const answer = e.querySelector(".answer");
    chekClass(question,answer);

  question.children[1].addEventListener("click", () => {
accord.forEach(acc => {
  const a = acc.querySelector(".answer");
  const q = acc.querySelector(".question");

  if (a !== answer) {
    a.classList.remove("active");
    chekClass(q, a);
  }
});

    answer.classList.toggle("active");
    
    chekClass(question, answer);
   chekClass(question, answer);
  });

});
 
