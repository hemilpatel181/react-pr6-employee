import { useEffect, useState } from "react"
import toast from "react-hot-toast";



const Form = ({ setEmployees, employees, setIsEdit, setEditIdx, isEdit, editIdx }) => {

    const [input, setInput] = useState({
        name: "", email: "", salary: "", department: "", joiningDate: "", gender: ""
    })

    const [error, setError] = useState({})

    useEffect(() => {
        if (isEdit && editIdx) {
            const editEmployee = employees.find((emp) => emp.id === editIdx);

            if (editEmployee) {
                setInput(editEmployee);
            }
        }
    }, [isEdit, editIdx, employees]);

    const handleInput = (e) => {
        setInput({ ...input, [e.target.name || e.target.id]: e.target.value })
        setError({ ...error, [e.target.name || e.target.id]: false })
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        let errorObj = {}
        const emailRgx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

        if (input.name.trim() === "") {
            errorObj.name = true
        }
        if (!emailRgx.test(input.email) || input.email.trim() === "") {
            errorObj.email = true
        }
        if (!input.salary || Number(input.salary) < 1000) {
            errorObj.salary = true
        }
        if (input.department.trim() === "") {
            errorObj.department = true
        }
        if (input.joiningDate.trim() === "") {
            errorObj.joiningDate = true
        }
        if (input.gender.trim() === "") {
            errorObj.gender = true
        }

        setError(errorObj)

        if (Object.keys(errorObj).length > 0) {
            return
        }

        if (isEdit) {

            const updatedEmployees = employees.map((emp) => {
                if (emp.id === editIdx) {
                    return { ...input, id: editIdx };
                } else {
                    return emp;
                }
            });

            setEmployees(updatedEmployees);
            setIsEdit(false);
            setEditIdx(null);

            toast.success('Employee Updated Successfully...')

        } else {

            setEmployees([
                ...employees,
                { ...input, id: Date.now() }
            ])

            toast.success('Employee Added Successfully...')
        }

        setInput({
            name: "", email: "", salary: "", department: "", joiningDate: "", gender: ""
        })
    }

    return (
        <>
            <h1 className="text-center text-3xl font-bold text-white mb-10">
                Employee Management Localstorage
            </h1>

            <form
                className="max-w-xl mx-auto p-10 bg-gray-800 rounded-xl shadow-lg border border-gray-700"
                noValidate
                onSubmit={handleSubmit}
            >

                <div className="mb-5">
                    <label className="block mb-2 text-sm font-medium text-white">Name</label>

                    <input
                        type="text"
                        id="name"
                        placeholder="John Doe"
                        value={input.name}
                        onChange={handleInput}
                        className={`w-full p-3 rounded-md bg-gray-700 text-white border 
                        ${error.name ? "border-red-500" : "border-gray-600"}
                        focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />

                    <p className="text-red-500 text-sm mt-1">
                        {error.name ? "Invalid Name..." : ""}
                    </p>
                </div>


                <div className="mb-5">
                    <label className="block mb-2 text-sm font-medium text-white">Email</label>

                    <input
                        type="email"
                        id="email"
                        placeholder="john@gmail.com"
                        value={input.email}
                        onChange={handleInput}
                        className={`w-full p-3 rounded-md bg-gray-700 text-white border 
                        ${error.email ? "border-red-500" : "border-gray-600"}
                        focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />

                    <p className="text-red-500 text-sm mt-1">
                        {error.email ? "Invalid Email..." : ""}
                    </p>
                </div>


                <div className="mb-5">

                    <label className="block mb-2 text-sm font-medium text-white">
                        Gender
                    </label>

                    <div className="flex gap-8 text-white">

                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={input.gender === "Male"}
                                onChange={handleInput}
                            />
                            Male
                        </label>

                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={input.gender === "Female"}
                                onChange={handleInput}
                            />
                            Female
                        </label>

                    </div>

                    <p className="text-red-500 text-sm mt-1">
                        {error.gender ? "Please select gender..." : ""}
                    </p>

                </div>


                <div className="mb-5">
                    <label className="block mb-2 text-sm font-medium text-white">
                        Salary
                    </label>

                    <input
                        type="number"
                        id="salary"
                        min="1000"
                        value={input.salary}
                        onChange={handleInput}
                        className={`w-full p-3 rounded-md bg-gray-700 text-white border 
                        ${error.salary ? "border-red-500" : "border-gray-600"}
                        focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />

                    <p className="text-red-500 text-sm mt-1">
                        {error.salary ? "Invalid Salary..." : ""}
                    </p>
                </div>


                <div className="mb-5">

                    <label className="block mb-2 text-sm font-medium text-white">
                        Department
                    </label>

                    <select
                        id="department"
                        value={input.department}
                        onChange={handleInput}
                        className={`w-full p-3 rounded-md bg-gray-700 text-white border 
                        ${error.department ? "border-red-500" : "border-gray-600"}
                        focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    >
                        <option value="">Select Department</option>
                        <option value="IT">IT</option>
                        <option value="Sales">Sales</option>
                        <option value="Finance">Finance</option>
                        <option value="Manager">Manager</option>
                    </select>

                    <p className="text-red-500 text-sm mt-1">
                        {error.department ? "Please select department..." : ""}
                    </p>

                </div>


                <div className="mb-5">

                    <label className="block mb-2 text-sm font-medium text-white">
                        Joining Date
                    </label>

                    <input
                        type="date"
                        id="joiningDate"
                        value={input.joiningDate}
                        onChange={handleInput}
                        className={`w-full p-3 rounded-md bg-gray-700 text-white border 
                        ${error.joiningDate ? "border-red-500" : "border-gray-600"}
                        focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />

                    <p className="text-red-500 text-sm mt-1">
                        {error.joiningDate ? "Please select joining date..." : ""}
                    </p>

                </div>


                <button
                    type="submit"
                    className={`w-full mt-4 py-3 rounded-md font-semibold transition
                    ${isEdit ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"}
                    text-white`}
                >
                    {isEdit ? "Update Employee" : "Add Employee"}
                </button>

            </form>
        </>
    )
}

export default Form