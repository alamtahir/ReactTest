import useInput from './useInput';

function LoginForm() {
  const email = useInput('');
  const password = useInput('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Email:', email.value);
    console.log('Password:', password.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" {...email} placeholder="Email" />
      <input type="password" {...password} placeholder="Password" />
      <button type="submit">Login</button>
      <button type="button" onClick={() => {
        email.reset();
        password.reset();
      }}>Reset</button>
    </form>
  );
}

export default LoginForm;