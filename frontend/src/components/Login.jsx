import { useEffect } from "react"
import { FaSignInAlt } from 'react-icons/fa'
import { useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { setUser } from '../store/slices/userSlice'
import { useLoginMutation } from '../store/apis/userApi'
import useForm from '../hooks/useForm'

const Login = () => {
    const [formData, onChange] = useForm({ email: '', password: '' })
    const { email, password } = formData;
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [login, { isLoading }] = useLoginMutation();
    const user = useSelector(state => state.user);

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await login(formData);
            if (response.error) {
                toast.error(response.error.data?.message || response.error.error || 'Login failed');
            } else {
                dispatch(setUser(response.data));
                localStorage.setItem('user', JSON.stringify(response.data))
                navigate('/');
                toast.success(`Welcome ${response.data.name}!`);
            }
        } catch (err) {
            console.error('Login failed', err);
        }
    }

    useEffect(() => {
        if (user) { navigate('/'); }
    }, [user, navigate]);

    return (
        <>
            <section className='heading'>
                <h1><FaSignInAlt /> Login</h1>
                <p>Login and start creating tasks</p>
            </section>
            <section className='form'>
                <form onSubmit={onSubmit}>
                    <div className='form-group'>
                        <input type='email' className='form-control' name='email' value={email} placeholder='Enter your email' onChange={onChange} required />
                    </div>
                    <div className='form-group'>
                        <input type='password' className='form-control' name='password' value={password} placeholder='Enter password' onChange={onChange} required />
                    </div>
                    <div className='form-group'>
                        <button type='submit' className='btn btn-block' disabled={isLoading}>
                            {isLoading ? "Please Wait..." : "Login"}
                        </button>
                    </div>
                </form>
            </section>
        </>
    )
}
export default Login