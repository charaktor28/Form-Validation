// задание 4: читаем данные, сохранённые формой
const savedName = sessionStorage.getItem('username') || ''
const savedEmail = sessionStorage.getItem('email') || ''
document.getElementById('name').textContent = savedName
document.getElementById('mail').textContent = savedEmail

// задание 3: открывает почтовую программу с готовым письмом
function sendMail() {
  const subject = encodeURIComponent('Registration confirmation')
  const body = encodeURIComponent('Hello, ' + savedName + '! Your registration is confirmed.')
  window.location.href = 'mailto:' + encodeURIComponent(savedEmail) + '?subject=' + subject + '&body=' + body
}
