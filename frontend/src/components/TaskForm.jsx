import { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { useCreateTaskMutation } from '../store/apis/taskApi';

const TaskForm = () => {
    const [text, setText] = useState("");
    const [createTask, { isLoading }] = useCreateTaskMutation();
    const navigate = useNavigate();

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        try {
            await createTask({ text }).unwrap();
            setText('');
            toast.success('Task created successfully!');
            navigate('/alltasks');
        } catch (err) {
            toast.error(err?.data?.message || 'Something went wrong!');
        }
    };

    return (
        <section className='form'>
            <form onSubmit={onSubmit}>
                <div className='form-group'>
                    <label htmlFor='text'>Enter Task</label>
                    <input required type='text' id='text' value={text} onChange={e => setText(e.target.value)}
                    />
                </div>
                <div className='form-group'>
                    <button className='btn btn-block' type='submit' disabled={isLoading}>
                        {isLoading ? 'Adding...' : 'Add Task'}
                    </button>
                </div>
            </form>
        </section>
    )
}

export default TaskForm