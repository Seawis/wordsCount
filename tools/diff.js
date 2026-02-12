export default (counter1, counter2) => {
  const diff = Math.abs(counter1-counter2)
  const max = Math.max(counter1, counter2)
  const percent = diff/max*100
  return Math.round(percent * 100) / 100
}