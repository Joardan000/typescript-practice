import {useState} from "react";

type Address = {
    city: string
    street: string
}

type Post = {
    title: string
    likes: number
}

type User = {
    name: string                    // string
    age: number                     // number
    isAdmin: boolean                // boolean
    hobbies: string[]               // array
    scores: number[]                // number array

    // address: {                   // shu yerni uzida yozilishi
    //     city: string,
    //     street: string,
    // }
    address: Address                // objekt ichida ob'ekt

    // posts:{                      // shu yerni uzida yozilishi
    //     title: string
    //     likes: number
    // }[]
    posts: Post[]                   // objekt ichida objekt array

    friends: User[]                 // recursive typing for more users
}

function App() {
    const user: User = {
        name: 'Ali',
        age: 25,
        isAdmin: false,
        hobbies: ['football', 'coding'],
        scores: [95, 87, 100],
        address: {
            city: 'Toshkent',
            street: 'Chilonzor'
        },
        posts: [
            {title: 'Birinchi post', likes: 10},
            {title: 'Ikkinchi post', likes: 25}
        ],
        friends: []
    }

    console.log(user)

    const [sayHello, setSayHello] = useState<string | number>('Hello World!')
    const [toggleSay, setToggleSay] = useState<boolean>(false)

    const [isTrue, setIsTrue] = useState<boolean>(false)

    function handleSayHello(set: string | number): void {
        // difficult variant
        // if (!toggleSay) {
        //     setSayHello(set)
        //     setToggleSay(true)
        // } else {
        //     setSayHello(set)
        //     setToggleSay(false)
        // }

        // more clean and professional variant
        // const nextValue = toggleSay ? 'Hello World!' : 123;
        // setSayHello(nextValue);
        // setToggleSay(prev => !prev);

        setSayHello(set)
        setToggleSay(!toggleSay)
    }

    // function toggle(set: boolean): void {
    //     setIsTrue(prev => !prev) || setIsTrue(!set)  // with prev code more clean, more secure and better
    // }

    return (
        <>
            <h1 onClick={() => handleSayHello(!toggleSay ? 123 : 'Hello World!')}>{sayHello}</h1> {/* if toggleSay === false ? return 123, else : return Hello World! */}

            <h1 onClick={() =>
                // toggle(isTrue)
                setIsTrue(!isTrue)
            }>{
                isTrue ? (<p>salom</p>) : (<p>xayr</p>)
            }</h1>
        </>
    )

}

export default App