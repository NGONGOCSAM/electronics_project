export default function AddPermissions() {
    return (
        <div className="p-6 bg-gray-100 m-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <div className="bg-white shadow rounded p-6">
                    <h2 className="text-lg font-semibold mb-4 text-gray-700">THÊM QUYỀN</h2>

                    <label className="block mb-2 font-medium text-gray-600">Tên quyền</label>
                    <input
                        className="w-full border rounded px-3 py-2 mb-4 focus:outline-blue-500"
                        placeholder=""
                    />

                    <label className="block mb-2 font-medium text-gray-600">Slug</label>
                    <input
                        className="w-full border rounded px-3 py-2 mb-1 focus:outline-blue-500"
                        placeholder="Ví dụ: posts.add"
                    />

                    <label className="block mt-4 mb-2 font-medium text-gray-600">Mô tả</label>
                    <textarea
                        className="w-full border rounded px-3 py-2 h-24 focus:outline-blue-500"
                    />

                    <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                        Thêm mới
                    </button>
                </div>

                <div className="lg:col-span-2 bg-white shadow rounded p-6">
                    <h2 className="text-lg font-semibold mb-4 text-gray-700">DANH SÁCH QUYỀN</h2>

                    <table className="w-full border">
                        <thead>
                            <tr className="bg-gray-100 text-left">
                                <th className="p-3 border text-gray-600 font-medium w-10">#</th>
                                <th className="p-3 border text-gray-600 font-medium">Tên quyền</th>
                                <th className="p-3 border text-gray-600 font-medium">Slug</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td colSpan="3" className="bg-gray-200 font-semibold p-3 border text-gray-700">
                                    Post
                                </td>
                            </tr>

                            <tr className="hover:bg-gray-50">
                                <td className="p-3 border">1</td>
                                <td className="p-3 border">|--- Add Post</td>
                                <td className="p-3 border">post.add</td>
                            </tr>

                            <tr className="hover:bg-gray-50">
                                <td className="p-3 border">2</td>
                                <td className="p-3 border">|--- Edit Post</td>
                                <td className="p-3 border">post.edit</td>
                            </tr>

                            <tr className="hover:bg-gray-50">
                                <td className="p-3 border">3</td>
                                <td className="p-3 border">|--- Delete Post</td>
                                <td className="p-3 border">post.delete</td>
                            </tr>

                            <tr>
                                <td colSpan="3" className="bg-gray-200 font-semibold p-3 border text-gray-700">
                                    Product
                                </td>
                            </tr>

                            <tr className="hover:bg-gray-50">
                                <td className="p-3 border">4</td>
                                <td className="p-3 border">|--- Add Product</td>
                                <td className="p-3 border">product.add</td>
                            </tr>

                            <tr className="hover:bg-gray-50">
                                <td className="p-3 border">5</td>
                                <td className="p-3 border">|--- Edit Product</td>
                                <td className="p-3 border">product.edit</td>
                            </tr>

                            <tr className="hover:bg-gray-50">
                                <td className="p-3 border">6</td>
                                <td className="p-3 border">|--- Delete Product</td>
                                <td className="p-3 border">product.delete</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}