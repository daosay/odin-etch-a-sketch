const pad = document.querySelector(".pad");

function drawPad(padSize) {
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
}

drawPad(16);

console.log("Hello!");