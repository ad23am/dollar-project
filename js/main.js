// start main section js
function conversion() {
    var dollar = document.getElementById("dollar-amount").value;
    var result = document.getElementById("result")
    "egyptian pound";




    if (dollar == "") {
        result.innerHTML
        return false;
    } else if (dollar == "") {
        result.innerHTML = "please get data";
        return false;
    } else if (dollar <= 0) {
        result.innerHTML = "please enter positive number";
        return false;
    } else {
        result.innerHTML = dollar * 55 + " Egyptian Pound";
        return false;
    }
}
//end main section js