const express = require('express');
const app = express();
const packages = require('./data/tour');


// app.get('/', (req, res) => {
//     res.send('Hello World!');
// });

// app.get('/packages', (req, res) => {
//     res.json(packages);
// });

// app.get('/packages/:id', (req, res) => {
//     const packageId = parseInt(req.params.id);
//     const selectedPackage = packages.find(item => item.id === packageId);
//     res.json(selectedPackage);
// });

// app.get("/packages", (req, res) => {
//   const { des } = req.query;

//   if (des) {
//     const filtered = packages.filter((pkg) =>
//       pkg.name.includes(des) || pkg.description.includes(des)
//     );
//     return res.json(filtered);
//   }

//   res.json(packages);
// })


// 4 folders banate hai MVC me, model, view, controller aur routes.

//_________________________________________________________________________________________________________________________

//model - controller p - fir route p - fir index.js p - fir server start hoga aur client ko response milega.
//this is bottom to top approach prefferable

const express = require("express");
const app = express();
const tourRoute = require("./routes/tourRoute");

app.use(express.json()); //app.use is for middleware , authentication and autherization purpose
app.use('/api', tourRoute);

app.get('/', (req, res) => {
    res.send('Server is running');
});

// app.listen(7000, () => {
//   console.log("Server is running on port 7000");
// });

app.listen(7000, () => {
    console.log('server is running on port 7000');
});


