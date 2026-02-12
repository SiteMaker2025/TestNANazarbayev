const questions = [

{q:"1. Где родился Нурсултан Назарбаев?",
a:["В городе Темиртау","В городе Алматы","В селе Чемолган","В городе Караганда"],
correct:2},

{q:"2. В каком году родился Нурсултан Назарбаев?",
a:["1935","1945","1950","1940"],
correct:3},

{q:"3. Где он получил профессиональное образование металлургического профиля?",
a:["В Москве","В Днепродзержинске","В Алматы","В Ташкенте"],
correct:1},

{q:"4. С чего началась его трудовая деятельность?",
a:["С работы учителем","С работы шахтёром","С работы на металлургическом комбинате","С государственной службы"],
correct:2},

{q:"5. В каком году он вступил в КПСС?",
a:["1958","1962","1975","1980"],
correct:1},

{q:"6. Когда Казахстан провозгласил независимость и прошли первые выборы президента?",
a:["1985","1989","1991","1995"],
correct:2},

{q:"7. Из какого города перенесли столицу в 1997 году?",
a:["Караганды","Шымкента","Алматы","Актобе"],
correct:2},

{q:"8. Какое международно признанное решение связано с Назарбаевым?",
a:["Создание ООН","Закрытие Семипалатинского полигона","Вступление в ЕС","Открытие Байконура"],
correct:1},

{q:"9. Сколько лет он руководил Казахстаном?",
a:["10 лет","18 лет","28 лет","35 лет"],
correct:2},

{q:"10. Каково его историческое значение для страны?",
a:["Только военное руководство","Развитие сельского хозяйства","Формирование государственности и экономики","Работа в сфере образования"],
correct:2}

];

const form = document.getElementById("quizForm");
const progress = document.getElementById("progress");

let answers = {};
let checked = false;

questions.forEach((item,index)=>{

  const div=document.createElement("div");
  div.className="question";

  let html=`<div class="question-title">${item.q}</div><div class="answers">`;

  item.a.forEach((ans,i)=>{
    html+=`
      <label>
        <input type="radio" name="q${index}"
        onchange="selectAnswer(${index},${i})">
        ${ans}
      </label>
    `;
  });

  html+="</div>";
  div.innerHTML=html;
  form.appendChild(div);

});

function selectAnswer(q,a){

  if(checked) return;

  answers[q]=a;
  updateProgress();

}

function updateProgress(){

  const count=Object.keys(answers).length;
  progress.style.width=(count/questions.length*100)+"%";

}


function checkAnswers(){

  if(checked) return;

  let score=0;

  questions.forEach((q,i)=>{
    if(answers[i]==q.correct) score++;
  });

  document.getElementById("result").innerText=
    `Ваш результат: ${score} из ${questions.length}`;

  document.querySelectorAll("input").forEach(i=>i.disabled=true);

  checked=true;

}
