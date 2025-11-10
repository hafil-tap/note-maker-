// smartnotes-client/src/pages/LoginPage.js
import React, { useState } from 'react';
import AuthForm from '../components/AuthForm';

const LoginPage = () => {
    const [isRegister, setIsRegister] = useState(false);

    return (
        <div>
            <h1>SmartNotes AI</h1>
            <AuthForm isRegister={isRegister} />
            <button onClick={() => setIsRegister(!isRegister)}>
                {isRegister ? 'Need to Log In?' : 'Need to Register?'}
            </button>
        </div>
    );
};

export default LoginPage;