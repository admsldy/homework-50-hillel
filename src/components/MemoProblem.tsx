import {useState } from 'react'

const computeExpensiveValue = (num: number) => {
    console.log('Виконується складна обчислювальна операція...')
    let value = num
    for (let i = 0; i < 1000000000; i++) {
        value += num
    }
    console.log('... закінчили обчислювальну операцію')
    return value
}
const MemoProblem = () => {
    const [count, setCount] = useState(0)
    const [item, setItem] = useState(1)

    const expensiveValue = computeExpensiveValue(count)


    return (
        <div>
            <div>
            <h3>Дорогоцінне значення: {expensiveValue} </h3>
                <button onClick={() => setCount(count + 1)}>Зібльшити count</button>
            </div>
            <div>
            <h3>Просте значення: {item}</h3>
                <button onClick={() => setItem(item + 1)}>Збільшити item (буде залежати від expensiveValue)</button>
            </div>
        </div>
    )
}

export default MemoProblem