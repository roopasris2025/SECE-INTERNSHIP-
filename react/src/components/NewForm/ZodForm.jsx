    import { useForm } from 'react-hook-form';
   import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterSchema } from "../../Schemas/RegisterSchema";
    const ZodForm = () => {
        const {
            register,
            handleSubmit,
            formState: { errors }
        } = useForm({
           resolver: zodResolver(RegisterSchema)
        })
    const onSubmit = (data) => {
            alert('The form has been successfully submitted!')
            reset()
            console.log(data)
        }
    return (
        <div>
            <h1>Student Registration Form</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <p>
                    <label htmlFor="name">Name:</label>
                    <input
                        type="text"  placeholder="Enter your name"
                        {...register('name')}
                    />
                </p>
                <p>{errors.name?.message}</p>
                <p>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email" placeholder="Enter your email" 
                        {...register('email')}
                    />
                </p>
                <p>{errors.email?.message}</p>
                <p>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password" placeholder="Enter your password"
                        {...register('password')}
                    />
                </p>
                <p>{errors.password?.message}</p>
                <p>
                    <label htmlFor="Gender">Gender:</label>
                    <select {...register('gender')}>
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Others">Others</option>
                    </select>
                </p>
                <p>
                    <label htmlFor="dept">Department:</label>
                    <select {...register('dept')}>
                        <option value="">Select Department</option>
                        <option value="CSE">CSE</option>
                        <option value="IT">IT</option>
                        <option value="ECE">ECE</option>
                        <option value="AIML">AIML</option>
                    </select>
                </p>
                <p>{errors.dept?.message}</p>
                <p>
                    <label >Courses:</label>
                    <select {...register('courses')}>
                        <option value="">Select Course</option>
                        <option value="HTML">HTML</option>
                        <option value="CSS">CSS</option>
                        <option value="JAVASCRIPT">JAVASCRIPT</option>
                        <option value="REACT">REACT</option>
                    </select>
                </p>
                <p>{errors.courses?.message}</p>
                <p>
                    <button type="submit">Register</button>
                </p>
            </form>
        </div>
    )
    }

    export default ZodForm