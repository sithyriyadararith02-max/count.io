var counter = 0;

function increment() {
        counter ++; //counter=counter+1
    document.getElementById("count").innerText = counter;
}

function decrement() {
           counter --; //counter=counter-1
    document.getElementById("count").innerText = counter;
}

function reset() {
    counter = 0;
    document.getElementById("count").innerText = counter;

}

function submit() {
    if( counter >= 20){
        alert("Submitted!!",counter = 0)
    }else{
        alert("Inorder to submit the number must be over 20!!")
    }
    document.getElementById("count").innerText = counter;
}