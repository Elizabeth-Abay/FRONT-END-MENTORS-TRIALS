let nums = document.querySelectorAll(".nums-ops");
const inputElement = document.getElementById("numbers-operators");
// console.log(inputElement);
const clrBtn = document.getElementById("clear");

const delBtn = document.getElementById("delete");

const moduloBtn = document.getElementById("modulo");
const divideBtn = document.getElementById("divide")


delBtn.addEventListener('click', () => {
    // then delete the last element of the input
    let element = inputElement.value;
    let newElt = element.slice(0, element.length - 1) // ie slice the whole thing leaving the last elt
    console.log(newElt);

    inputElement.value = newElt
})

clrBtn.addEventListener('click', () => {
    inputElement.value = ""
})

const equalToBtn = document.getElementById("equals-to");

equalToBtn.addEventListener('click', (e) => {
    try {
        e.stopPropagation();
        // loop through the string inside the elements
        // then use the operator inside
        // also make inputs accessible only using the buttons
        let expression = inputElement.value;
        console.log(expression)


        let answer = eval(expression);

        if (answer === Infinity || answer === NaN || answer === -Infinity) {
            alert("0 division is not allowed")
        }
        else {
            inputElement.value = answer;

        }

    } catch (err) {
        console.log(err.message);
        alert('There is an error in your expression.')
    }



});


// // querySelector will return the first matching elt
// console.log(typeof [...numsOps]);
// console.log(typeof [...nums])

[...nums].forEach(
    numsOpContainer => {
        numsOpContainer.addEventListener('click', ButtonClickListener)
        // console.log(numsOpContainer)
    }
)


divideBtn.addEventListener('click' , ButtonClickListener);
moduloBtn.addEventListener('click' , ButtonClickListener);



function ButtonClickListener(e) {
    let eltclciked = e.target;

    console.log(eltclciked.tagName)

    if (eltclciked.tagName == 'DIV') return;


    let numberClicked = eltclciked.innerText;

    console.log(numberClicked, " btn clicked")
    // this is using event delegation
    inputElement.value += String(numberClicked)
    // console.log(typeof numberClicked )
}

// let a = 44;
// let b = 33;
// console.log(typeof '+')




