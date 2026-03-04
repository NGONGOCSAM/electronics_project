const methodGet = (table, object = null, where = null) => {
    let sqlQuerySelect, listColumn = [], convertOject;
    
    if (object !== null) {
        convertOject = Object.entries(object);
        for (let i = 0; i < convertOject.length; i++) {
            const [column] = convertOject[i];
            listColumn.push(column);
            
            sqlQuerySelect = `
                SELECT ${listColumn.join(", ")} FROM ${table}
                ${where !== null ? 'WHERE '.concat(where) : ''}
            `;
        }
    } else {
        sqlQuerySelect = `
            SELECT * FROM ${table}
            ${where !== null ? 'WHERE '.concat(where) : ''}
        `;
    }

    return sqlQuerySelect;
};

module.exports = methodGet;
