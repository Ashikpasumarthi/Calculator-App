import React from 'react';
import { useState } from 'react';
import { evaluate } from "mathjs";
export default function Calculator() {
    const [output, setOutput] = useState("");
    const [input, setInput] = useState("");

    function resultHandler() {
        if (input === "0/0") {
            setOutput("NaN");
            // setInput("");
            return;
        }
        if (input === "1/0") {
            setOutput("Infinity");
            // setInput("");
            return;
        }
        if (input === "") {
            setOutput("Error");
            return;
        }
        const result = evaluate(input);
        setOutput(result);
        setInput(result);
    }
    return (
        <div style={ { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' } }>
            <h2>React Calculator</h2>
            <div style={ { position: 'relative' } }>
                <input
                    type="text"
                    value={ input }
                    onChange={ (e) => setInput(e.target.value) }
                    onKeyDown={ (e) => e.key === "Enter" && resultHandler() }
                />

                <div>{ output }</div>
            </div>
            <div>
                <div style={ { display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '10px' } }>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ 7 }>7</button>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ 8 }>8</button>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ 9 }>9</button>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ "+" }>+</button>
                </div>
                <div style={ { display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '10px' } }>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ 4 }>4</button>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ 5 }>5</button>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ 6 }>6</button>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ "-" }>-</button>
                </div>
                <div style={ { display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '10px' } }>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ 1 }>1</button>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ 2 }>2</button>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ 3 }>3</button>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ "*" }>*</button>
                </div>
                <div style={ { display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '10px' } }>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ () => { setInput(""); setOutput(""); } } >C</button>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ 0 }>0</button>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ resultHandler }>=</button>
                    <button style={ { width: '3rem', height: '3rem', borderRadius: '25%', fontWeight: 'bold' } } onClick={ (e) => setInput(input + e.target.value) } value={ "/" }>/</button>
                </div>
            </div>
        </div>

    )
}