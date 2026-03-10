const LaMejorImagenDelMundo = document.getElementById('LaMejorImagenDelMundo');

LaMejorImagenDelMundo.addEventListener("mouseover", function() {
    this.style.opacity = '1';
    
});

LaMejorImagenDelMundo.addEventListener("mouseout", function() {
    this.style.opacity = '0.5'; 
});
