import { useState } from 'react';
import '../css/LoginPage.css';


function LoginPage() {

    const [form, setForm] = useState({
        username: '',
        password: '',
        checked: false
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', form);
        setForm({
            username: '',
            password: '',
            checked: false
        });
    };

    return (
        <div>
            <h1>Login Page</h1>
            <form>
                <label htmlFor="username">Username:</label>
                <input
                    type="text"
                    id="username"
                    name="username"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                />
                <br />
                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <br />
                <label htmlFor="checked">
                    <input
                        type="checkbox"
                        id="checked"
                        name="checked"
                        checked={form.checked}
                        onChange={(e) => setForm({ ...form, checked: e.target.checked })}
                    />
                    Remember me
                </label>
                <br />
                <button onClick={handleSubmit} >Login</button>
            </form>
        </div>
    );
}

export default LoginPage;