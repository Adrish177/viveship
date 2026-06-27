const express = require('express')
const path = require('path')
const app = express()
const root = path.join(__dirname)
app.use(express.static(root))
app.get('*', (req, res) => {
  res.sendFile(path.join(root, 'index.html'))
})
const port = process.env.PORT || 8080
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})
