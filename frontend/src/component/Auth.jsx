import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router'

export default function Auth() {
    const navigate = useNavigate();
    const [isVarified, setIsVarified] = useState(false);

    const checkUserAuth = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }
        try {
            const response = await axios.post("http://localhost:5000/auth/varify", { token });
            console.log(response)
            if (response.status === 200) {
                setIsVarified(true);
            }
        } catch (error) {
            console.log("checkUserAuth Error :", error);
            navigate("/login")
        }
    };

    useEffect(() => {
        checkUserAuth();
    }, [])

    if (!isVarified) return (<h1>Loading...</h1>)
    return (
        <div>
            <h1>This is auth layout</h1>
            <Outlet />
        </div>
    )
}
