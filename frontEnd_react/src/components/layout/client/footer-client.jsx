export default function FooterClient() {
    return (
        <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">

                {/* Brand */}
                <div>
                    <h2 className="text-2xl font-bold text-white tracking-wide">
                        <span className="text-blue-500">E</span>lectroTech
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-gray-400">
                        Chuyên cung cấp thiết bị điện tử, linh kiện & giải pháp
                        công nghệ hiện đại cho cá nhân và doanh nghiệp.
                    </p>
                </div>

                {/* Products */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Sản phẩm
                    </h3>
                    <ul className="space-y-2 text-sm">
                        {[
                            "Thiết bị IoT",
                            "Linh kiện điện tử",
                            "Mạch điều khiển",
                            "Nguồn & Adapter"
                        ].map(item => (
                            <li key={item}>
                                <a
                                    href="#"
                                    className="hover:text-blue-400 transition"
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Support */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Hỗ trợ kỹ thuật
                    </h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <a href="#" className="hover:text-blue-400 transition">
                                Tài liệu kỹ thuật
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-400 transition">
                                Bảo hành & sửa chữa
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-400 transition">
                                Câu hỏi thường gặp
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-400 transition">
                                Liên hệ kỹ sư
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Liên hệ
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li>Email: support@electrotech.vn</li>
                        <li>Hotline: 0909 123 456</li>
                        <li>Địa chỉ: Khu Công Nghệ Cao</li>
                    </ul>

                    {/* Social */}
                    <div className="flex gap-4 mt-5">
                        {["Facebook", "Youtube", "GitHub"].map(item => (
                            <a
                                key={item}
                                href="#"
                                className="text-gray-400 hover:text-blue-500 transition"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className="border-t border-gray-800 py-5 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} ElectroTech. All rights reserved.
            </div>
        </footer>
    );
}