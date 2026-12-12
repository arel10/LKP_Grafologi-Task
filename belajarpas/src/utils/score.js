export function getResult(answers) {
  const scores = { V: 0, A: 0, K: 0 }
  answers.forEach((a) => { scores[a] += 1 })
  const max = Math.max(...Object.values(scores))
  const tied = Object.keys(scores).filter((k) => scores[k] === max)
  const winner = [...answers].reverse().find((a) => tied.includes(a))
  return { scores, winner, others: tied.filter((k) => k !== winner) }
}
