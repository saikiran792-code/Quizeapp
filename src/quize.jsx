import { useState, useEffect } from "react";
export default function QuizApp(){

const allQuestions={
  Math:[
    {q:"2+2?",options:["3","4","5"],ans:"4"},
    {q:"5×2?",options:["10","7","5"],ans:"10"}
  ],
  GK:[
    {q:"Capital of India?",options:["Delhi","Mumbai","Chennai"],ans:"Delhi"},
    {q:"Capital of Telangana",options:["Delhi","Hyderabad","Chennai"],ans:"Hyderabad"},
    {q:"Capital of India?",options:["Delhi","Mumbai","Chennai"],ans:"Delhi"},
    {q:"Capital of India?",options:["Delhi","Mumbai","Chennai"],ans:"Delhi"}
  ],
  Science:[
    {q:"Sun is a?",options:["Planet","Star","Moon"],ans:"Star"},
    {q:"Sun is a?",options:["Planet","Star","Moon"],ans:"Star"},
    {q:"Sun is a?",options:["Planet","Star","Moon"],ans:"Star"},
  ]
};

const [category,setCategory]=useState(null);
const [questions,setQuestions]=useState([]);
const [index,setIndex]=useState(0);
const [score,setScore]=useState(0);
const [time,setTime]=useState(10);
const [gameOver,setGameOver]=useState(false);
const [highScore,setHighScore]=useState(0);

useEffect(()=>{
 const saved=localStorage.getItem("highScore");
 if(saved) setHighScore(Number(saved));
},[]);

useEffect(()=>{
 if(!category||gameOver) return;

 if(time===0){ nextQuestion(); return;}

 const timer=setInterval(()=>setTime(t=>t-1),1000);
 return()=>clearInterval(timer);

},[time,category,gameOver]);

function shuffle(arr){
 return [...arr].sort(()=>Math.random()-0.5);
}

function nextQuestion(){
 if(index+1<questions.length){
  setIndex(index+1);
  setTime(10);
 }else{
  setGameOver(true);
  if(score>highScore){
   localStorage.setItem("highScore",score);
   setHighScore(score);
  }
 }
}

function checkAnswer(opt){
 if(opt===questions[index].ans) setScore(score+1);
 nextQuestion();
}

function restart(){
 setCategory(null);
 setIndex(0);
 setScore(0);
 setTime(10);
 setGameOver(false);
}

function clearHighScore(){
 localStorage.removeItem("highScore");
 setHighScore(0);
}

if(!category){
 return(
 <div className="container">
  <div className="card">
   <h1 className="title">Select Category</h1>
   {Object.keys(allQuestions).map(cat=>(
    <button className="button"
     key={cat}
     onClick={()=>{
      setCategory(cat);
      setQuestions(shuffle(allQuestions[cat]));
     }}>
     {cat}
    </button>
   ))}
  </div>
 </div>
 );
}

if(gameOver){
 return(
 <div className="container">
  <div className="card">
   <h1>Game Over 🎉</h1>
   <p className="info">Score: {score}</p>
   <p className="info">High Score: {highScore}</p>

   <button className="button" onClick={restart}>Restart</button>
   <button className="smallBtn" onClick={clearHighScore}>
     Reset High Score
   </button>
  </div>
 </div>
 );
}

const progress=(index/questions.length)*100;

return(
<div className="container">
 <div className="card">

  <h3>{category} Quiz</h3>
  <p className="info">Time: {time}</p>
  <p className="info">Score: {score}</p>

  <div className="progressBar">
   <div className="progressFill" style={{width:progress+"%"}}/>
  </div>

  <h2>{questions[index].q}</h2>

  {questions[index].options.map((opt,i)=>(
   <button
    key={i}
    className="button"
    onClick={()=>checkAnswer(opt)}
   >
    {opt}
   </button>
  ))}

 </div>
</div>
);
}