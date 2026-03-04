const express = require('express');
const app = express();
const routerUserAdmin = require('./src/routes/admin/users');
const routerProductAdmin = require('./src/routes/admin/product');
const routerCategoryAdmin = require('./src/routes/admin/categorys');


const routerCategoryClient = require('./src/routes/client/categorys');
const routerProductClient = require('./src/routes/client/product');
const routerAccountClient = require('./src/routes/client/account');
const cors = require('cors');
const port = 3000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: "*" }));

app.use('/api', routerProductAdmin, routerUserAdmin,
    routerCategoryAdmin, routerCategoryClient, routerProductClient, routerAccountClient);


app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});