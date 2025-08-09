"use client"

import { useEffect, useState } from 'react';

export default function UserSearch() {
  const [users, setUsers] = useState([]);
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  // Filter user sesuai keyword
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div>
      <h1>Search User</h1>

      <input
        type="text"
        placeholder="Cari nama user..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="border rounded p-2 w-full mb-4"
      />

      <ul>
        {filteredUsers.length > 0 ? (filteredUsers.map(user => (<li key={user.id}>{user.name}</li>))) : (<p>User tidak ditemukan</p>)}
      </ul>
    </div>
  );
}
