const facts = [
    "Monkeys can be divided into two groups: Old World and New World.",
    "A group of monkeys is commonly referred to as a 'tribe' or a 'troop'.",
    "Capuchin monkeys are considered among the most intelligent New World monkeys.",
    "The Pygmy Marmoset is the world's smallest monkey.",
    "Monkeys use facial expressions, body movements, and various sounds to communicate."
];

const btn = document.getElementById('fun-fact-btn');
const factDisplay = document.getElementById('fact-text');

btn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * facts.length);
    factDisplay.innerText = facts[randomIndex];
});
