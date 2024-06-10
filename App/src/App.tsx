import React, { Component } from 'react';
import './App.css';
import Headers from './Components/Headers/Headers';
import User from './Components/User/User'

class App extends Component<any, any> {
    render() {
        return (
            <>
                <Headers />
                <User />
            </>
        );
    }
}

export default App;