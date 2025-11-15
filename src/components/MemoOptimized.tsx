import { useState, useMemo } from "react";

const computeExpensiveValue = (num: number) => {
    console.log('Виконується складна обчислювальна операція...');
    let value = num
    for (let i = 1; i <= 1000000000; i++) {
        value += num
    }

    console.log('... закінчили обчислювальну операцію')
    return value
}

const MemoOptimized = () => {
    const [count, setCount] = useState(0);
    const [item, setItem] = useState(1);

    const expensiveValue = useMemo(() => computeExpensiveValue(count), [count]);

    return (
        <div >
            <div>
            <h3>Дорогоцінне значення: {expensiveValue}</h3>
                <button onClick={() => setCount(count + 1)}>Збільшити count</button>
            </div>
            <div>
            <h3>Просте значення: {item}</h3>
                <button onClick={() => setItem(item + 1)}>Збільшити item (не буде залежати від expensiveValue)</button>
            </div>
        </div>
    )
}

export default MemoOptimized