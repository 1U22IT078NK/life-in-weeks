let result = document.querySelector("#result");
let reset = document.querySelector("#rebtn");
let calculate = document.querySelector("#calbtn");
let ageinput = document.querySelector("#ageinput");
let display = document.querySelector("#diaplay")
let refresh = document.querySelector(".refresh")

let mytimer;
let age;

calculate.addEventListener('click', function () {
    age = (ageinput.value.trim());

    if (age == "") {

        clearInterval(mytimer);

        let dalert = document.querySelector(".alert1");
        dalert.classList.add('active');
    mytimer = setInterval(function (){
    dalert.classList.remove('active');
}, 3000)

    }else if (isNaN(age) == true){

                clearInterval(mytimer);

        let dalert1 = document.querySelector(".alert2");
        dalert1.classList.add('active');
        mytimer = setInterval(function (){
        dalert1.classList.remove('active');
}, 3000)
    }else{
        let answer = document.querySelector('#answer');
        answer.classList.add('active');
        
        let remaining_years = 90 - age;
        let remaining_weeks = remaining_years * 52;

        result.innerHTML = supreatenumberIncomma (remaining_weeks);
        ageinput.value = "";
    }
});

function supreatenumberIncomma(weeks) {
    return weeks.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}


reset.addEventListener('click',function (){
    refresh.click();
})