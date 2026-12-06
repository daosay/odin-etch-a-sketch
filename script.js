const pad = document.querySelector(".pad");

function drawPad(padSize) {
    
    pad.replaceChildren();
    
    for( let i = 0; i < padSize; i++) {
        const divRow = document.createElement("div");
        divRow.setAttribute("class", "row");

        for(let j = 0; j < padSize; j++) {
            const divBlock = document.createElement("div");
            divBlock.setAttribute("class", "block");
            divBlock.dataset.isActive = 'false';
            divRow.appendChild(divBlock);
        }
    pad.appendChild(divRow);
    }    

    colorBlock(); 
}

function colorBlock() {
    const block = document.querySelectorAll(".block");

    block.forEach(elem =>  elem.addEventListener("mouseover", () => {
        
        if(elem.dataset.isActive === 'false') {
            elem.style.backgroundColor = getRandomColor();
            elem.dataset.isActive = 'true';
        }

        increaseAlpha(elem, "background-color", 0.1);
    }));
}

function getRandomColor() {
    const R = Math.floor(Math.random() * 256).toString();
    const G = Math.floor(Math.random() * 256).toString();
    const B = Math.floor(Math.random() * 256).toString();
    const O = "0";
    return `rgba(${R} ${G} ${B} / ${O})`;
}

function increaseAlpha(element, property, step = 0.1) {
  // 1. Get the current computed color (e.g., "rgba(255, 99, 71, 0.5)")
  const currentColor = getComputedStyle(element).getPropertyValue(property);

  // 2. Extract R, G, B, and optional Alpha values
  const parts = currentColor.match(/[\d.]+/g);
  if (!parts || parts.length < 3) return;

  const [r, g, b, a = 1] = parts.map(Number);

  // 3. Increase alpha and clamp it at a maximum of 1
  const newAlpha = Math.min(1, +(a + step).toFixed(2));

  // 4. Apply the updated color back to the element
  element.style[property] = `rgba(${r}, ${g}, ${b}, ${newAlpha})`;
}

const btn = document.querySelector("button");
drawPad(16);
btn.addEventListener("click", () => {
    
    let input;
    do{
        input = prompt("Enter a grid size between 16 and 100.");
    }while (input < 16 || input > 100);

    drawPad(Number(input));
});