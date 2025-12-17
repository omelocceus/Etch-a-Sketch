const grid = document.getElementById('grid');
const gridSlider = document.getElementById('gridSlider');
const sizeDisplay = document.querySelector('.size-display');
const resizeBtn = document.getElementById('resizeBtn');
const clearBtn = document.getElementById('clearBtn');
const rainbowBtn = document.getElementById('rainbowBtn');
const colors = document.querySelectorAll('.color');

let currentColor = '#000000';
let isRainbow = false;
let mouseDown = false;
let gridSize = 16;

function init() {
    createGrid(gridSize);
    setupEventListeners();
    updateSliderDisplay();
}

function createGrid(size) {
    grid.innerHTML = '';
    gridSize = size;
    
    
    const container = document.querySelector('.grid-container');
    const containerSize = container.clientWidth; 
    
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement('div');
        square.className = 'grid-square';
        
        
        square.style.width = `calc(100% / ${size})`;
        square.style.height = `calc(100% / ${size})`;
        square.style.backgroundColor = '#ffffff';
        
        square.addEventListener('mouseenter', () => {
            if (mouseDown) draw(square);
        });
        
        square.addEventListener('mousedown', () => {
            draw(square);
        });
        
        grid.appendChild(square);
    }
}

function draw(square) {
    if (isRainbow) {
        square.style.backgroundColor = getRandomColor();
    } else {
        square.style.backgroundColor = currentColor;
    }
}

function getRandomColor() {
    const colors = [
        '#FF0000', '#00FF00', '#0000FF',
        '#FFFF00', '#FF00FF', '#00FFFF',
        '#FF8800', '#8800FF'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

function updateSliderDisplay() {
    const value = gridSlider.value;
    sizeDisplay.textContent = `${value} x ${value}`;
}

function setupEventListeners() {
    document.addEventListener('mousedown', () => {
        mouseDown = true;
    });
    
    document.addEventListener('mouseup', () => {
        mouseDown = false;
    });
    
    gridSlider.addEventListener('input', updateSliderDisplay);
    
    resizeBtn.addEventListener('click', () => {
        createGrid(parseInt(gridSlider.value));
    });
    
    clearBtn.addEventListener('click', () => {
        createGrid(gridSize);
    });
    
    rainbowBtn.addEventListener('click', () => {
        isRainbow = !isRainbow;
        rainbowBtn.style.background = isRainbow ? '#FF0000' : '#000';
        rainbowBtn.style.color = isRainbow ? '#000' : 'white';
    });
    
    colors.forEach(color => {
        color.addEventListener('click', () => {
            colors.forEach(c => c.classList.remove('active'));
            color.classList.add('active');
            currentColor = color.dataset.color;
            isRainbow = false;
            rainbowBtn.style.background = '#000';
            rainbowBtn.style.color = 'white';
        });
    });
    
    
    window.addEventListener('resize', () => {
        createGrid(gridSize);
    });
}

init();