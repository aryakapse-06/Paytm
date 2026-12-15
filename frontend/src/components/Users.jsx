import { useState } from "react";

export function Users({ users, onSelect }) {

    const [filter, setFilter] = useState("");

    const filteredUsers = users.filter(user =>
        user.firstName.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <div className="mt-6">

            <div className="font-bold mt-6 text-lg">
                Users
            </div>

            <input
                type="text"
                placeholder="Search users..."
                className="w-full px-2 py-2 border rounded border-slate-200 mt-2"
                onChange={(e) => setFilter(e.target.value)}
            />

            <div>
                {filteredUsers.map(user => (
                    <div
                        key={user._id}
                        className="flex justify-between mt-4"
                    >

                        <div className="flex">
                            <div className="rounded-full h-10 w-10 bg-slate-200 flex justify-center items-center">
                                {user.firstName[0].toUpperCase()}
                            </div>

                            <div className="flex flex-col justify-center ml-2">
                                {user.firstName} {user.lastName}
                            </div>
                        </div>

                        <button
                            onClick={() => onSelect(user)}
                            className="bg-black text-white px-4 py-2 rounded-md"
                        >
                            Send Money
                        </button>

                    </div>
                ))}
            </div>

        </div>
    );
}