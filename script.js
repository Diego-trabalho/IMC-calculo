function pegar(id){return document.getElementById(id);}
function num(id){return parseFloat(pegar(id).value.replace(",","."));}
function altM(id){var a=num(id);return a>3?a/100:a;}

function abrirMenu(e){
  if(e)e.stopPropagation();
  var m=pegar("menu");
  m.style.display=(m.style.display=="block")?"none":"block";
}
document.addEventListener("click",function(){pegar("menu").style.display="none";});

function mostrar(id){
  var p=document.querySelectorAll(".caixa");
  for(var i=0;i<p.length;i++)p[i].style.display="none";
  pegar(id).style.display="block";
  pegar("menu").style.display="none";
  if(id=="quiz")iniciarQuiz();
}

function calcular(){
  var nome=pegar("nome").value.trim();
  var altura=altM("altura"),peso=num("peso");
  if(!(altura>0)||!(peso>0)){pegar("resultado").innerHTML="Preencha altura e peso com números válidos!";return;}
  var imc=peso/(altura*altura);
  var texto=(nome?nome+", seu":"Seu")+" IMC é "+imc.toFixed(1).replace(".",",")+". ";
  if(imc<18.5)texto+="Você está abaixo da média.";
  else if(imc<25)texto+="Você está na média. 👍";
  else texto+="Você está acima da média.";
  pegar("resultado").innerHTML=texto;
  var pos=Math.min(Math.max((imc-10)/30*100,0),100);
  pegar("seta").style.left=pos+"%";
  pegar("seta").style.visibility="visible";
}

function pesoIdeal(){
  var a=altM("altura2");
  if(!(a>0)){pegar("resultado2").innerHTML="Digite sua altura!";return;}
  pegar("resultado2").innerHTML="Entre "+(18.5*a*a).toFixed(1).replace(".",",")+" kg e "+(24.9*a*a).toFixed(1).replace(".",",")+" kg.";
}

function calcularAgua(){
  var p=num("peso3");
  if(!(p>0)){pegar("resultado3").innerHTML="Digite seu peso!";return;}
  pegar("resultado3").innerHTML="Beba cerca de "+(p*35/1000).toFixed(1).replace(".",",")+" litros por dia. 💧";
}

/* QUIZ */
var perguntas=[
 {q:"Qual é a fórmula do IMC?",o:["altura ÷ peso","peso ÷ (altura × altura)","peso × altura"],c:1,e:"O IMC é o peso dividido pela altura ao quadrado."},
 {q:"Uma pessoa com IMC 22 está em qual faixa?",o:["Abaixo da média","Na média","Acima da média"],c:1,e:"A faixa na média vai de 18,5 a 24,9."},
 {q:"Quem criou o IMC?",o:["Adolphe Quetelet","Isaac Newton","Albert Einstein"],c:0,e:"Foi o matemático belga Adolphe Quetelet, no século XIX."},
 {q:"Por que um atleta pode ter IMC alto sem excesso de gordura?",o:["Porque o IMC mede só a altura","Porque o IMC não separa músculo de gordura","Porque atletas não têm IMC"],c:1,e:"O músculo pesa, e o IMC só olha peso e altura."},
 {q:"Pela regra de 35 ml por kg, quanta água uma pessoa de 70 kg deve beber por dia?",o:["1,0 litro","2,45 litros","4,9 litros"],c:1,e:"70 × 35 = 2.450 ml, ou seja, 2,45 litros."}
];
var atual=0,acertos=0,respondido=false;

function iniciarQuiz(){atual=0;acertos=0;respondido=false;mostrarPergunta();}

function mostrarPergunta(){
  var box=pegar("quizBox");
  if(atual>=perguntas.length){
    var t=perguntas.length,emoji=acertos==t?"🏆":(acertos>=t/2?"👏":"📚");
    var msg=acertos==t?"Perfeito!":(acertos>=t/2?"Muito bem!":"Vale revisar as páginas do site.");
    box.innerHTML='<div class="nota">'+emoji+'</div><p class="resultado">Você acertou '+acertos+' de '+t+'. '+msg+'</p><button onclick="iniciarQuiz()">Jogar de novo</button>';
    return;
  }
  var p=perguntas[atual];
  var h='<small>Pergunta '+(atual+1)+' de '+perguntas.length+'</small><div class="prog"><div style="width:'+(atual/perguntas.length*100)+'%"></div></div><p class="pq">'+p.q+'</p>';
  for(var i=0;i<p.o.length;i++)h+='<button class="op" onclick="responder('+i+')">'+p.o[i]+'</button>';
  h+='<div id="fb"></div>';
  box.innerHTML=h;
  respondido=false;
}

function responder(i){
  if(respondido)return;
  respondido=true;
  var p=perguntas[atual],ops=document.querySelectorAll(".op");
  ops[p.c].classList.add("certo");
  if(i==p.c)acertos++;else ops[i].classList.add("errado");
  var ult=atual==perguntas.length-1;
  pegar("fb").innerHTML='<div class="fb">'+(i==p.c?"✅ Certo! ":"❌ Não foi dessa vez. ")+p.e+'</div><button onclick="atual++;mostrarPergunta()">'+(ult?"Ver resultado":"Próxima")+'</button>';
}

mostrar("inicio");