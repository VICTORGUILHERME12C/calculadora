
const btn = document.getElementById('btnSomar');
const res = document.getElementById('resultado');

btn.addEventListener('click', () => {
  const n1 = parseFloat(document.getElementById('num1').value);
  const n2 = parseFloat(document.getElementById('num2').value);

  if (isNaN(n1) || isNaN(n2)) {
    res.style.color = 'red';
    res.textContent = 'Por favor, insira dois números válidos.';
    return;
  }

  const soma = n1 + n2;
  res.style.color = 'green';
  res.textContent = `Resultado da soma: ${soma}`;
});