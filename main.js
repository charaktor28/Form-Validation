// короткие функции для поиска элементов
const id = name => document.getElementById(name)
const classes = name => document.getElementsByClassName(name)

// элементы страницы
const username = id('username'),
  email = id('email'),
  password = id('password'),
  confirmInput = id('confirm'),
  form = id('form'),
  errorMsg = classes('error'),
  successIcon = classes('success-icon'),
  failureIcon = classes('failure-icon')

// задание 1: правила сложности пароля
const rules = {
  'rule-lower': value => /\p{Ll}/u.test(value),
  'rule-upper': value => /\p{Lu}/u.test(value),
  'rule-number': value => /\d/.test(value),
  'rule-length': value => value.length >= 8
}

// отмечает выполненные требования к паролю
function checkRules() {
  let strong = true
  for (const [rule, test] of Object.entries(rules)) {
    const ok = test(password.value)
    id(rule).classList.toggle('valid', ok)
    if (!ok) strong = false
  }
  return strong
}
password.addEventListener('input', checkRules)

// показывает ошибку или галочку; пустое message означает, что поле заполнено верно
function engine(input, serial, message) {
  errorMsg[serial].textContent = message
  input.style.border = message ? '2px solid red' : '2px solid green'
  failureIcon[serial].style.opacity = message ? '1' : '0'
  successIcon[serial].style.opacity = message ? '0' : '1'
  return !message
}

// проверка всех полей при отправке
form.addEventListener('submit', event => {
  event.preventDefault()
  const name = username.value.trim()
  const mail = email.value.trim()

  const results = [
    engine(username, 0, name ? '' : 'Username cannot be blank'),
    engine(email, 1, !mail ? 'Email cannot be blank'
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail) ? '' : 'Email is not valid'),
    engine(password, 2, !password.value ? 'Password cannot be blank'
      : checkRules() ? '' : 'Password is too weak'),
    // задание 2: подтверждение пароля
    engine(confirmInput, 3, !confirmInput.value ? 'Confirm your password'
      : confirmInput.value === password.value ? '' : 'Passwords do not match')
  ]

  if (results.every(Boolean)) {
    // задание 4: передаём данные на новую страницу (пароль не сохраняем)
    sessionStorage.setItem('username', name)
    sessionStorage.setItem('email', mail)
    window.location.href = 'welcome.html'
  }
})
