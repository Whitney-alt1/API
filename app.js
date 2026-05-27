const express = require('express')
const app = express();
const fs = require('fs');

app.use(express.json());
const products = JSON.parse(fs.readFileSync('./data/products.json','utf8'));


app.get('/api/v1/products',(req,res)=>{
  res.status(200).json({
    status:'success',
    results:products.length,
    data:{
      products
    }
  });
});

// Line 19:
app.get('/api/v1/products/:id', (req, res) => {
    console.log(req.params);
    const { id } = req.params;

    const singleProduct = products.find(product => product.id === Number(id));

    if (!singleProduct) {
        return res.status(404).json({
            status: 'fail',
            message: 'Product not found'
        });
    }

    // This block is now safely back inside the function
    return res.status(200).json({
        status: 'success',
        data: {
            product: singleProduct
        }
    });
}); // Line 35: The route now closes properly here
app.post('/api/v1/products',(req,res) => {
console.log(req.body);
const body = req.body;
const newId = products.at(-1).id + 1;
const newProducts = {id:newId, ...body};
products.push(newProducts);
fs.writeFile('./data/products.json',JSON.stringify(products), err =>{
  if(err){
    return res.status(500).json({
      status: 'error',
      message:'Could not save product'
    })
  }
    res.status(201).json({
      status: "success",
      data: {
        product: newProducts
      }
    })
    });
 });
 app.patch('/api/v1/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const productToUpdate = products.find(product => product.id === id);

    if (!productToUpdate) {
        return res.status(404).json({
            status: "fail",
            message: `product with id ${id} not found`
        });
    }

    Object.assign(productToUpdate, req.body);
    fs.writeFile('./data/products.json', JSON.stringify(products), err => {
            return res.status(500).json({
                status: "error",
                message : "Could not update product data"
            });
        })
        res.status(200).json({
            status: "success",
            data: {
                product : productToUpdate
            }
        });
    });
  

  app.delete('/api/v1/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const productExists = products.some(product => product.id === id);

    if (!productExists) {
        return res.status(404).json({
            status: "fail",
            message: `Product with id ${id} not found`
        });
    }

    const productIndex = products.findIndex(product => product.id === id);
    products.splice(productIndex, 1);

    fs.writeFile('./data/products.json', JSON.stringify(products), err => {
        if (err) {
            return res.status(500).json({
                status: "error",
                message: "Could not delete product data"
            });
        }
        res.status(204).json({
            status: "success",
            data: null
        });
    });
});

app.listen(5000, () =>{
    console.log(`server is running on port 5000`)
});


















