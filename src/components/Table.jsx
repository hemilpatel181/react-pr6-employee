const Table = ({ employees, handleDelete, handleUpdate }) => {

    return (
        <div className="overflow-x-auto mt-16 rounded-xl shadow-lg border border-gray-700 bg-gray-800">

            <table className="w-full text-sm text-left">

                <thead className="bg-gray-700 text-gray-200 uppercase text-sm">
                    <tr>
                        <th className="px-6 py-3">Name</th>
                        <th className="px-6 py-3">Email</th>
                        <th className="px-6 py-3">Gender</th>
                        <th className="px-6 py-3">Salary</th>
                        <th className="px-6 py-3">Department</th>
                        <th className="px-6 py-3">Joining Date</th>
                        <th className="px-6 py-3">Action</th>
                    </tr>
                </thead>

                <tbody>

                    {
                        employees.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="text-center py-6 text-gray-400">
                                  Add Employee 
                                </td>
                            </tr>
                        ) : (

                            employees.map((emp) => (

                                <tr
                                    key={emp.id}
                                    className="border-b border-gray-700 hover:bg-gray-700 transition"
                                >

                                    <td className="px-6 py-4 text-gray-200">{emp.name}</td>
                                    <td className="px-6 py-4 text-gray-200">{emp.email}</td>
                                    <td className="px-6 py-4 text-gray-200">{emp.gender}</td>
                                    <td className="px-6 py-4 text-gray-200">{emp.salary}</td>
                                    <td className="px-6 py-4 text-gray-200">{emp.department}</td>
                                    <td className="px-6 py-4 text-gray-200">{emp.joiningDate}</td>

                                    <td className="px-6 py-4 flex gap-3">

                                        <button
                                            className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md"
                                            onClick={() => handleDelete(emp.id)}
                                        >
                                            Delete
                                        </button>

                                        <button
                                            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
                                            onClick={() => handleUpdate(emp.id)}
                                        >
                                            Edit
                                        </button>

                                    </td>

                                </tr>

                            ))

                        )
                    }

                </tbody>

            </table>

        </div>
    )
}

export default Table