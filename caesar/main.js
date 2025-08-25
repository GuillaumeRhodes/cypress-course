document.getElementById('caesar-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const message = document.getElementById('message').value;
    const shift = parseInt(document.getElementById('shift').value, 10);
    document.getElementById('result').textContent = caesarCipher(message, shift);
});

function caesarCipher(str, shift) {
    return str.replace(/[a-z]/gi, function(char) {
        const start = char >= 'a' && char <= 'z' ? 97 : 65;
        return String.fromCharCode(
            ((char.charCodeAt(0) - start + shift) % 26) + start
        );
    });
}
