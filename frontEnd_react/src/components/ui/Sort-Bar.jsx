export default function SortBar({ outstanding, lastest, discount, sortType }) {

    const handleChangePrice = (event) => {
        const value = event.target.value;
        sortType(value);
    }
    
    return (
        <div className="sort-bar flex space-x-6">
            <span>Sắp xếp theo:</span>
            <nav>
                <ul className="flex space-x-10">
                    <li onClick={()=> outstanding()} tabIndex={0} className="cursor-pointer focus:text-blue-500">Nổi bật</li>
                    <li onClick={()=> lastest('lastest')} tabIndex={0} className="cursor-pointer focus:text-blue-500">Mới nhất</li>
                    <li onClick={()=> discount('discount')} tabIndex={0} className="cursor-pointer focus:text-blue-500">Giảm giá</li>
                    <li>
                        <select
                            onChange={handleChangePrice}
                            className="text-center cursor-pointer border border-gray-300 rounded-md outline-none"
                        >
                            <option>--Giá--</option>
                            <option value="SortAscending">Giá Thấp - cao</option>
                            <option value="SortDescending">Giá Cao - thấp</option>
                        </select>
                    </li>
                </ul>
            </nav>
        </div>
    )
}