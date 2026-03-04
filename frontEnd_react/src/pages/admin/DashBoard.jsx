export default function DashBoard() {
    return (
        <div className="bg-gray-100 min-h-screen p-6 text-gray-800">
            <h1 className="text-3xl font-semibold mb-6">Dashboard</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-xl shadow p-5 text-center border border-gray-200">
                    <div className="text-sm text-gray-500">Users</div>
                    <div className="text-2xl font-bold">1,248</div>
                </div>
                <div className="bg-white rounded-xl shadow p-5 text-center border border-gray-200">
                    <div className="text-sm text-gray-500">Revenue</div>
                    <div className="text-2xl font-bold">$8,420</div>
                </div>
                <div className="bg-white rounded-xl shadow p-5 text-center border border-gray-200">
                    <div className="text-sm text-gray-500">Orders</div>
                    <div className="text-2xl font-bold">320</div>
                </div>
                <div className="bg-white rounded-xl shadow p-5 text-center border border-gray-200">
                    <div className="text-sm text-gray-500">Visits</div>
                    <div className="text-2xl font-bold">12.4k</div>
                </div>
            </div>


            {/* Recent Orders */}
            <div className="bg-white rounded-xl shadow border border-gray-200 p-5">
                <h2 className="text-lg font-semibold mb-3">Recent Orders</h2>
                <div className="text-sm text-gray-600 divide-y">
                    <div className="py-2">#1241 — Nguyễn Văn A — $120</div>
                    <div className="py-2">#1242 — Trần Thị B — $89</div>
                    <div className="py-2">#1243 — Lê Văn C — $230</div>
                    <div className="py-2">#1244 — Phạm D — $14</div>
                </div>
            </div>
        </div>
    );
}