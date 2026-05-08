const barra = document.getElementById('barra');
const hex = document.getElementById('hexagono');

let tempo = 0;

function animar() {
    // Velocidade da animação (0.05 para ser ágil)
    tempo += 0.05; 

    // Oscilação para o movimento (vai de -1 a 1)
    const oscilacao = Math.sin(tempo);

    // 1. Posição horizontal: 50% é o centro, +/- 40% de deslocamento
    const deslocamentoPercentual = oscilacao * 40;
    const posicaoHex = 50 + deslocamentoPercentual;
    
    // 2. Inclinação da barra: Invertida para dar efeito de equilíbrio
    const anguloBarra = oscilacao * -15; 

    // 3. Rotação Realista:
    // Para parecer que está rolando, a rotação deve ser proporcional ao deslocamento.
    // Multiplicamos a oscilação por um valor alto (ex: 360) para ele dar voltas completas.
    const rotacaoHex = oscilacao * 360; 

    // Aplica os estilos
    hex.style.left = `${posicaoHex}%`;
    
    // IMPORTANTE: Manter o translateX(-50%) para centralizar o eixo do hexágono
    hex.style.transform = `translateX(-50%) rotate(${rotacaoHex}deg)`;
    barra.style.transform = `rotate(${anguloBarra}deg)`;

    requestAnimationFrame(animar);
}

animar();