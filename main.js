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
    console.log('im in the reaserch route')
    console.log(req.query)
    let fil = [...products]
    console.log('cheking the array ', fil)
    const { q , minPrice, maxPrice } = req.query
    console.log("checking the query",q)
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
    console.log('im in the /products/:id 1 route')
    let pid = Number(req.params.id)
    console.log(pid)
    let resu = products.filter(e => e.id === pid)
    res.json(resu)
})

///


app.post('/products',(req, res) => {
    console.log('im in the post route')
    // assuming thats we are going to send an object
    let prod = req.body
    // checking prod
    console.log('checking prod', prod)
    // checking le
    let le = products.length - 1
    console.log('checking le', le)
    // checking max id
    let max_id = products[le]['id'] + 1
    console.log('checking max id',max_id)
    // checking prod
    prod['id'] = max_id
    console.log(prod)
    //
    products.push(prod)
    //a response showing the product been created
    res.json(products)
})


app.put('/products/:id', (req, res) => {
    console.log('im in the put route')
    detailes = req.body
    const {id} = req.params
    for (let i in products){
        if (products[i]['id'] === id){
            for ( let [key, val] of Object.entries(detailes) ){
                products[i][key] = val
            }
        }
    } 

})


app.delete('/products/:id',(req, res) => {
    let id = req.params.id
    products.forEach(e => {
        if (e['id']===id){
            delete products[e]
            res.json(products)
        }else{
            res.send('cant find the elemrnt')
        }
        
    });

})

PORT=3000
app.listen(PORT, () => console.log('the web app is running'))