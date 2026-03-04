export default function UpdateRoles() {
    return (
        <section className="container">
            <article className="flex bg-white mt-3 ml-3 h-14 rounded-xl justify-center items-center">
                <h3 className="font-serif text-2xl">Cập nhật vai trò</h3>
            </article>
            <article className="bg-white mt-3 ml-3 rounded-xl">
                <form className="font-normal p-8 text-lg space-y-10">
                    <div className="group-form">
                        <label>Tên vai trò <span className="text-red-500">*</span></label>
                        <input type="text" className="block outline-none border border-gray-400 w-full h-[40px] pl-2 rounded-md focus:ring ring-blue-500" placeholder="admin,..." />
                    </div>
                    <div className="group-form">
                        <label>Mô tả vai trò <span className="text-red-500">*</span></label>
                        <textarea className="block outline-none border border-gray-400 w-full h-[80px] pl-2 rounded-md focus:ring ring-blue-500" />
                    </div>
                    <div>
                        <strong>Vai trò này có những quyền gì ?</strong>
                        <small className="text-[14px] block">Check vào modules hoặc những hành động bên dưới để chọn quyền</small>
                    </div>
                    <div className="card w-full border border-gray-400 rounded-md">
                        <div className="card-header bg-gray-200 p-2 space-x-3">
                            <input type="checkbox" />
                            <label>MODULE POST</label>
                        </div>
                        <div className="card-body">
                            <div className="row grid grid-cols-4">
                                <div className="col pl-2 py-4 space-x-2">
                                    <input type="checkbox" />
                                    <label>Add Post</label>
                                </div>
                                <div className="col pl-2 py-4 space-x-2">
                                    <input type="checkbox" />
                                    <label>Add Post</label>
                                </div>
                                <div className="col pl-2 py-4 space-x-2">
                                    <input type="checkbox" />
                                    <label>Add Post</label>
                                </div>
                                <div className="col pl-2 py-4 space-x-2">
                                    <input type="checkbox" />
                                    <label>Add Post</label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="card w-full border border-gray-400 rounded-md">
                        <div className="card-header bg-gray-200 p-2 space-x-3">
                            <input type="checkbox" />
                            <label>MODULE POST</label>
                        </div>
                        <div className="card-body">
                            <div className="row grid grid-cols-4">
                                <div className="col pl-2 py-4 space-x-2">
                                    <input type="checkbox" />
                                    <label>Add Post</label>
                                </div>
                                <div className="col pl-2 py-4 space-x-2">
                                    <input type="checkbox" />
                                    <label>Add Post</label>
                                </div>
                                <div className="col pl-2 py-4 space-x-2">
                                    <input type="checkbox" />
                                    <label>Add Post</label>
                                </div>
                                <div className="col pl-2 py-4 space-x-2">
                                    <input type="checkbox" />
                                    <label>Add Post</label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="btn-submit">
                        <button
                            type="submit"
                            className="bg-blue-600 w-[400px] text-white rounded-md py-2 cursor-pointer hover:scale-90 transition-all"
                        >
                            Cập nhật
                        </button>
                    </div>
                </form>
            </article>
        </section>
    )
}