import { FaUser } from 'react-icons/fa'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { setUser } from '../store/slices/userSlice';
import { useRegisterMutation } from "../store/apis/userApi";
import useForm from '../hooks/useForm';

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [register, { isLoading }] = useRegisterMutation();

  const [formData, onChange] = useForm({ name: '', email: '', password: '', password2: '' })
  const { name, email, password, password2 } = formData;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== password2) {
      toast.error('Passwords are different');
    } else {
      const response = await register(formData);
      if (response.error) {
        toast.error(response.error.data?.message || response.error.error || 'Registration failed');
      } else {
        dispatch(setUser(response.data));
        localStorage.setItem('user', JSON.stringify(response.data));
        navigate('/login');
        toast.success('Registration successful!');
      }
    }
  };

  return (
    <>
      <section className='heading'>
        <h1><FaUser /> Register</h1>
        <p>Please create an account</p>
      </section>
      <section className='form'>
        <form onSubmit={handleSubmit}>
          <div className='form-group'>
            <input type='text' className='form-control' id='name' name='name'
              value={name} placeholder='Enter your name' onChange={onChange} required />
          </div>
          <div className='form-group'>
            <input type='email' className='form-control' id='email' name='email'
              value={email} placeholder='Enter your email' onChange={onChange} required />
          </div>
          <div className='form-group'>
            <input type='password' className='form-control' id='password' name='password'
              value={password} placeholder='Enter password' onChange={onChange} required />
          </div>
          <div className='form-group'>
            <input type='password' className='form-control' id='password2' name='password2'
              value={password2} placeholder='Confirm password' onChange={onChange} required />
          </div>
          <div className='form-group'>
            <button type='submit' className='btn btn-block' disabled={isLoading}>
              {isLoading ? "Please Wait..." : "Register"}
            </button>
          </div>
        </form>
      </section>
    </>
  )
}
export default Register