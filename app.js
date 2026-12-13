// @ts-nocheck

let currentIndex = 0;

let studyTerms = [];


const menu = document.getElementById("menu");


const studyButton = document.getElementById("studyBtn");
const examButton = document.getElementById("examBtn");
const dictionaryButton = document.getElementById("dictionaryBtn");
const statsButton = document.getElementById("statsBtn");



if(studyButton){

studyButton.onclick = function(){

startStudy();

};

}



if(examButton){

examButton.onclick = function(){

startExam();

};

}



if(dictionaryButton){

dictionaryButton.onclick = function(){

startDictionary();

};

}



if(statsButton){

statsButton.onclick = function(){

showStats();

};

}






// =========================
// ВЫБОР УРОВНЯ
// =========================


function startStudy(){


menu.innerHTML = `


<div class="card">


<h2>
📚 Выбор уровня
</h2>


<button id="easyBtn">
🟢 Лёгкий
<br>
Основы
</button>


<button id="mediumBtn">
🟡 Средний
<br>
ОГЭ
</button>


<button id="hardBtn">
🔴 Сложный
<br>
Эксперт
</button>


<button id="backBtn">
⬅ Назад
</button>


</div>


`;



document.getElementById("easyBtn").onclick =
function(){

loadStudy(1);

};


document.getElementById("mediumBtn").onclick =
function(){

loadStudy(2);

};


document.getElementById("hardBtn").onclick =
function(){

loadStudy(3);

};


document.getElementById("backBtn").onclick =
backMenu;


}





function loadStudy(level){


if(level===2){

studyTerms =
window.terms.slice(0,35);

}
else if(level===3){

studyTerms =
window.terms.slice(35);

}
else{

studyTerms =
[...window.terms];

}



studyTerms.sort(function(){

return Math.random()-0.5;

});


currentIndex=0;


showStudyCard();


}







function showStudyCard(){


menu.innerHTML = `


<div class="card">


<h2 id="term"></h2>


<p id="progress"></p>


<textarea id="answer"
placeholder="Введите определение">
</textarea>


<button id="checkBtn">
Проверить
</button>


<button id="nextBtn" style="display:none;">
Следующий
</button>


<button id="backBtn">
⬅ Назад
</button>


<div id="result"></div>


</div>


`;


showTerm();


}





// =========================
// ТЕРМИНЫ
// =========================


function showTerm(){


let item =
studyTerms[currentIndex];


document.getElementById("term").textContent =
item.term;



document.getElementById("progress").textContent =

"Термин " + 
(currentIndex+1)
+
" из "
+
studyTerms.length;



document.getElementById("checkBtn").onclick =
checkAnswer;



document.getElementById("nextBtn").onclick =
nextTerm;



document.getElementById("backBtn").onclick =
backMenu;


}





function checkAnswer(){


let answer =
document.getElementById("answer")
.value
.toLowerCase();



let item =
studyTerms[currentIndex];



let score=0;



for(let i=0;i<item.keywords.length;i++){


if(answer.includes(item.keywords[i])){

score++;

}

}



let percent =
Math.round(
score/item.keywords.length*100
);



stats.studied++;



if(percent>=80){


stats.correct++;

stats.streak++;

addXP(20);


}
else{


stats.streak=0;

addXP(5);


}



saveStats();



document.getElementById("result").innerHTML = `


<h3>
${percent}%
</h3>


<p>
${item.definition}
</p>


`;



document.getElementById("nextBtn").style.display =
"block";


}






function nextTerm(){


currentIndex++;


if(currentIndex>=studyTerms.length){

currentIndex=0;

}


showTerm();


}







// =========================
// ЭКЗАМЕН
// =========================


function startExam(){


let item =
window.terms[
Math.floor(Math.random()*window.terms.length)
];



menu.innerHTML = `


<div class="card">


<h2>
🎯 Экзамен
</h2>


<h3>
${item.term}
</h3>


<textarea id="examAnswer"></textarea>


<button id="examCheck">
Проверить
</button>


<button id="examBack">
⬅ Назад
</button>


<div id="examResult"></div>


</div>


`;



document.getElementById("examCheck").onclick =
function(){


let answer =
document.getElementById("examAnswer")
.value
.toLowerCase();



let score=0;


for(let i=0;i<item.keywords.length;i++){


if(answer.includes(item.keywords[i])){

score++;

}

}



let percent =
Math.round(
score/item.keywords.length*100
);



stats.studied++;



if(percent>=80){

stats.correct++;

stats.streak++;

addXP(20);


}
else{

stats.streak=0;

addXP(5);


}



saveStats();



document.getElementById("examResult").innerHTML=

"<h3>Результат: "+percent+"%</h3>";



};



document.getElementById("examBack").onclick =
backMenu;


}






// =========================
// СЛОВАРЬ
// =========================


function startDictionary(){


menu.innerHTML=`


<div class="card">


<h2>
📖 Словарь
</h2>


<input id="search"
placeholder="Поиск">


<div id="dictionaryList"></div>


<button id="dictionaryBack">
⬅ Назад
</button>


</div>


`;



showDictionary(window.terms);



document.getElementById("search").oninput=
function(){


let text=this.value.toLowerCase();


let result=[];


for(let i=0;i<window.terms.length;i++){


if(window.terms[i].term
.toLowerCase()
.includes(text)){


result.push(window.terms[i]);

}

}


showDictionary(result);


};



document.getElementById("dictionaryBack").onclick =
backMenu;


}




function showDictionary(list){


let box =
document.getElementById("dictionaryList");


box.innerHTML="";


for(let i=0;i<list.length;i++){


box.innerHTML+=`

<div class="card">

<h3>
${list[i].term}
</h3>

<p>
${list[i].definition}
</p>

</div>

`;


}


}






// =========================
// СТАТИСТИКА
// =========================


function showStats(){


let percent=0;



if(stats.studied>0){

percent =
Math.round(
stats.correct/stats.studied*100
);

}



let rank="🥉 Новичок";


if(percent>=50){

rank="🥈 Знаток";

}


if(percent>=80){

rank="🥇 Эксперт ОГЭ";

}


if(percent>=95){

rank="👑 Мастер";

}



menu.innerHTML=`


<div class="card">


<h2>
📊 Статистика
</h2>


<p>
Попыток: ${stats.studied}
</p>


<p>
Правильных: ${stats.correct}
</p>


<p>
Знания: ${percent}%
</p>


<p>
⭐ XP: ${stats.xp}
</p>


<p>
🏆 Уровень: ${stats.level}
</p>


<p>
🔥 Серия: ${stats.streak}
</p>


<h3>
${rank}
</h3>


<button id="statsBack">
⬅ Назад
</button>


</div>


`;



document.getElementById("statsBack").onclick =
backMenu;


}





function backMenu(){

location.reload();

}