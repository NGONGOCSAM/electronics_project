const methodPatch = (table, array, where) => {
    let sqlQuerySelect, checkValue, queries = [];
    let convertOject = Object.entries(array);

    for (let i = 0; i < convertOject.length; i++) {
        const [column, value] = convertOject[i];
        checkValue = typeof value === 'string' ? `'${value}'` : value;
        queries.push(`${column} = ${checkValue}`);
        sqlQuerySelect = `
            UPDATE ${table} 
            SET ${queries.join(", ")} 
            WHERE ${where}
        `;
    }
    return sqlQuerySelect;
}

module.exports = methodPatch;
