export const CURRENCIES = [
  { code: 'RUB', symbol: '₽', name: 'Рубли', rate: 1 },
  { code: 'USD', symbol: '$', name: 'Доллары', rate: 90.5 },
  { code: 'EUR', symbol: '€', name: 'Евро', rate: 98.2 },
  { code: 'GBP', symbol: '£', name: 'Фунты', rate: 114.3 },
  { code: 'JPY', symbol: '¥', name: 'Йены', rate: 0.58 },
  { code: 'CNY', symbol: '¥', name: 'Юани', rate: 12.5 },
  { code: 'KZT', symbol: '₸', name: 'Тенге', rate: 0.19 },
  { code: 'BYN', symbol: 'Br', name: 'Белорусские рубли', rate: 28.1 },
  { code: 'UAH', symbol: '₴', name: 'Гривны', rate: 2.4 },
  { code: 'KGS', symbol: 'с', name: 'Сомы', rate: 1.02 }
];

export const getCurrencySymbol = (currencyCode: string): string => {
  const currency = CURRENCIES.find(c => c.code === currencyCode)
  return currency?.symbol || '₽'
}

export const getCurrencyRate = (currencyCode: string): number => {
  const currency = CURRENCIES.find(c => c.code === currencyCode)
  return currency?.rate || 1
}

export const convertCurrency = (amount: number, fromCurrency: string, toCurrency: string): number => {
  if (fromCurrency === toCurrency) return amount

  const fromRate = getCurrencyRate(fromCurrency)
  const toRate = getCurrencyRate(toCurrency)

  const amountInRUB = amount * fromRate
  return amountInRUB / toRate
}