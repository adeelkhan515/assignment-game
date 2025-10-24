//assignment no 6

// game

var correctanswer = 7;
var userguess = +prompt("enter a value between 1 to 10")

if (userguess === correctanswer){
    console.log("correct");
    alert("correct")
}
else if (userguess === correctanswer - 1 || userguess === correctanswer + 1){
    console.log("go away")
    alert("go away")
}
else if (userguess === correctanswer - 2 || userguess === correctanswer + 2){
    console.log("thoda sa behter ha")
    alert("thoda sa behter ha")
}
else if (userguess === correctanswer - 4 || userguess === correctanswer + 4){
    console.log("qreeb hu rhe hu")
    alert("qreeb hu rhe hu")
}
else if (userguess === correctanswer - 5 || userguess === correctanswer + 5){
    console.log("thoda sa or try kero")
    alert("rhoda sa or try kero")
}
else if (userguess === correctanswer - 6 || userguess === correctanswer + 6){
    console.log("good")
    alert("good")
}


