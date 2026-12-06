const pad = document.querySelector(".pad");

function drawPad(padSize) {
    
    pad.replaceChildren();
    
    for( let i = 0; i < padSize; i++) {
        const divRow = document.createElement("div");
        divRow.setAttribute("class", "row");

        for(let j = 0; j < padSize; j++) {
            const divBlock = document.createElement("div");
            divBlock.setAttribute("class", "block");
            divRow.appendChild(divBlock);
        }
    pad.appendChild(divRow);
    }    

    colorBlock(); 
}

function colorBlock() {
    const block = document.querySelectorAll(".block");

    block.forEach(elem =>  elem.addEventListener("mouseover", () => {
        elem.style.backgroundColor = getRandomColor();
    }));
}

function getRandomColor() {
    const R = Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
    const G = Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
    const B = Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
    return `#${R}${G}${B}`;
}

const btn = document.querySelector("button");
drawPad(16);
btn.addEventListener("click", () => {
    
    let imput;
    do{
        imput = prompt("Enter a grid size between 16 and 100.");
    }while (imput < 16 || imput > 100);

    drawPad(Number(imput));
});