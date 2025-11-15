const  products = require('./database')
const express = require('express')
const app  = express()



app.use(express.json())

app.get('/products', (req, res)=>{
    res.json(products)
})


///

app.get('/products/:id',(req, res) => {
    let pid = Number(req.params.id)
    console.log(pid)
    let resu = products.filter(e => e.id === pid)
    res.json(resu)
})

///

app.get('/products/search', (req, res)=>{
    console.log(req.query)
    let fil = [...req.query]
    console.log('cheking the array ', fil)
    const { q, minPrice, maxPrice } = req.query
    console.log("checking the query",q)
        if(q){
            for (let x of fil){
                if(x['name'] === q){
                    fil = x
                }
            }
        }

        if(minPrice){
            // the presence of q
            for (let x of fil){
                if ( x['price'] > minPrice ){
                    fil.push(x)
                }
            }
        }

        if(maxPrice){
            for (let x of fil){
                if ( x['price'] > minPrice ){
                    fil.push(x)
                }
            }
        }
        res.json(fil)

})

app.post('/products',(req, res) => {
    // assuming thats we are going to send an object
    let prod = req.body
    le = products.length() - 1
    max_id = products[le]['id'] + 1
    prod['id'] = max_id
    products.push(prod)
    //a response showing the product been created
    res.json(products)
})


app.put('/products/:id', (req, res) => {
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