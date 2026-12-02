
import React from 'react'
import { useForm } from 'react-hook-form'
import './Form.css'

const Form = () => {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm()

    const onSubmit = (data) => {
        alert('The form has been successfully submitted!')
        console.log(data)
    }

    return (
        <div className="container">

            <h1>Student Registration Form</h1>

            <form onSubmit={handleSubmit(onSubmit)}>

                <p>
                    <label>Name:</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        {...register('name', {
                            required: "Name is required",
                            minLength: {
                                value: 2,
                                message: "Name must be at least 2 characters"
                            }
                        })}
                    />
                    <p>{errors.name?.message}</p>
                </p>

                <p>
                    <label>Email:</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        {...register('email', {
                            required: "Email is required"
                        })}
                    />
                    <p>{errors.email?.message}</p>
                </p>

                <p>
                    <label>Department:</label>
                    <select
                        {...register('dept', {
                            required: "Please select department"
                        })}
                    >
                        <option value="">Select Department</option>
                        <option value="CSE">CSE</option>
                        <option value="IT">IT</option>
                        <option value="ECE">ECE</option>
                        <option value="AIML">AIML</option>
                    </select>
                    <p>{errors.dept?.message}</p>
                </p>

                <p>
                    <label>Gender:</label>
                    <select
                        {...register('gender', {
                            required: "Please select gender"
                        })}
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Others">Others</option>
                    </select>
                    <p>{errors.gender?.message}</p>
                </p>

                <button type="submit">Register</button>

            </form>

        </div>
    )
}

export default Form
