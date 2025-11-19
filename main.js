const  products = require('./database')
const express = require('express')
const app  = express()


app.use(express.json());




app.get('/products', (req, res)=>{
    console.log('im in the /products route')
    res.json(products)
})

///

app.get('/products/search', (req, res)=>{
    let fil = [...products]
    console.log('cheking the array ', fil)

    const { q , minPrice, maxPrice } = req.query

        if(q){
            // another implementation of filter 
            let arr = []
            for (let x of fil){
                if(x['name'] === q.trim()){
                    arr.push(x)
                }
            }
            fil = arr
        }

        if(minPrice){
            // the presence of q
            let arr = []
            for (let x of fil){
                if ( x['price'] > Number(minPrice) ){
                    arr.push(x)
                }
            }
            fil = arr
        }

        if(maxPrice){
            let arr = []
            for (let x of fil){
                if ( x['price'] < Number(maxPrice) ){
                    arr.push(x)
                }
            }
            fil = arr
        }
        res.json(fil)

})

///

app.get('/products/:id', (req, res) => {
    let pid = Number(req.params.id)
    let resu = products.filter(e => e.id === pid)
    res.json(resu)
})

///


app.post('/products',(req, res) => {
    // assuming thats we are going to send an object
    let prod = req.body
    // checking prod
    // checking le
    let le = products.length - 1
    // checking max id
    let max_id = products[le]['id'] + 1
    // checking prod
    prod['id'] = max_id
    //
    products.push(prod)
    //a response showing the product been created
    res.json(products)
})


app.put('/products/:id', (req, res) => {
    detailes = req.body
    const {id} = req.params
    for (let i in products){
        if (products[i]['id'] === Number(id)){
            for ( let [key, val] of Object.entries(detailes) ){
                products[i][key] = val
            }
        }
    }

    res.json(products)

})


app.delete('/products/:id',(req, res) => {
    let id = req.params.id
    console.log('here the id',id)
    products.forEach((e, idx) => {
        if (e['id'] === Number(id)){
            delete products[idx]
        }
    })
    res.json(products)
})

PORT=3000
app.listen(PORT, () => console.log('the web app is running'))