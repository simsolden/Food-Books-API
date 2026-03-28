module.exports = {
  apps : [{
    name   : "api",
    script : "./dist/app.js",
    node_args : '-r dotenv/config'
  }]
}
