import { useEffect, useState } from 'react'

const ProblematicComponent = () => {
    const [count, SetCount] = useState(0)

    const handleClick = () => {
        console.log('Викликано функцію handleClick')
        SetCount(count + 1)
    }

    useEffect(() => {
        console.log('Викликано при зміні handleClick. При натисненні на кнопку "Click me" кожен раз створюється новий екземпляр функції')
    }, [handleClick])

    return (
        <div>
            <h3>Count: {count}</h3>
            <button onClick={handleClick}>Click me</button>
        </div>
    )
}

export default ProblematicComponent