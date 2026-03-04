import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faArrowTrendUp } from "@fortawesome/free-solid-svg-icons";
function Header_Admin() {
    return (
        <header className="flex py-4 px-2 justify-between bg-gray-300">
            <div className="font-serif text-xl">
                Xin chào, <span>Admin</span>
                <FontAwesomeIcon icon={faUser} />
                <FontAwesomeIcon icon={faArrowTrendUp}/>
            </div>
            <div>
                <select id="" name="">
                    <option value={''} >icon</option>
                    <option value={'info-account'}><a href="/info-account">Thông tin tài khoản</a></option>
                    <option value={'change-password'}><a href="/change-password">Đổi mật khẩu</a></option>
                    <option value={'log-out'}><a href="/log-out">Đăng xuất</a></option>
                </select>
            </div>
        </header>
    )
}
export default Header_Admin;