const inputEl = document.getElementById('text-input')
const checkBtn = document.getElementById('check-btn')
const resultEl = document.getElementById('result')

checkBtn.addEventListener('click', () => {
  const text = inputEl.value
  const cleanText = text.toLowerCase().replace(/[^a-z0-9]/g, '')
  const reversed = cleanText.split('').reverse().join('')

  if (cleanText === reversed && cleanText !== '') {
    resultEl.textContent = `${text} is a palindrome`
    resultEl.style.color = 'green'
  } else {
    resultEl.textContent = `${text} is not a palindrome`
    resultEl.style.color = 'red'
  }
})