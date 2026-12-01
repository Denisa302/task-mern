import { useSelector } from 'react-redux';
import TaskForm from './TaskForm';
import { Link } from 'react-router';

const Dashboard = () => {
    const user = useSelector(state => state.user);

    return (
        <>
            <section className='heading'>
                <h1>Welcome {user && user.name}</h1>
            </section>
            <TaskForm />
            <Link to="/alltasks" className="btn-link">Check Tasks</Link>
        </>
    )
}

export default Dashboard