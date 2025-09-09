export function fullName(name: string, surName: string, middleName: string) {
  return `${name} ${middleName} ${surName} `
}

export function formatDateFromMilliseconds(milliseconds: number): string {
  const date = new Date(milliseconds)

  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear()

  return `${day}-${month}-${year}`
}

export function formatDateFromSeconds(seconds: number): string {
  // Преобразуем секунды в миллисекунды
  const date = new Date(seconds * 1000)

  // Форматируем дату
  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0') // Месяцы в JavaScript нумеруются с 0
  const year = date.getFullYear()

  // Возвращаем форматированную строку
  return `${day}-${month}-${year}`
}

export function getAge(birthDate: number): number {
  const today = new Date()
  const birthDateTime = new Date(birthDate * 1000)

  let age = today.getFullYear() - birthDateTime.getFullYear()
  const monthDiff = today.getMonth() - birthDateTime.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDateTime.getDate())) {
    age--
  }

  return age
}
