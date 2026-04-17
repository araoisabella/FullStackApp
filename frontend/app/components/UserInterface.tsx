"use client";

//component that represents the user interface of the application, including the header and main content area

import React, { useState, useEffect } from "react";
import axios from "axios";
import CardComponent from "./CardComponent";

interface User {
  id: number;
  name: string;
  email: string;
}

//connect the frontend to the backend 
interface UserInterfaceProps {
    backendName: string;
}

const UserInterface: React.FC<UserInterfaceProps> = ({ backendName }) => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    const [users, setUsers] = useState<User[]>([]);
    const [newUser, setNewUser] = useState({ name: '', email: '' });
    const [updateUser, setUpdateUser] = useState({ id: '', name: '', email: '' });

    //define styles based on the backend name
    const backgroundColors: { [key: string]: string } = {
        go: 'bg-cyan-500',
    } as const;

    const buttonColors: { [key: string]: string } = {
        go: 'bg-cyan-700 hover:bg-blue-600',
    } as const;

    const bgColor = backgroundColors[backendName as string] || 'bg-gray-500';
    const buttonColor = buttonColors[backendName as string] || 'bg-gray-500';

    //fetch all users from the backend
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`${apiUrl}/api/${backendName}/users`);
                setUsers(response.data.reverse()); // latest users first
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, [backendName, apiUrl]);

    //create a new user
    const createUser = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await axios.post(`${apiUrl}/api/${backendName}/users`, newUser);
            setUsers([response.data, ...users]); // add new user to the top of the list
            setNewUser({ name: '', email: '' }); // reset form
        } catch (error) {
            console.error('Error creating user:', error);
        }
    };

    //update an existing user
    const updateUserData = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            await axios.put(`${apiUrl}/api/${backendName}/users/${updateUser.id}`, {name: updateUser.name, email: updateUser.email});
            setUpdateUser({ id: '', name: '', email: '' }); // reset form
            setUsers(
                users.map((user) => {
                    if (user.id === parseInt(updateUser.id)) {
                        return { ...user, name: updateUser.name, email: updateUser.email };
                    }
                    return user;
                })
            )
        } catch (error) {
            console.error('Error updating user:', error);
        }
    };

    //delete a user
    const deleteUser = async (userId: number) => {
        try {
            await axios.delete(`${apiUrl}/api/${backendName}/users/${userId}`);
            setUsers(users.filter((user) => user.id !== userId)); // remove user from the list
        } catch (error) {
            console.error('Error deleting user:', error);
        }
    };

    return (
        <div className={`user-interface ${bgColor} ${backendName} w-full max-wmd p-4 my-4 rounded-lg shadow`}>
            <img src={`/${backendName}logo.png`} alt={`${backendName} Logo`} className="w-20 h-20 mb--6 mx-auto" />
            <h2 className="text-xl front-bold text-center text-white mb-6">{`${backendName.charAt(0).toUpperCase() + backendName.slice(1)} Backend`}</h2>

            {/* Create User */}
            <form onSubmit={createUser} className="mb-6 p-4 bg-blue-100 rounded shadow">
               <input
                    placeholder="Name"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                    className="mb-2 w-full p-2 border border-gray-300 rounded"
                />
                <input
                    placeholder="E-mail"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    className="mb-2 w-full p-2 border border-gray-300 rounded"
                />
                <button type="submit" className="w-full p-2 text-white bg-blue-500 rounded hover:bg-blue-600">
                    Add User
                </button>
            </form>


            {/* Update User */}
            <form onSubmit={updateUserData} className="mb-6 p-4 bg-blue-100 rounded shadow">
                <input
                    placeholder="User ID"
                    value={updateUser.id}
                    onChange={(e) => setUpdateUser({ ...updateUser, id: e.target.value })}
                    className="mb-2 w-full p-2 border border-gray-300 rounded"
                />
                <input
                    placeholder="New Name"
                    value={updateUser.name}
                    onChange={(e) => setUpdateUser({ ...updateUser, name: e.target.value })}
                    className="mb-2 w-full p-2 border border-gray-300 rounded"
                />
                <input
                    placeholder="New E-mail"
                    value={updateUser.email}
                    onChange={(e) => setUpdateUser({ ...updateUser, email: e.target.value })}
                    className="mb-2 w-full p-2 border border-gray-300 rounded"
                />
                <button type="submit" className={`w-full p-2 text-white bg-green-500 rounded hover:bg-green-600`}>
                    Update User
                </button>
            </form>

            {/* Display Users */}
            <div className="space-y-4">
                {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between bg-white p-4 rounded shadow">
                        <CardComponent card={user} />
                        <button onClick={() => deleteUser(user.id)} className={`${bgColor} text-white px-4 py-2 rounded`}>
                        Delete User
                        </button>
                    </div>
                ))};
            </div>
        
        </div>
    );
};

export default UserInterface;