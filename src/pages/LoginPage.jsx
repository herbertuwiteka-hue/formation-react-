import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/LoginPage.css';



function LoginPage() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: '',
        password: '',
        checked: false
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', form);

        if (form.username === '' || form.password === '') {
            setError('Veuillez remplir tous les champs.');
            return;
        }

        if(form.username !== 'Herbert' || form.password !== '1234') {
            setError('Nom d\'utilisateur ou mot de passe incorrect.');
            return;
        }
        setError('');
        setSuccess('Login successful!');
        setForm({
            username: '',
            password: '',
            checked: false
        });
         setTimeout(() => {
             setSuccess('');
            
            navigate('/');
         }, 5000);
    };

    useEffect(() => {
        console.log('LoginPage component mounted.');
       return () => {
        // instructions to execute when the component is unmounted
        console.log('LoginPage component is being unmounted.');
       }
    }, []);

    return (
        <div>
            <h1>Login Page</h1>
            <form>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                {success && <p style={{ color: 'green' }}>{success}</p>}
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